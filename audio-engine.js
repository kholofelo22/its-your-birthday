(function (window) {
  'use strict';

  var CROSSFADE_SECONDS = 5;
  var FADE_IN_SECONDS = 1.5;
  var FADE_TOGGLE_SECONDS = 3.5;
  var ANALYSIS_INTERVAL_MS = 40;
  var BEAT_COOLDOWN_MS = 180;

  var context = null;
  var masterGain = null;
  var analyser = null;
  var frequencyData = null;
  var timeData = null;
  var tracks = [];
  var buffers = [];
  var loading = [];
  var rawData = Object.create(null);
  var rawLoading = Object.create(null);
  var active = false;
  var muted = false;
  var fadingOut = false;
  var generation = 0;
  var current = null;
  var liveSegments = [];
  var frameId = null;
  var lastAnalysis = 0;
  var lastBeatAt = 0;
  var previousBass = 0;
  var beatCount = 0;
  var lastBeatLevel = 0;
  var fallbackTimer = null;
  var switchTimer = null;
  var gainAutomation = new WeakMap();

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function makeContext() {
    if (context) return context;
    var Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;

    try {
      context = new Context();
      masterGain = context.createGain();
      analyser = context.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.78;
      masterGain.gain.value = 1;
      masterGain.connect(analyser);
      analyser.connect(context.destination);
      frequencyData = new Uint8Array(analyser.frequencyBinCount);
      timeData = new Uint8Array(analyser.fftSize);
    } catch (_) {
      context = null;
      masterGain = analyser = frequencyData = timeData = null;
    }
    return context;
  }

  function resumeContext() {
    if (!context || context.state === 'running') return;
    try {
      var result = context.resume();
      if (result && typeof result.catch === 'function') result.catch(function () {});
    } catch (_) {}
  }

  function notifyAudioStatus(status, index) {
    if (!window.CustomEvent || !window.dispatchEvent) return;
    try {
      window.dispatchEvent(new window.CustomEvent('birthday-audio-status', {
        detail: { status: status, index: index }
      }));
    } catch (_) {}
  }

  function setTracks(trackUrls) {
    var next = trackUrls.slice();
    if (next.join('\n') === tracks.join('\n')) return;
    tracks = next;
    buffers = new Array(tracks.length);
    loading = new Array(tracks.length);
  }

  function fetchBytes(index) {
    var url = tracks[index];
    if (!url) return Promise.resolve(null);
    if (rawData[url]) return Promise.resolve(rawData[url]);
    if (rawLoading[url]) return rawLoading[url];
    rawLoading[url] = window.fetch(url, { credentials: 'same-origin' })
      .then(function (response) {
        if (!response || !response.ok) throw new Error('Audio fetch failed');
        return response.arrayBuffer();
      })
      .then(function (data) { rawData[url] = data; return data; })
      .catch(function () { rawLoading[url] = null; return null; });
    return rawLoading[url];
  }

  function loadTrack(index, runId) {
    var trackUrl = tracks[index];
    if (buffers[index]) return Promise.resolve(buffers[index]);
    if (loading[index]) return loading[index];
    if (!trackUrl || !context) return Promise.resolve(null);

    loading[index] = fetchBytes(index)
      .then(function (data) {
        if (!data) return null;
        return new Promise(function (resolve) {
          try {
            var decoded = context.decodeAudioData(data, resolve, function () { resolve(null); });
            if (decoded && typeof decoded.then === 'function') decoded.then(resolve, function () { resolve(null); });
          } catch (_) { resolve(null); }
        });
      })
      .then(function (buffer) {
        if (buffer) buffers[index] = buffer;
        return buffer || null;
      })
      .catch(function () { return null; })
      .then(function (buffer) {
        loading[index] = null;
        rawData[trackUrl] = null;
        rawLoading[trackUrl] = null;
        if (active && generation === runId && !buffer && index === 0) notifyAudioStatus('error', index);
        if (active && generation === runId && !current && buffer) startFirstReady(runId, index);
        return buffer;
      });
    return loading[index];
  }

  function setGain(gain, value, time, duration) {
    if (!gain || !context) return;
    var param = gain.gain;
    var now = context.currentTime;
    var when = Math.max(now, time || now);
    var state = gainAutomation.get(param) || { base: param.value, segments: [] };
    var from = state.base;
    for (var i = 0; i < state.segments.length; i += 1) {
      var segment = state.segments[i];
      if (when < segment.start) break;
      if (segment.end > segment.start && when < segment.end) {
        var progress = (when - segment.start) / (segment.end - segment.start);
        from = segment.from + (segment.to - segment.from) * progress;
        break;
      }
      from = segment.to;
    }
    try {
      param.cancelScheduledValues(when);
      param.setValueAtTime(from, when);
      if (duration > 0) param.linearRampToValueAtTime(value, when + duration);
      else param.setValueAtTime(value, when);
      state.segments = state.segments.filter(function (segment) { return segment.end < when; });
      state.segments.push({ from: from, to: value, start: when, end: duration > 0 ? when + duration : when });
      gainAutomation.set(param, state);
    } catch (_) {}
  }

  function crossfadeGains(outgoing, incoming, time, duration) {
    if (!outgoing || !incoming || !context) return;
    var samples = 65;
    var fadeOut = new Float32Array(samples);
    var fadeIn = new Float32Array(samples);
    for (var i = 0; i < samples; i += 1) {
      var progress = i / (samples - 1);
      fadeOut[i] = Math.cos(progress * Math.PI / 2);
      fadeIn[i] = Math.sin(progress * Math.PI / 2);
    }
    var when = Math.max(context.currentTime, time || context.currentTime);
    try {
      outgoing.gain.cancelScheduledValues(when);
      outgoing.gain.setValueCurveAtTime(fadeOut, when, duration);
      incoming.gain.cancelScheduledValues(when);
      incoming.gain.setValueCurveAtTime(fadeIn, when, duration);
    } catch (_) {
      setGain(outgoing, 0, when, duration);
      setGain(incoming, 1, when, duration);
    }
  }

  function stopSegments() {
    liveSegments.slice().forEach(function (segment) {
      try { segment.source.onended = null; segment.source.stop(); } catch (_) {}
      try { segment.source.disconnect(); segment.gain.disconnect(); } catch (_) {}
    });
    liveSegments.length = 0;
    current = null;
  }

  function scheduleNext(segment, runId) {
    if (!active || generation !== runId || !segment || segment.nextScheduled) return;
    segment.nextScheduled = true;
    var nextIndex = (segment.index + 1) % tracks.length;

    loadTrack(nextIndex, runId).then(function (buffer) {
      if (!active || generation !== runId || current !== segment) return;
      if (!buffer) {
        segment.nextScheduled = false;
        window.setTimeout(function () { scheduleNext(segment, runId); }, 500);
        return;
      }
      var now = context.currentTime;
      var nominal = segment.startTime + segment.buffer.duration - CROSSFADE_SECONDS;
      var startAt = Math.max(now + 0.025, nominal);
      var overlap = startAt < segment.startTime + segment.buffer.duration ?
        Math.min(CROSSFADE_SECONDS, Math.max(0, segment.startTime + segment.buffer.duration - startAt)) : 0;
      var next = createSegment(nextIndex, buffer, startAt, overlap > 0 ? 0 : FADE_IN_SECONDS, runId);
      if (!next) {
        segment.nextScheduled = false;
        window.setTimeout(function () { scheduleNext(segment, runId); }, 500);
        return;
      }
      segment.next = next;
      if (overlap > 0) {
        crossfadeGains(segment.gain, next.gain, startAt, overlap);
      }
      var delay = Math.max(0, (startAt - context.currentTime) * 1000);
      window.setTimeout(function () {
        if (active && generation === runId && segment.next === next) {
          current = next;
          scheduleNext(next, runId);
        }
      }, delay + 20);
    });
  }

  function createSegment(index, buffer, startAt, fadeIn, runId) {
    if (!context || !masterGain || !active || generation !== runId || !buffer) return null;
    try {
      var source = context.createBufferSource();
      var gain = context.createGain();
      source.buffer = buffer;
      gain.gain.value = 0;
      source.connect(gain);
      gain.connect(masterGain);
      var segment = {
        index: index,
        buffer: buffer,
        source: source,
        gain: gain,
        startTime: startAt,
        nextScheduled: false,
        next: null
      };
      source.onended = function () {
        try { source.disconnect(); gain.disconnect(); } catch (_) {}
        var liveIndex = liveSegments.indexOf(segment);
        if (liveIndex >= 0) liveSegments.splice(liveIndex, 1);
        if (!liveSegments.some(function (live) { return live.index === segment.index; })) {
          buffers[segment.index] = null;
          rawData[segment.index] = null;
          rawLoading[segment.index] = null;
        }
        if (active && generation === runId && current === segment && !segment.next) {
          current = null;
          startFirstReady(runId, (segment.index + 1) % tracks.length);
        }
      };
      liveSegments.push(segment);
      source.start(startAt);
      if (index === 0) notifyAudioStatus('playing', index);
      if (fadeIn > 0) setGain(gain, 1, startAt, fadeIn);
      return segment;
    } catch (_) { return null; }
  }

  function startFirstReady(runId, preferredIndex) {
    if (!active || generation !== runId || current || !tracks.length || !context) return;
    var found = typeof preferredIndex === 'number' ? preferredIndex : 0;
    if (!buffers[found]) {
      loadTrack(found, runId).then(function (buffer) {
        if (buffer) startFirstReady(runId, found);
      });
      return;
    }
    var at = context.currentTime + 0.025;
    var segment = createSegment(found, buffers[found], at, FADE_IN_SECONDS, runId);
    if (!segment) return;
    current = segment;
    scheduleNext(segment, runId);
  }

  function analyze() {
    frameId = null;
    if (!analyser || !active) return;
    var nowMs = Date.now();
    if (nowMs - lastAnalysis >= ANALYSIS_INTERVAL_MS) {
      lastAnalysis = nowMs;
      try {
        analyser.getByteFrequencyData(frequencyData);
        analyser.getByteTimeDomainData(timeData);
        var nyquist = context.sampleRate / 2;
        var lowEnd = Math.max(2, Math.floor(160 / nyquist * frequencyData.length));
        var lowSum = 0;
        var allSum = 0;
        var count = 0;
        for (var i = 0; i < frequencyData.length; i += 1) {
          var level = frequencyData[i] / 255;
          allSum += level;
          if (i < lowEnd) { lowSum += level; count += 1; }
        }
        var bass = count ? lowSum / count : 0;
        var rms = 0;
        for (var j = 0; j < timeData.length; j += 1) {
          var sample = (timeData[j] - 128) / 128;
          rms += sample * sample;
        }
        rms = Math.sqrt(rms / timeData.length);
        window.audioLevel = clamp((allSum / frequencyData.length) * 2.8, 0, 1);
        window.bass = clamp(bass * 2.6, 0, 1);
        var currentBass = window.bass;
        if (nowMs - lastBeatAt > BEAT_COOLDOWN_MS && currentBass > 0.16 &&
            currentBass > previousBass * 1.22 && rms > 0.025) {
          beatCount += 1;
          lastBeatAt = nowMs;
          lastBeatLevel = currentBass;
          window.audioBeat = beatCount;
        }
        previousBass = currentBass * 0.78 + previousBass * 0.22;
      } catch (_) {}
    }
    frameId = window.requestAnimationFrame(analyze);
  }

  function start(trackUrls) {
    if (!Array.isArray(trackUrls) || !trackUrls.length) return false;
    var ctx = makeContext();
    if (!ctx) return false;
    if (switchTimer !== null) { window.clearTimeout(switchTimer); switchTimer = null; }
    generation += 1;
    active = false;
    stopSegments();
    setTracks(trackUrls);
    var runId = generation;
    active = true;
    fadingOut = false;
    muted = false;
    if (fallbackTimer !== null) { window.clearTimeout(fallbackTimer); fallbackTimer = null; }
    setGain(masterGain, 1, ctx.currentTime, 0);
    resumeContext();
    if (frameId === null) frameId = window.requestAnimationFrame(analyze);
    loadTrack(0, runId);
    return true;
  }

  function switchPlaylist(trackUrls) {
    if (!Array.isArray(trackUrls) || !trackUrls.length) return false;
    var ctx = makeContext();
    if (!ctx) return false;
    if (!active) return start(trackUrls);
    if (switchTimer !== null) { window.clearTimeout(switchTimer); switchTimer = null; }
    if (fallbackTimer !== null) { window.clearTimeout(fallbackTimer); fallbackTimer = null; }
    generation += 1;
    var runId = generation;
    active = false;
    fadingOut = false;
    if (frameId !== null) window.cancelAnimationFrame(frameId);
    frameId = null;
    setTracks(trackUrls);
    setGain(masterGain, 0, ctx.currentTime, 0.8);
    resumeContext();
    switchTimer = window.setTimeout(function () {
      if (generation !== runId) return;
      stopSegments();
      active = true;
      muted = false;
      switchTimer = null;
      setGain(masterGain, 1, context.currentTime, 0);
      resumeContext();
      if (frameId === null) frameId = window.requestAnimationFrame(analyze);
      loadTrack(0, runId);
    }, 840);
    return true;
  }

  function preload(trackUrls) {
    if (!Array.isArray(trackUrls) || !trackUrls.length) return Promise.resolve([]);
    setTracks(trackUrls);
    return fetchBytes(0).then(function (data) { return data ? [data] : []; });
  }

  function toggle() {
    if (!context || !masterGain || !active) return false;
    resumeContext();
    if (fallbackTimer !== null) { window.clearTimeout(fallbackTimer); fallbackTimer = null; }
    fadingOut = false;
    muted = !muted;
    setGain(masterGain, muted ? 0 : 1, context.currentTime, FADE_TOGGLE_SECONDS);
    return muted;
  }

  function fadeOut() {
    if (!context || !masterGain || !active || fadingOut) return;
    fadingOut = true;
    setGain(masterGain, 0, context.currentTime, FADE_TOGGLE_SECONDS);
    fallbackTimer = window.setTimeout(function () {
      generation += 1;
      active = false;
      fadingOut = false;
      stopSegments();
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = null;
      fallbackTimer = null;
      if (context && context.state === 'running') {
        try { var result = context.suspend(); if (result && result.catch) result.catch(function () {}); } catch (_) {}
      }
    }, FADE_TOGGLE_SECONDS * 1000 + 80);
  }

  var engine = { start: start, switchPlaylist: switchPlaylist, preload: preload, toggle: toggle, fadeOut: fadeOut, stop: fadeOut };
  Object.defineProperties(engine, {
    isStarted: { enumerable: true, get: function () { return active; } },
    isMuted: { enumerable: true, get: function () { return muted; } }
  });
  window.audioLevel = 0;
  window.bass = 0;
  window.audioBeat = 0;
  window.AudioEngine = engine;
})(window);
