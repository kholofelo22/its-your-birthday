(function () {
  'use strict';

  var canvas, ctx, section, nameNode, continueNode;
  var rafId = 0;
  var active = false;
  var startedAt = 0;
  var lastFrame = 0;
  var lastBeat = 0;
  var fallbackAt = 0;
  var finaleStarted = false;
  var nameStarted = false;
  var continueShown = false;
  var particles = [];
  var rockets = [];
  var dpr = 1;
  var width = 0;
  var height = 0;
  var reducedMotion = false;
  var launchCount = 0;
  var maxParticles = 320;
  var shapes = ['peony', 'willow', 'ring', 'heart'];
  var colors = ['#fff1a8', '#ff6685', '#8de8ff', '#d79aff', '#fff'];

  function random(min, max) { return min + Math.random() * (max - min); }
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

  function resize() {
    if (!canvas || !ctx) return;
    var rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width || window.innerWidth);
    height = Math.max(1, rect.height || window.innerHeight);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function intensity() {
    var bass = Number(window.bass);
    var level = Number(window.audioLevel);
    var audio = Math.max(isFinite(bass) ? bass : 0, isFinite(level) ? level : 0);
    return clamp(audio, 0, 1);
  }

  function addRocket(x, targetY, opts) {
    opts = opts || {};
    if (!active || rockets.length >= (nameStarted ? 28 : 8)) return;
    rockets.push({
      x: clamp(x, 12, width - 12), y: height + 8,
      targetY: clamp(targetY, height * 0.14, height * 0.72),
      speed: opts.speed || random(390, 540), color: opts.color || colors[(Math.random() * colors.length) | 0],
      shape: opts.shape || shapes[(Math.random() * shapes.length) | 0],
      count: opts.count || (reducedMotion ? 12 : Math.round(34 + intensity() * 16)),
      user: !!opts.user
    });
  }

  function emit(x, y, color, vx, vy, life, size, gravity) {
    if (particles.length >= maxParticles) return;
    particles.push({ x: x, y: y, px: x, py: y, vx: vx, vy: vy, life: life, age: 0,
      size: size, gravity: gravity, color: color, flicker: Math.random() < 0.35 });
  }

  function burst(rocket) {
    var n = Math.min(rocket.count, maxParticles - particles.length);
    var shape = rocket.shape;
    var color = rocket.color;
    var radius = random(65, 118) * (1 + intensity() * 0.28);
    ctx.save();
    var flash = ctx.createRadialGradient(rocket.x, rocket.y, 0, rocket.x, rocket.y, 50);
    flash.addColorStop(0, 'rgba(255,255,235,0.34)');
    flash.addColorStop(1, 'rgba(255,255,235,0)');
    ctx.fillStyle = flash;
    ctx.fillRect(rocket.x - 52, rocket.y - 52, 104, 104);
    ctx.restore();

    if (shape === 'name' && rocket.points) {
      var pts = rocket.points;
      for (var q = 0; q < pts.length; q++) {
        var gold = q % 4 === 0 ? '#ffffff' : (q % 3 === 0 ? '#ffb3c6' : '#ffe58c');
        var fly = random(0.7, 1.05);
        particles.push({ x: rocket.x, y: rocket.y, px: rocket.x, py: rocket.y, sx: rocket.x, sy: rocket.y,
          tx: pts[q].x, ty: pts[q].y, target: true, fly: fly, hold: reducedMotion ? 2.5 : 3.6,
          life: fly + (reducedMotion ? 2.5 : 3.6) + 1.6, age: 0, size: random(1.4, 2.1), color: gold, vx: 0, vy: 0 });
      }
      for (var sp = 0; sp < 40; sp++) {
        var ang = random(0, Math.PI * 2), spd = random(60, 220);
        emit(rocket.x, rocket.y, '#fff8d8', Math.cos(ang) * spd, Math.sin(ang) * spd, random(0.6, 1.2), random(1, 2), 70);
      }
      return;
    }
    for (var i = 0; i < n; i++) {
      var angle, speed, vx, vy;
      if (shape === 'ring') {
        angle = Math.PI * 2 * i / Math.max(1, n) + random(-0.035, 0.035);
        speed = radius / random(0.85, 1.2);
      } else if (shape === 'heart') {
        var t = Math.PI * 2 * i / Math.max(1, n);
        var hx = 16 * Math.pow(Math.sin(t), 3);
        var hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        vx = hx * radius / 17;
        vy = hy * radius / 17;
        speed = Math.sqrt(vx * vx + vy * vy) || 1;
        angle = Math.atan2(vy, vx);
        speed *= random(0.85, 1.08);
      } else if (shape === 'letter') {
        angle = random(0, Math.PI * 2);
        speed = random(3, 13);
      } else {
        angle = random(0, Math.PI * 2);
        speed = shape === 'willow' ? random(radius * 0.52, radius * 0.95) : random(radius * 0.18, radius);
      }
      vx = Math.cos(angle) * speed;
      vy = Math.sin(angle) * speed;
      var life = shape === 'willow' ? random(1.7, 2.7) : (shape === 'letter' ? random(0.7, 1.15) : random(0.9, 1.65));
      emit(rocket.x, rocket.y, Math.random() < 0.16 ? '#fff8d8' : color,
        vx, vy, life, random(1.3, 2.3), shape === 'willow' ? 40 : (shape === 'letter' ? 10 : 74));
    }
  }

  function step(dt) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,' + (reducedMotion ? 0.32 : 0.18) + ')';
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    for (var r = rockets.length - 1; r >= 0; r--) {
      var rocket = rockets[r];
      rocket.y -= rocket.speed * dt;
      emit(rocket.x + random(-1.4, 1.4), rocket.y + random(0, 5), rocket.color,
        random(-18, 18), random(30, 85), random(0.22, 0.48), random(1, 2), 90);
      if (rocket.y <= rocket.targetY) {
        burst(rocket);
        rockets.splice(r, 1);
      }
    }

    for (var p = particles.length - 1; p >= 0; p--) {
      var particle = particles[p];
      particle.age += dt;
      if (particle.age >= particle.life) { particles.splice(p, 1); continue; }
      particle.px = particle.x;
      particle.py = particle.y;
      if (particle.target) {
        var a = particle.age, fly = particle.fly, hold = particle.hold;
        if (a < fly) {
          var k = 1 - Math.pow(1 - a / fly, 3);
          particle.x = particle.sx + (particle.tx - particle.sx) * k;
          particle.y = particle.sy + (particle.ty - particle.sy) * k;
        } else if (a < fly + hold) {
          particle.x = particle.tx + random(-0.5, 0.5);
          particle.y = particle.ty + random(-0.5, 0.5);
          particle.px = particle.x; particle.py = particle.y;
        } else {
          if (!particle.released) { particle.released = true; particle.vx = random(-14, 14); particle.vy = random(-10, 12); }
          particle.vy += 38 * dt;
          particle.x += particle.vx * dt;
          particle.y += particle.vy * dt;
        }
        var na = a < fly ? 1 : (a < fly + hold ? 0.8 + Math.random() * 0.2 : 1 - (a - fly - hold) / (particle.life - fly - hold));
        ctx.globalAlpha = clamp(na, 0, 1);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        if (a < fly) {
          ctx.strokeStyle = particle.color; ctx.lineWidth = particle.size * 0.8;
          ctx.beginPath(); ctx.moveTo(particle.px, particle.py); ctx.lineTo(particle.x, particle.y); ctx.stroke();
        }
        continue;
      }
      particle.vy += particle.gravity * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vx *= Math.pow(0.985, dt * 60);
      particle.vy *= Math.pow(0.99, dt * 60);
      var alpha = 1 - particle.age / particle.life;
      if (particle.flicker) alpha *= 0.72 + Math.random() * 0.28;
      ctx.strokeStyle = particle.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = particle.size;
      ctx.beginPath();
      ctx.moveTo(particle.px, particle.py);
      ctx.lineTo(particle.x, particle.y);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(7, 7, 15, 0.96)';
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (var b = 0; b <= 24; b++) {
      var bx = width * b / 24;
      var bh = height * (0.075 + (Math.sin(b * 7.13) + 1) * 0.045);
      var bw = width / 24;
      ctx.lineTo(bx, height - bh);
      ctx.lineTo(bx + bw * 0.72, height - bh);
      ctx.lineTo(bx + bw * 0.72, height);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function sampleName(text) {
    var off = document.createElement('canvas');
    var octx = off.getContext('2d');
    if (!octx || !text) return [];
    var safeText = String(text).trim().slice(0, 40);
    var fontSize = clamp(Math.min(width * 0.2, 130), 48, 130);
    octx.font = '600 ' + fontSize + 'px Poppins, system-ui, sans-serif';
    var measured = octx.measureText(safeText).width;
    var w = Math.max(1, Math.min(900, Math.ceil(measured + 20)));
    var h = Math.ceil(fontSize * 1.5);
    off.width = w; off.height = h;
    octx.font = '600 ' + fontSize + 'px Poppins, system-ui, sans-serif';
    octx.textAlign = 'center'; octx.textBaseline = 'middle';
    octx.fillStyle = '#fff'; octx.fillText(safeText, w / 2, h / 2, w - 8);
    var data;
    try { data = octx.getImageData(0, 0, w, h).data; } catch (e) { return []; }
    var points = [];
    var stride = Math.max(3, Math.round(fontSize / (width < 600 ? 16 : 20)));
    for (var y = 0; y < h; y += stride) {
      for (var x = 0; x < w; x += stride) {
        if (data[(y * w + x) * 4 + 3] > 100) points.push({ x: x, y: y });
      }
    }
    var scale = Math.min(1, (width * 0.88) / w, (height * 0.32) / h);
    var left = (width - w * scale) / 2;
    var top = height * 0.35 - h * scale / 2;
    return points.map(function (point) {
      return { x: left + point.x * scale, y: top + point.y * scale };
    });
  }

  function revealName() {
    var points = sampleName(nameText);
    if (!points.length) {
      if (nameNode) nameNode.textContent = nameText;
      if (continueNode) continueNode.hidden = false;
      continueShown = true;
      return;
    }
    var cap = reducedMotion ? 160 : (width < 600 ? 320 : 520);
    if (points.length > cap) {
      var thin = [];
      for (var i = 0; i < cap; i++) thin.push(points[(i * points.length / cap) | 0]);
      points = thin;
    }
    maxParticles = points.length + 260;
    rockets = rockets.filter(function (r) { return r.user; });
    nameStarted = true;
    var cx = width / 2, cy = height * 0.35;
    rockets.push({ x: cx, y: height + 8, targetY: cy, speed: 640, color: '#fff1a8', shape: 'name',
      count: 0, user: false, points: points });
    nameRevealAt = performance.now() + (reducedMotion ? 2000 : 3400);
  }

  var nameText = '';
  var nameRevealAt = 0;
  function userLaunch(event) {
    if (!active) return;
    var rect = canvas.getBoundingClientRect();
    var x = event.clientX - rect.left;
    var y = event.clientY - rect.top;
    addRocket(x, y, { shape: shapes[launchCount++ % shapes.length], user: true, count: reducedMotion ? 10 : 38 });
  }

  function frame(now) {
    rafId = 0;
    if (!active) return;
    var dt = Math.min(0.04, Math.max(0, (now - (lastFrame || now)) / 1000));
    lastFrame = now;
    var elapsed = now - startedAt;
    var duration = reducedMotion ? 6500 : 14000;

    var beat = Number(window.audioBeat);
    if (isFinite(beat) && beat > lastBeat) {
      var changes = Math.min(2, Math.floor(beat - lastBeat));
      lastBeat = beat;
      for (var b = 0; b < changes; b++) {
        addRocket(random(width * 0.16, width * 0.84), random(height * 0.2, height * 0.57), { count: reducedMotion ? 10 : undefined });
      }
    }
    if (elapsed < duration - 2200 && now >= fallbackAt) {
      addRocket(random(width * 0.18, width * 0.82), random(height * 0.2, height * 0.58));
      fallbackAt = now + (reducedMotion ? 1700 : random(1050, 1650));
    }
    if (elapsed >= duration - 2300 && !finaleStarted) {
      finaleStarted = true;
      for (var j = 0; j < (reducedMotion ? 3 : 8); j++) {
        addRocket(random(width * 0.12, width * 0.88), random(height * 0.16, height * 0.5),
          { shape: j % 2 ? 'ring' : 'peony', count: reducedMotion ? 12 : 54, speed: random(430, 560) });
      }
    }
    if (elapsed >= duration && !nameStarted) revealName();
    if (nameStarted && !continueShown && now >= nameRevealAt) {
      if (continueNode) continueNode.hidden = false;
      continueShown = true;
    }

    step(dt);
    if (elapsed >= duration && continueShown && rockets.length === 0 && particles.length === 0) {
      active = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(frame);
  }

  function start(name) {
    stop();
    canvas = document.getElementById('fireworksCanvas');
    if (!canvas || !canvas.getContext) return;
    ctx = canvas.getContext('2d');
    if (!ctx) return;
    section = document.getElementById('fireworks');
    nameNode = document.getElementById('fireworksName');
    continueNode = document.getElementById('fireworksContinue');
    nameText = name == null ? '' : String(name);
    if (nameNode) nameNode.textContent = '';
    if (continueNode) continueNode.hidden = true;
    reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    maxParticles = reducedMotion ? 90 : (window.innerWidth < 600 ? 190 : 320);
    particles = []; rockets = []; launchCount = 0;
    finaleStarted = false; nameStarted = false; continueShown = false;
    nameRevealAt = 0; lastFrame = 0;
    resize();
    if (section && section.hidden) section.hidden = false;
    canvas.addEventListener('pointerdown', userLaunch);
    window.addEventListener('resize', resize);
    lastBeat = Number(window.audioBeat) || 0;
    startedAt = performance.now();
    fallbackAt = startedAt + 250;
    active = true;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    active = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    if (canvas) canvas.removeEventListener('pointerdown', userLaunch);
    window.removeEventListener('resize', resize);
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    particles = []; rockets = [];
    canvas = ctx = section = nameNode = continueNode = null;
  }

  window.FireworksScene = { start: start, stop: stop };
})();
