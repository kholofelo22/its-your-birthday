const CONFIG = {
  name: "Akani",
  password: "uncle faouzi",
  song: "",
  unlockAt: "2026-12-29T00:00:00+02:00", // Her birthday, midnight South Africa time.
  // Edit CONFIG.text below to personalize all visitor-facing wording, grouped by screen.
  text: {
    page: { title: "The Drop", language: "en" },
    countdown: {
      kicker: "Ke tlala ka wena thata, ko iretse something nyana",
      title: "Specially made for wena…",
      ariaLabel: "It took me a lot of time, mara it was definitely worth it.",
      units: { days: "days", hours: "hours", minutes: "minutes", seconds: "seconds" },
      audio: {
        start: "Tap anywhere, onyako utlwella music nyana during the countdown.",
        loading: "Loading the first song…",
        startError: "Music could not start. Try tapping again or use another browser.",
        playing: "Keo dlalla sefela today, ka drop ka 12",
        loadError: "The soundtrack could not load. Check your connection, then tap again."
      }
    },
    opening: {
      lines: ["I made something for you…", "It took a while.", "You're going to love this."],
      skipButton: "Skip"
    },
    gate: {
      heading: "Open up and see what I have for you.",
      subheading: "Prove it's you.",
      placeholder: "The answer…",
      hint: "Your favourite icecream store🍦🍨",
      unlockButton: "Unlock"
    },
    intro: {
      heading: "Happy Birthday",
      body: "Xi tekile nkari wa mina. I hope you notice the effort. It was worth every second, especially the Xitsonga.",
      startButton: "Start 🫵🏿"
    },
    wrapped: {
      tapInstruction: "tap right for next • left for back",
      continueButton: "Continue",
      slides: [
        { label: "Your 2026, Special Wrapped", big: "😭😭", text: "A year in review, starring you!!!🫵🏿🫵🏿" },
        { label: "Times you made me laugh", big: "1,284", text: "Comedian." },
        { label: "Top word of your year", big: "'Bitch'", text: "It's stuck in my head now." },
        { label: "Moment of the year", big: "The night just after HypeNation", text: "I just wanted the conversation to go on and on and on..." },
        { label: "Your personality type", big: "Very Talkative", text: "Rare. Iconic. Dramatic. Mabalabala." }
      ]
    },
    stars: {
      heading: "Every star is a memory",
      instruction: "Tap the glowing ones.",
      nextButton: "Next",
      memories: [
        { title: "The day we met", text: "You looked really shy. Then I got to know you and found out you were the complete opposite.", photo: "" },
        { title: "When you had my back", text: "You were by my side at my lowest, when I was facing COS110 and losing faith. When they say through thick and thin bara wena mfanak🤞.", photo: "" },
        { title: "Something I never told you", text: "My initial intention was to make you my girlfriend mara i found something better instead, you are a real impact in my life. ", photo: "" },
        { title: "What's next", text: "There's a lot planned for next year, and I'll be there whenever you need me.", photo: "" },
        { title: "Exam season survivors", text: "The late nights, the panic, the long study sessions before tests. We made it through 2026 together.", photo: "" },
        { title: "What I admire about you", text: "Your huge head carries a lot of knowledge. A wise woman once said...", photo: "images/WhatsApp Image 2026-12-28 at 13.41.35.jpeg" }
      ]
    },
    modal: { closeButton: "Close" },
    gallery: {
      heading: "Little moments, kept close",
      emptyMessage: "Your photos and videos will be added here soon.",
      progressLabel: "Gallery progress",
      previousLabel: "Previous memory",
      nextLabel: "Next memory",
      previousArrow: "‹",
      nextArrow: "›",
      continueButton: "Continue",
      memoryFallback: "Memory {index}",
      videoLabel: "Gallery video: {caption}",
      videoNumberLabel: "Gallery video {index}",
      dotLabel: "Show memory {index} of {total}"
    },
    cake: {
      heading: "Make a wish…",
      instruction: "…then hunga makhandlela. Yes, actually blow!",
      micButton: "🎤 Let me hear you blow",
      initialStatus: "No mic? Tap each candle.",
      wishMadeStatus: "Wish made. 💫",
      listeningStatus: "Listening… blow!",
      micErrorStatus: "Couldn't reach the mic. Tap each candle instead.",
      finaleButton: "One more thing…"
    },
    fireworks: {
      canvasLabel: "Fireworks in the night sky",
      continueButton: "Continue to your flowers",
      hint: "Tap anywhere on the screen to launch a firework."
    },
    bouquet: {
      ariaLabel: "A bouquet of red roses",
      letterTitle: "These are for you.",
      letter: [
        "You once asked me to code you a rose. I didn't want to give you just one.",
        "Next time you want roses, just look in the mirror. U sasekile. Ndzi themba leswaku Xikwembu xi ta ku nyika many more years.",
        "Just know hore I really appreciate you being in my life. You're special, and I don't want to lose you.",
        "I first befriended you for something else, but I ended up with something better.",
        "This might sound a bit weird, mara your birthday really means a lot to me, kaore without this day I wouldn't have such a special gem in my life.",
        "A special soul I feel called to protect and cherish.",
        "God must have really taken His time ka wena.",
        "Loko a hetile ku ku vumba, a vona leswaku u masterpiece, then He sent you to me as a gift worth more than any mineral in this world.",
        "Happy birthday. Thank you for being exactly who you are. You are deeply appreciated, ko rata thata❤️."
      ],
      signature: "Bra Kholo",
      replayButton: "Watch them bloom again 🌹"
    }
  },
  countdownTracks: [
    "audio/kekele-heke.mp3",
    "audio/xigubu.mp3",
   "audio/PLG Chanty, Gusba Banana & Primo ZA – Macheleni (Official Music Video).mp3",
    
   
    
    
    "audio/baby-girl.mp3",
    "audio/Bjaleni(Skinny Malepolana) (feat. Patron West, Jojo Manjaro, Gallarbass, (Aofishehlaga)Steel.mp3",
    "audio/shayla.mp3",
    

    
    "audio/jiki-jiki.mp3",
    "audio/10 GRAM.mp3",

    "audio/Blissbouy - Tshunela ft. Life Enhle (Official Music Video).mp3",
    "audio/Bengu.mp3",
    
    "audio/MaDouble.mp3",
    "audio/xigaza-monday.mp3",
    "audio/Mihlali The Guy, Dankie boi, Mr Thela, Cairo CPT, Sino Msolo, Konke - Wo Lo (Official Music Video).mp3",
    
    "audio/make-you-proud.mp3",
    "audio/bonnie-clyde.m4a",
    "audio/asibe-happy.mp3",
    "audio/into-ingawe.mp3",
    "audio/na-birthday.mp3"
    
  ],
  showTracks: [
    "audio/drive-me-crazy.m4a",
    "audio/little-fears.m4a",
    
    "audio/five-roses.m4a",
    "audio/baby-girl.mp3",
    "audio/shayla.mp3",
    "audio/na-birthday.mp3",
    "audio/kwenzekile.mp3",
    "audio/kwalula.mp3",
    "audio/ballerz-birthday.mp3",
  ],

  // Add { photo: "images/photo.jpg", caption: "..." } or { video: "images/clip.mp4", caption: "..." } per gallery slide.
  gallery: [
    
    { photo: "images/WhatsApp Image 2026-12-26 at 21.12.43.jpeg", caption: "" },
    { photo: "images/WhatsApp Image 2026-12-26 at 21.12.43 (1).jpeg", caption: "" },
    { video: "images/WhatsApp Video 2026-12-26 at 21.13.07.mp4", caption: "" },
    { photo: "images/WhatsApp Image 2026-12-26 at 21.16.17.jpeg", caption: "" },
    { photo: "images/WhatsApp Image 2026-12-26 at 21.16.18.jpeg", caption: "" },
    { photo: "images/WhatsApp Image 2026-12-26 at 21.16.18 (1).jpeg", caption: "" },
    { video: "images/WhatsApp Video 2026-12-26 at 21.18.22.mp4", caption: "" },
    { video: "images/WhatsApp Video 2026-12-26 at 21.27.14.mp4", caption: "" },
    { video: "images/IMG_0513.mp4", caption: "" },
    { video: "WhatsApp Video 2026-12-27 at 14.17.02.mp4", caption:""},
    { photo: "images/birthday-cake-memory.jpg", caption: "" }
  ],

  candles: 5,

};
/* ===================================================================== */

const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a);
function getText(path) {
  return path.split('.').reduce((value, key) => value == null ? undefined : value[key], CONFIG.text);
}
function formatText(template, values) {
  return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, String(value)), String(template));
}
function applyConfiguredText() {
  document.documentElement.lang = CONFIG.text.page.language || 'en';
  document.title = CONFIG.text.page.title || '';
  document.querySelectorAll('[data-copy]').forEach(node => {
    const value = getText(node.dataset.copy);
    node.textContent = value == null ? '' : String(value);
  });
  document.querySelectorAll('[data-copy-aria-label]').forEach(node => {
    const value = getText(node.dataset.copyAriaLabel);
    if (value != null) node.setAttribute('aria-label', String(value));
  });
  document.querySelectorAll('[data-copy-placeholder]').forEach(node => {
    const value = getText(node.dataset.copyPlaceholder);
    if (value != null) node.setAttribute('placeholder', String(value));
  });
}
applyConfiguredText();

/* ---------- scene switching ---------- */
const onEnter = {};
let transitionToken = 0;
function go(id) {
  const target = $(id);
  if (!target) return;
  const previous = document.querySelector('.scene.active');
  if (previous === target) return;
  transitionToken += 1;
  const token = transitionToken;
  document.querySelectorAll('.scene').forEach(s => {
    s.classList.remove('transition-iris', 'transition-soft');
    s.classList.toggle('active', s === target);
  });
  if (previous && previous.id === 'fireworks' && id !== 'fireworks' && window.FireworksScene) window.FireworksScene.stop();
  if (previous && previous.id === 'gallery') {
    const galleryVideo = $('galleryVideo');
    restoreGalleryMusic();
    galleryVideo.pause();
    galleryVideo.hidden = true;
    galleryVideo.removeAttribute('src');
    galleryVideo.removeAttribute('poster');
    galleryVideo.load();
  }
  if (onEnter[id]) onEnter[id]();
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  requestAnimationFrame(() => {
    if (token !== transitionToken || !target.classList.contains('active')) return;
    const cinematic = ['gate', 'wrapped', 'stars', 'gallery', 'cake', 'fireworks', 'bouquet'].includes(id);
    target.classList.add(cinematic ? 'transition-iris' : 'transition-soft');
    const cls = cinematic ? 'transition-iris' : 'transition-soft';
    target.addEventListener('animationend', () => {
      if (token === transitionToken) target.classList.remove(cls);
    }, { once: true });
  });
}

/* ---------- gate ---------- */
 $('hint').textContent = CONFIG.text.gate.hint;
function tryUnlock() {
  const v = $('pw').value.trim().toLowerCase();
  if (v === CONFIG.password.toLowerCase()) {
    if (CONFIG.song) { const a = new Audio(CONFIG.song); a.loop = true; a.volume = .6; a.play().catch(() => {}); }
    go('intro');
  } else {
    const g = $('gate'); g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake');
  }
}
$('pwBtn').onclick = tryUnlock;
$('pw').addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });

/* ---------- intro ---------- */
$('herName').textContent = CONFIG.name;
onEnter.intro = () => {
  burst(innerWidth / 2, innerHeight / 3, 120);
  const introText = CONFIG.text.intro.body;
  const t = $('typed'); t.textContent = ''; let i = 0;
  (function type() { if (i <= introText.length) { t.textContent = introText.slice(0, i++); setTimeout(type, 38); } })();
};

/* ---------- countdown + cinematic opening ---------- */
let openingToken = 0, openingTimers = [], countdownTimer = null;
function beginOpening() {
  openingToken += 1;
  const token = openingToken, node = $('openingText');
  openingTimers.forEach(clearTimeout); openingTimers = [];
  node.textContent = ''; node.classList.remove('visible');
  if (window.AudioEngine && window.AudioEngine.isStarted) startPlaylist('show');
  const lines = (CONFIG.text.opening.lines || []).map(line => String(line).replaceAll('{name}', CONFIG.name));
  let index = 0;
  function nextLine() {
    if (token !== openingToken) return;
    if (index >= lines.length) { go('gate'); return; }
    node.textContent = lines[index++];
    requestAnimationFrame(() => node.classList.add('visible'));
    openingTimers.push(setTimeout(() => {
      node.classList.remove('visible');
      openingTimers.push(setTimeout(nextLine, 450));
    }, 1850));
  }
  nextLine();
}
function skipOpening() {
  openingToken += 1;
  openingTimers.forEach(clearTimeout); openingTimers = [];
  go('gate');
}
$('skipOpening').onclick = skipOpening;
$('opening').addEventListener('pointerdown', e => {
  if (e.target !== $('skipOpening')) skipOpening();
});
onEnter.opening = beginOpening;

function startCountdownOrPreview() {
  const params = new URLSearchParams(location.search);
  const jump = params.get('scene');
  const preview = params.get('preview') === '1';
  const unlock = Date.parse(CONFIG.unlockAt);
  const audioHint = $('countdownAudioHint');
  audioHint.textContent = CONFIG.text.countdown.audio.start;
  audioHint.hidden = !COUNTDOWN_TRACKS.length;
  if (preview || !Number.isFinite(unlock) || Date.now() >= unlock) {
    if (countdownTimer) clearInterval(countdownTimer);
    if (jump && $(jump)) go(jump);
    else go('opening');
    return;
  }
  go('countdown');
  function tick() {
    const remaining = Math.max(0, unlock - Date.now());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor(remaining % 86400000 / 3600000);
    const minutes = Math.floor(remaining % 3600000 / 60000);
    const seconds = Math.floor(remaining % 60000 / 1000);
    $('countDays').textContent = String(days).padStart(2, '0');
    $('countHours').textContent = String(hours).padStart(2, '0');
    $('countMinutes').textContent = String(minutes).padStart(2, '0');
    $('countSeconds').textContent = String(seconds).padStart(2, '0');
    if (!remaining) {
      clearInterval(countdownTimer); countdownTimer = null;
      burst(innerWidth / 2, innerHeight / 2, 90);
      if (jump && $(jump)) go(jump); else go('opening');
    }
  }
  tick(); countdownTimer = setInterval(tick, 1000);
}

const COUNTDOWN_TRACKS = CONFIG.countdownTracks || [];
const SHOW_TRACKS = CONFIG.showTracks || [];
let activePlaylist = null;
function startPlaylist(which) {
  const playlist = which === 'countdown' ? COUNTDOWN_TRACKS : SHOW_TRACKS;
  if (!playlist.length || !window.AudioEngine) return false;
  if (activePlaylist === which && window.AudioEngine.isStarted) return true;
  const started = window.AudioEngine.isStarted && window.AudioEngine.switchPlaylist ?
    window.AudioEngine.switchPlaylist(playlist) : window.AudioEngine.start(playlist);
  if (started) activePlaylist = which;
  return !!started;
}
function startPlaylistFromGesture(event) {
  if (event && event.target && event.target.closest && event.target.closest('#galleryVideo')) return;
  if ($('countdown').classList.contains('active')) {
    const hint = $('countdownAudioHint');
    if (activePlaylist !== 'countdown' || !window.AudioEngine || !window.AudioEngine.isStarted)
      hint.textContent = CONFIG.text.countdown.audio.loading;
    if (!startPlaylist('countdown')) hint.textContent = CONFIG.text.countdown.audio.startError;
  } else startPlaylist('show');
}
window.addEventListener('birthday-audio-status', event => {
  if (!$('countdown').classList.contains('active')) return;
  const hint = $('countdownAudioHint');
  if (event.detail && event.detail.status === 'playing') hint.textContent = CONFIG.text.countdown.audio.playing;
  if (event.detail && event.detail.status === 'error') {
    hint.textContent = CONFIG.text.countdown.audio.loadError;
    activePlaylist = null;
  }
});
document.addEventListener('pointerdown', startPlaylistFromGesture, { passive: true, capture: true });
document.addEventListener('touchstart', startPlaylistFromGesture, { passive: true, capture: true });
document.addEventListener('keydown', startPlaylistFromGesture, true);


/* ---------- wrapped ---------- */
const grads = [
  'linear-gradient(160deg,#ff3d6e,#7b1fa2)', 'linear-gradient(160deg,#1db954,#0b4d2a)',
  'linear-gradient(160deg,#ff8a00,#e52e71)', 'linear-gradient(160deg,#4158d0,#c850c0)',
  'linear-gradient(160deg,#f7b733,#fc4a1a)', 'linear-gradient(160deg,#00c6ff,#0072ff)'
];
let wi = 0;
$('bars').innerHTML = CONFIG.text.wrapped.slides.map(() => '<i></i>').join('');
function renderWrapped() {
  const s = CONFIG.text.wrapped.slides[wi];
  $('story').style.background = grads[wi % grads.length];
  [...$('bars').children].forEach((b, i) => b.classList.toggle('on', i <= wi));
  const slide = $('slide'); slide.replaceChildren();
  const pop = document.createElement('div'); pop.className = 'pop';
  const label = document.createElement('div'); label.className = 'label'; label.textContent = s.label;
  const big = document.createElement('div'); big.className = 'big'; big.id = 'bigNum'; big.textContent = s.big;
  const text = document.createElement('div'); text.className = 'text'; text.textContent = s.text;
  pop.append(label, big, text); slide.appendChild(pop);
  if (/^[\d,]+$/.test(s.big)) countUp($('bigNum'), parseInt(s.big.replace(/,/g, ''), 10));
  $('wrapNext').style.visibility = wi === CONFIG.text.wrapped.slides.length - 1 ? 'visible' : 'hidden';
}
function countUp(el, target) {
  const t0 = performance.now();
  (function f(now) {
    const k = Math.min(1, (now - t0) / 1400), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
    el.textContent = v.toLocaleString('en-US');
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}
$('story').onclick = e => {
  const r = e.currentTarget.getBoundingClientRect();
  if (e.clientX - r.left < r.width / 3) wi = Math.max(0, wi - 1);
  else wi = Math.min(CONFIG.text.wrapped.slides.length - 1, wi + 1);
  renderWrapped();
};
onEnter.wrapped = () => { wi = 0; renderWrapped(); };

/* ---------- memory stars ---------- */
const spots = [[20, 30], [74, 24], [42, 48], [82, 58], [22, 70], [58, 72], [50, 30], [32, 85]];
CONFIG.text.stars.memories.forEach((m, i) => {
  const b = document.createElement('button');
  b.className = 'mstar';
  const [x, y] = spots[i % spots.length];
  b.style.left = x + '%'; b.style.top = y + '%';
  b.style.animationDelay = (i * .4) + 's';
  b.setAttribute('aria-label', m.title);
  b.onclick = () => {
    $('mTitle').textContent = m.title;
    $('mText').textContent = m.text;
    const photo = $('modalPhoto');
    if (m.photo) { photo.src = m.photo; photo.alt = m.title; photo.hidden = false; }
    else { photo.removeAttribute('src'); photo.alt = ''; photo.hidden = true; }
    $('modal').classList.add('open'); b.classList.add('seen');
  };
  $('mstars').appendChild(b);
});
const sky = $('sky'), sctx = sky.getContext('2d');
let skyStars = [];
function sizeSky() {
  sky.width = innerWidth * devicePixelRatio; sky.height = innerHeight * devicePixelRatio;
  skyStars = Array.from({ length: 260 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(.3, 1.4), p: rnd(0, 6.28), s: rnd(.5, 2) }));
}
sizeSky(); addEventListener('resize', sizeSky);
(function drawSky(t) {
  if ($('stars').classList.contains('active')) {
    sctx.clearRect(0, 0, sky.width, sky.height);
    for (const s of skyStars) {
      sctx.globalAlpha = Math.min(1, .32 + .56 * Math.abs(Math.sin(s.p + t / 1000 * s.s)) + (Number(window.audioLevel) || 0) * .2);
      sctx.fillStyle = '#fff';
      sctx.beginPath(); sctx.arc(s.x * sky.width, s.y * sky.height, s.r * devicePixelRatio, 0, 6.29); sctx.fill();
    }
  }
  requestAnimationFrame(drawSky);
})(0);

/* ---------- photo and video memories gallery ---------- */
let galleryIndex = 0, galleryRenderToken = 0, galleryVideoMutedMusic = false;
function getGalleryMedia(item, index) {
  const videoExtension = /\.(mp4|m4v|webm|ogv)(?:[?#].*)?$/i;
  if (typeof item === 'string') {
    return { type: videoExtension.test(item) ? 'video' : 'image', src: item, caption: '', poster: '', alt: formatText(CONFIG.text.gallery.memoryFallback, { index: index + 1 }) };
  }
  item = item || {};
  const src = item.video || item.src || item.photo || '';
  const type = item.type === 'video' || !!item.video || videoExtension.test(String(src)) ? 'video' : 'image';
  return {
    type: type,
    src: src,
    caption: item.caption || '',
    poster: item.poster || '',
    alt: item.alt || item.caption || formatText(CONFIG.text.gallery.memoryFallback, { index: index + 1 })
  };
}
function restoreGalleryMusic() {
  if (galleryVideoMutedMusic && window.AudioEngine && window.AudioEngine.isStarted && window.AudioEngine.isMuted)
    window.AudioEngine.toggle();
  galleryVideoMutedMusic = false;
}
$('galleryVideo').addEventListener('play', () => {
  if (window.AudioEngine && window.AudioEngine.isStarted && !window.AudioEngine.isMuted && window.AudioEngine.toggle) {
    window.AudioEngine.toggle();
    galleryVideoMutedMusic = true;
  }
});
$('galleryVideo').addEventListener('pause', restoreGalleryMusic);
$('galleryVideo').addEventListener('ended', restoreGalleryMusic);
function renderGallery() {
  const renderToken = ++galleryRenderToken;
  const items = CONFIG.gallery || [];
  const photo = $('galleryPhoto'), video = $('galleryVideo'), empty = $('galleryEmpty'), caption = $('galleryCaption');
  const dots = $('galleryDots'), prev = $('galleryPrev'), next = $('galleryNext'), proceed = $('galleryContinue');
  dots.innerHTML = '';
  video.pause();
  if (!items.length) {
    photo.hidden = true; photo.removeAttribute('src'); photo.alt = '';
    video.hidden = true; video.removeAttribute('src'); video.removeAttribute('poster'); video.load();
    empty.hidden = false;
    caption.textContent = '';
    prev.disabled = true; next.disabled = true;
      proceed.textContent = CONFIG.text.gallery.continueButton; proceed.hidden = false;
    caption.hidden = true;
    return;
  }
  galleryIndex = Math.max(0, Math.min(galleryIndex, items.length - 1));
  const item = items[galleryIndex], media = getGalleryMedia(item, galleryIndex);
  empty.hidden = !!media.src;
  photo.classList.add('changing');
  video.classList.add('changing');
  const showMedia = () => {
    if (renderToken !== galleryRenderToken) return;
    if (media.type === 'video') {
      photo.hidden = true; photo.removeAttribute('src'); photo.alt = '';
      video.hidden = !media.src;
      video.controls = true; video.playsInline = true; video.preload = 'metadata';
      video.setAttribute('playsinline', ''); video.setAttribute('webkit-playsinline', '');
      video.defaultMuted = false; video.muted = false;
      video.setAttribute('aria-label', media.caption ? formatText(CONFIG.text.gallery.videoLabel, { caption: media.caption }) : formatText(CONFIG.text.gallery.videoNumberLabel, { index: galleryIndex + 1 }));
      if (media.poster) video.poster = media.poster; else video.removeAttribute('poster');
      if (media.src && video.getAttribute('src') !== media.src) {
        video.removeAttribute('src'); video.src = media.src; video.load();
      } else if (media.src && video.readyState) {
        try { video.currentTime = 0; } catch (_) {}
      }
      requestAnimationFrame(() => { if (renderToken === galleryRenderToken) video.classList.remove('changing'); });
    } else {
      video.hidden = true; video.removeAttribute('src'); video.removeAttribute('poster'); video.load();
      if (media.src) { photo.src = media.src; photo.alt = media.alt; photo.hidden = false; }
      else { photo.hidden = true; photo.removeAttribute('src'); photo.alt = ''; }
      requestAnimationFrame(() => { if (renderToken === galleryRenderToken) photo.classList.remove('changing'); });
    }
  };
  const visibleSource = !photo.hidden && photo.currentSrc ? photo.currentSrc : (!video.hidden && video.currentSrc ? video.currentSrc : '');
  const nextSource = media.src ? new URL(media.src, document.baseURI).href : '';
  if (visibleSource && visibleSource !== nextSource) setTimeout(showMedia, 160); else showMedia();
  caption.textContent = media.caption;
  caption.hidden = !media.caption;
  items.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button'; dot.className = 'gallery-dot' + (i === galleryIndex ? ' active' : '');
    dot.setAttribute('aria-label', formatText(CONFIG.text.gallery.dotLabel, { index: i + 1, total: items.length }));
    dot.setAttribute('aria-current', i === galleryIndex ? 'true' : 'false');
    dot.onclick = () => { galleryIndex = i; renderGallery(); };
    dots.appendChild(dot);
  });
  prev.disabled = galleryIndex === 0;
  next.disabled = galleryIndex === items.length - 1;
  proceed.hidden = galleryIndex !== items.length - 1;
  proceed.textContent = CONFIG.text.gallery.continueButton;
}
function moveGallery(delta) {
  const count = (CONFIG.gallery || []).length;
  if (!count) return;
  galleryIndex = Math.max(0, Math.min(count - 1, galleryIndex + delta));
  renderGallery();
}
 $('galleryPrev').onclick = () => moveGallery(-1);
$('galleryNext').onclick = () => moveGallery(1);
onEnter.gallery = renderGallery;
let galleryPointerX = null;
$('galleryFrame').addEventListener('pointerdown', e => {
  galleryPointerX = e.target === $('galleryVideo') ? null : e.clientX;
});
$('galleryFrame').addEventListener('pointerup', e => {
  if (galleryPointerX === null) return;
  const delta = e.clientX - galleryPointerX; galleryPointerX = null;
  if (Math.abs(delta) > 45) moveGallery(delta < 0 ? 1 : -1);
});

/* ---------- cake ---------- */
for (let i = 0; i < CONFIG.candles; i++) {
  const c = document.createElement('div');
  c.className = 'candle'; c.innerHTML = '<div class="flame"></div>';
  c.onclick = () => blowOut(c);
  $('candles').appendChild(c);
}
let micStream = null;
function blowOut(c) {
  if (c.classList.contains('out')) return;
  c.classList.add('out');
  const s = document.createElement('div'); s.className = 'smoke'; c.appendChild(s);
  setTimeout(() => s.remove(), 1700);
  const lit = document.querySelectorAll('.candle:not(.out)').length;
  if (lit === 0) {
    if (micStream) micStream.getTracks().forEach(t => t.stop());
    $('cakeStatus').textContent = CONFIG.text.cake.wishMadeStatus;
    $('micBtn').style.display = 'none';
    burst(innerWidth / 2, innerHeight / 2, 220);
    setTimeout(() => { $('finaleBtn').style.display = 'inline-block'; }, 1200);
  }
}
$('micBtn').onclick = async () => {
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const an = ac.createAnalyser(); an.fftSize = 512;
    ac.createMediaStreamSource(micStream).connect(an);
    const buf = new Uint8Array(an.fftSize);
    let hot = 0, cool = 0;
    $('cakeStatus').textContent = CONFIG.text.cake.listeningStatus;
    (function listen() {
      an.getByteTimeDomainData(buf);
      let sum = 0; for (const v of buf) { const d = (v - 128) / 128; sum += d * d; }
      const rms = Math.sqrt(sum / buf.length);
      hot = rms > 0.16 ? hot + 1 : Math.max(0, hot - 1);      // raise 0.16 if it triggers too easily
      if (hot > 4 && performance.now() > cool) {
        const lit = [...document.querySelectorAll('.candle:not(.out)')];
        lit.sort(() => Math.random() - .5).slice(0, 2).forEach(blowOut);
        cool = performance.now() + 300;
      }
      if (document.querySelectorAll('.candle:not(.out)').length) requestAnimationFrame(listen);
    })();
  } catch (e) {
    $('cakeStatus').textContent = CONFIG.text.cake.micErrorStatus;
  }
};

/* =====================================================================
   THE ROSE BOUQUET — every petal is generated in code
   ===================================================================== */
const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
let blooming = [];   // every piece that unfolds: {g, delay}

function defs(svg) {
  const d = el('defs', {}, svg);
  // three slightly different reds so the bouquet looks natural
  const reds = [['#3d0010', '#9b0f27', '#e0304a'], ['#2e000b', '#82081e', '#c81d3a'], ['#4a0014', '#b0142f', '#f2506a']];
  reds.forEach(([a, b, c], i) => {
    const o = el('linearGradient', { id: 'pOut' + i, x1: 0, y1: 1, x2: 0, y2: 0 }, d);
    el('stop', { offset: 0, 'stop-color': a }, o); el('stop', { offset: .55, 'stop-color': b }, o); el('stop', { offset: 1, 'stop-color': c }, o);
    const n = el('linearGradient', { id: 'pIn' + i, x1: 0, y1: 1, x2: 0, y2: 0 }, d);
    el('stop', { offset: 0, 'stop-color': '#1a0005' }, n); el('stop', { offset: .55, 'stop-color': a }, n); el('stop', { offset: 1, 'stop-color': b }, n);
  });
  const core = el('radialGradient', { id: 'core' }, d);
  el('stop', { offset: 0, 'stop-color': '#0d0002' }, core); el('stop', { offset: 1, 'stop-color': '#3d0010', 'stop-opacity': 0 }, core);
  const leaf = el('linearGradient', { id: 'leafG', x1: 0, y1: 0, x2: 1, y2: 1 }, d);
  el('stop', { offset: 0, 'stop-color': '#3f8a3a' }, leaf); el('stop', { offset: 1, 'stop-color': '#16441c' }, leaf);
  const stem = el('linearGradient', { id: 'stemG', x1: 0, y1: 0, x2: 1, y2: 0 }, d);
  el('stop', { offset: 0, 'stop-color': '#2f6b2c' }, stem); el('stop', { offset: 1, 'stop-color': '#1b4a1d' }, stem);
  const paper = el('linearGradient', { id: 'paperB', x1: 0, y1: 0, x2: 0, y2: 1 }, d);
  el('stop', { offset: 0, 'stop-color': '#f6d9df' }, paper); el('stop', { offset: 1, 'stop-color': '#d9a2b0' }, paper);
  const paperF = el('linearGradient', { id: 'paperF', x1: 0, y1: 0, x2: 1, y2: 1 }, d);
  el('stop', { offset: 0, 'stop-color': '#fbe7eb' }, paperF); el('stop', { offset: .5, 'stop-color': '#efc3cd' }, paperF); el('stop', { offset: 1, 'stop-color': '#c98a9b' }, paperF);
  const rib = el('linearGradient', { id: 'ribbon', x1: 0, y1: 0, x2: 1, y2: 1 }, d);
  el('stop', { offset: 0, 'stop-color': '#fff1c9' }, rib); el('stop', { offset: .5, 'stop-color': '#e9b85c' }, rib); el('stop', { offset: 1, 'stop-color': '#b78330' }, rib);
  const f = el('filter', { id: 'headShadow', x: '-30%', y: '-30%', width: '160%', height: '160%' }, d);
  el('feDropShadow', { dx: 0, dy: 3, stdDeviation: 3, 'flood-color': '#000', 'flood-opacity': .45 }, f);
}

// one petal: base at (0,0), growing "up" to length l, width w
function petalPath(l, w) {
  const h = w / 2;
  return `M0,0 C${h * 1.1},${-l * .15} ${h * 1.25},${-l * .7} ${h * .55},${-l * .96}
          Q0,${-l * 1.06} ${-h * .55},${-l * .96} C${-h * 1.25},${-l * .7} ${-h * 1.1},${-l * .15} 0,0Z`;
}

function makeRose(parent, x, y, s, rot, variant, delay) {
  const head = el('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(1,.84)`, filter: 'url(#headShadow)' }, parent);

  // green sepals peeking out behind the bloom
  for (let i = 0; i < 5; i++) {
    const g = el('g', { transform: `rotate(${i * 72 + rnd(-10, 10)})` }, head);
    const pg = el('g', { transform: 'scale(0.001)' }, g);
    el('path', { d: `M0,0 Q${s * .14},${-s * .6} 0,${-s * 1.18} Q${-s * .14},${-s * .6} 0,0Z`, fill: '#2d6a2a' }, pg);
    blooming.push({ g: pg, delay: delay - .3 });
  }

  // rings of petals, outermost first so inner ones sit on top
  const rings = [[7, 1.0, 1.0], [6, .86, .92], [6, .70, .84], [5, .54, .76], [4, .40, .70], [3, .27, .62]];
  rings.forEach(([n, L, W], ri) => {
    const off = rnd(0, 360), inner = ri >= 3;
    for (let j = 0; j < n; j++) {
      const a = off + j * 360 / n + rnd(-8, 8);
      const l = s * L * rnd(.93, 1.05), w = s * W * rnd(.9, 1.05);
      const g = el('g', { transform: `rotate(${a})` }, head);
      const pg = el('g', { transform: 'scale(0.001)' }, g);
      el('path', { d: petalPath(l, w), fill: `url(#${inner ? 'pIn' : 'pOut'}${variant})`, stroke: 'rgba(60,0,12,.55)', 'stroke-width': .6 }, pg);
      // the rolled-back petal edge catching the light
      el('path', { d: `M${-w * .26},${-l * .93} Q0,${-l * 1.03} ${w * .26},${-l * .93}`, fill: 'none',
        stroke: inner ? 'rgba(255,120,140,.35)' : 'rgba(255,150,165,.5)', 'stroke-width': inner ? .8 : 1.2, 'stroke-linecap': 'round' }, pg);
      // inner rings open first, outer petals unfold last — like a real bloom
      blooming.push({ g: pg, delay: delay + (rings.length - 1 - ri) * .22 + rnd(0, .1) });
    }
  });

  // tight spiral at the heart of the rose
  const c = el('g', { transform: 'scale(0.001)' }, head);
  el('circle', { r: s * .16, fill: 'url(#core)' }, c);
  let d = '';
  for (let step = 0; step <= 25; step++) {
    const t = step / 25;
    const r = s * (.015 + t * .1), a = t * Math.PI * 4.2;
    d += (step === 0 ? 'M' : 'L') + (r * Math.cos(a)).toFixed(2) + ',' + (r * Math.sin(a)).toFixed(2);
  }
  el('path', { d, fill: 'none', stroke: 'rgba(25,0,5,.75)', 'stroke-width': 1.1, 'stroke-linecap': 'round' }, c);
  blooming.push({ g: c, delay });
}

function makeLeaf(parent, x, y, ang, len, delay) {
  const g = el('g', { transform: `translate(${x},${y}) rotate(${ang})` }, parent);
  const pg = el('g', { transform: 'scale(0.001)' }, g);
  el('path', { d: `M0,0 C${len * .3},${-len * .38} ${len * .75},${-len * .3} ${len},0 C${len * .75},${len * .3} ${len * .3},${len * .38} 0,0Z`,
    fill: 'url(#leafG)', stroke: '#123a15', 'stroke-width': .6 }, pg);
  el('path', { d: `M0,0 Q${len * .5},${-len * .04} ${len * .95},0`, fill: 'none', stroke: 'rgba(160,220,140,.45)', 'stroke-width': .8 }, pg);
  for (let i = 1; i < 5; i++) { // veins
    const px = len * i / 5.5;
    el('path', { d: `M${px},0 L${px + len * .12},${-len * .14} M${px},0 L${px + len * .12},${len * .14}`, stroke: 'rgba(160,220,140,.25)', 'stroke-width': .5 }, pg);
  }
  blooming.push({ g: pg, delay });
}

function buildBouquet() {
  const svg = $('bouquetSvg');
  svg.innerHTML = ''; svg.classList.remove('grow', 'sway'); blooming = [];
  defs(svg);
  const tie = [200, 415];

  // back wrapping paper (behind the flowers)
  const back = el('g', { class: 'fill' }, svg);
  el('path', { d: 'M200,440 L30,175 Q110,120 200,148 Q290,120 370,175 Z', fill: 'url(#paperB)' }, back);
  el('path', { d: 'M200,440 L118,150 M200,440 L282,150', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 1.2, fill: 'none' }, back);

  // where each rose head sits: [x, y, size]
  const heads = [[200, 150, 40], [140, 178, 38], [260, 178, 38], [92, 232, 36], [308, 232, 36],
                 [170, 228, 41], [232, 226, 41], [130, 282, 37], [270, 282, 37]];

  // stems grow up from the bottom
  const stems = el('g', {}, svg);
  heads.forEach(([x, y]) => {
    const bx = 200 + (x - 200) * .25, tx = 200 + (x - 200) * .1;
    el('path', { d: `M${bx},548 L${tx},${tie[1]} Q${x * .55 + 90},${(y + tie[1]) / 2 + 10} ${x},${y + 10}`,
      class: 'stem', pathLength: 1, fill: 'none', stroke: 'url(#stemG)', 'stroke-width': 4, 'stroke-linecap': 'round' }, stems);
  });

  // leaves
  const leaves = el('g', {}, svg);
  [[118, 300, 205, 50], [282, 300, -25, 50], [80, 262, 222, 44], [320, 262, -42, 44],
   [152, 330, 160, 40], [248, 330, 20, 40], [60, 210, 200, 38], [340, 210, -20, 38]]
    .forEach(([x, y, a, l], i) => makeLeaf(leaves, x, y, a, l, 1.1 + i * .08));

  // baby's breath — tiny white flowers between the roses
  const breath = el('g', { class: 'fill' }, svg);
  for (let i = 0; i < 46; i++) {
    const a = rnd(Math.PI * 1.05, Math.PI * 1.95), r = rnd(118, 168);
    const x = 200 + Math.cos(a) * r, y = 268 + Math.sin(a) * r * .95;
    el('path', { d: `M${x},${y} L${200 + (x - 200) * .3},380`, stroke: 'rgba(150,190,140,.35)', 'stroke-width': .6 }, breath);
    for (let k = 0; k < 4; k++) el('circle', { cx: x + rnd(-5, 5), cy: y + rnd(-5, 5), r: rnd(1.2, 2.4), fill: '#fffaf6', opacity: rnd(.75, 1) }, breath);
  }

  // roses, drawn back to front
  const roses = el('g', {}, svg);
  heads.map((h, i) => ({ h, i })).sort((a, b) => a.h[1] - b.h[1])
    .forEach(({ h: [x, y, s], i }) => makeRose(roses, x, y, s, rnd(0, 360), i % 3, 1.9 + i * .14));

  // front wrapping paper (in front of the stems)
  const front = el('g', { class: 'fill' }, svg);
  el('path', { d: 'M200,525 L92,312 Q150,338 200,330 Q250,338 308,312 Z', fill: 'url(#paperF)' }, front);
  el('path', { d: 'M200,525 L150,334 M200,525 L250,334', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 1.2, fill: 'none' }, front);
  el('path', { d: 'M92,312 Q150,338 200,330 Q250,338 308,312', stroke: 'rgba(255,255,255,.6)', 'stroke-width': 1.5, fill: 'none' }, front);

  // satin ribbon bow
  const bow = el('g', { class: 'fill', transform: `translate(${tie[0]},${tie[1]})` }, svg);
  el('path', { d: 'M0,0 C-30,-28 -58,-8 -44,10 C-34,22 -12,10 0,0Z', fill: 'url(#ribbon)' }, bow);
  el('path', { d: 'M0,0 C30,-28 58,-8 44,10 C34,22 12,10 0,0Z', fill: 'url(#ribbon)' }, bow);
  el('path', { d: 'M-3,4 Q-14,40 -26,70 L-15,66 L-9,74 Q0,40 3,6Z', fill: 'url(#ribbon)' }, bow);
  el('path', { d: 'M3,4 Q16,38 30,66 L19,63 L14,72 Q4,40 -1,6Z', fill: 'url(#ribbon)' }, bow);
  el('ellipse', { cx: 0, cy: 2, rx: 8, ry: 7, fill: '#d9a347' }, bow);

  requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add('grow')));
  animateBloom();
}

function animateBloom() {
  const t0 = performance.now();
  const easeOutBack = k => { const c = 1.5; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
  (function frame(now) {
    const t = (now - t0) / 1000; let done = true;
    for (const p of blooming) {
      let k = (t - p.delay) / 1.3;
      if (k < 1) done = false;
      k = Math.max(0, Math.min(1, k));
      p.g.setAttribute('transform', `scale(${Math.max(.001, easeOutBack(k)).toFixed(4)})`);
    }
    if (!done) requestAnimationFrame(frame); else bloomDone();
  })(t0);
}

function bloomDone() {
  $('bouquetSvg').classList.add('sway');
  const L = $('letter');
  L.replaceChildren();
  const heading = document.createElement('h2'); heading.textContent = CONFIG.text.bouquet.letterTitle;
  L.appendChild(heading);
  CONFIG.text.bouquet.letter.forEach(line => {
    const paragraph = document.createElement('p'); paragraph.textContent = line; L.appendChild(paragraph);
  });
  const signature = document.createElement('p'); signature.className = 'sig'; signature.textContent = `— ${CONFIG.text.bouquet.signature}`; L.appendChild(signature);
  const replay = document.createElement('button'); replay.className = 'btn ghost'; replay.textContent = CONFIG.text.bouquet.replayButton;
  replay.addEventListener('click', L_replay); L.appendChild(replay);
  setTimeout(() => L.classList.add('show'), 300);
  petalsFalling = true;
}
function enterBouquet() {
  $('letter').classList.remove('show');
  buildBouquet();
}
function L_replay() { $('letter').classList.remove('show'); buildBouquet(); }
onEnter.bouquet = enterBouquet;
onEnter.fireworks = () => { if (window.FireworksScene) window.FireworksScene.start(CONFIG.name); };

/* ---------- confetti + falling petals (shared canvas) ---------- */
const fx = $('fx'), fctx = fx.getContext('2d');
let parts = [], petalsFalling = false;
function sizeFx() { fx.width = innerWidth; fx.height = innerHeight; }
sizeFx(); addEventListener('resize', sizeFx);
function burst(x, y, n) {
  const cols = ['#ff6b8a', '#f3c77b', '#ffffff', '#d81e45', '#ffb3c6', '#9be7ff'];
  n = Math.min(n, Math.max(0, 700 - parts.length));
  const beatScale = 1 + (Number(window.bass) || 0) * .24;
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.28), v = rnd(4, 11) * beatScale;
    parts.push({ type: 'c', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: rnd(0, 6.28), vr: rnd(-.3, .3),
      w: rnd(5, 9), h: rnd(8, 14), col: cols[i % cols.length], life: 1 });
  }
}
(function fxLoop() {
  fctx.clearRect(0, 0, fx.width, fx.height);
  const beatScale = 1 + (Number(window.bass) || 0) * .24;
  if (petalsFalling && Math.random() < .06 && parts.filter(p => p.type === 'p').length < 26)
    parts.push({ type: 'p', x: rnd(0, fx.width), y: -20, vx: rnd(-.4, .4), vy: rnd(.6, 1.4), r: rnd(0, 6.28), vr: rnd(-.03, .03), s: rnd(6, 11), sw: rnd(0, 6.28), life: 1 });
  parts = parts.filter(p => p.life > 0 && p.y < fx.height + 40);
  for (const p of parts) {
    fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.r);
    if (p.type === 'c') {
      p.vy += .25; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= .006;
      fctx.globalAlpha = Math.min(1, Math.max(0, p.life) * (0.9 + (Number(window.audioLevel) || 0) * .1));
      fctx.fillStyle = p.col; fctx.fillRect(-p.w * beatScale / 2, -p.h * beatScale / 2, p.w * beatScale, p.h * beatScale * Math.abs(Math.cos(p.r * 2)));
    } else {
      p.sw += .03; p.x += p.vx + Math.sin(p.sw) * .6; p.y += p.vy; p.r += p.vr;
      const g = fctx.createLinearGradient(0, -p.s, 0, p.s); g.addColorStop(0, '#e0304a'); g.addColorStop(1, '#6a0018');
      fctx.fillStyle = g; fctx.globalAlpha = .85;
      fctx.beginPath(); fctx.ellipse(0, 0, p.s * .65, p.s, 0, 0, 6.29); fctx.fill();
    }
    fctx.restore();
  }
  requestAnimationFrame(fxLoop);
})();

/* Countdown is the default landing scene. ?preview=1 bypasses it; ?scene=… remains available for testing. */
if (window.AudioEngine && COUNTDOWN_TRACKS.length) {
  window.AudioEngine.preload(COUNTDOWN_TRACKS.slice(0, 1));
}
if (window.AudioEngine && SHOW_TRACKS.length) {
  window.AudioEngine.preload(SHOW_TRACKS.slice(0, 1));
}
startCountdownOrPreview();

/* Constellation: each memory star she opens links to the last one */
const cSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
cSvg.setAttribute('viewBox', '0 0 100 100');
cSvg.setAttribute('preserveAspectRatio', 'none');
cSvg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';
$('stars').appendChild(cSvg);
let lastSeen = null;
document.querySelectorAll('#mstars .mstar').forEach(star => star.addEventListener('click', () => {
  const pt = [parseFloat(star.style.left), parseFloat(star.style.top)];
  if (lastSeen && (lastSeen[0] !== pt[0] || lastSeen[1] !== pt[1])) {
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    l.setAttribute('x1', lastSeen[0]); l.setAttribute('y1', lastSeen[1]);
    l.setAttribute('x2', pt[0]); l.setAttribute('y2', pt[1]);
    l.setAttribute('stroke', 'rgba(243,199,123,.6)');
    l.setAttribute('stroke-width', '1.5');
    l.setAttribute('vector-effect', 'non-scaling-stroke');
    l.setAttribute('pathLength', '1');
    l.style.strokeDasharray = '1';
    l.style.strokeDashoffset = '1';
    l.style.transition = 'stroke-dashoffset 1.2s ease';
    cSvg.appendChild(l);
    requestAnimationFrame(() => requestAnimationFrame(() => { l.style.strokeDashoffset = '0'; }));
  }
  lastSeen = pt;
}));

function shootingStar() {
  const st = $('stars');
  if (st && st.classList.contains('active')) {
    const s = document.createElement('div');
    s.className = 'shoot';
    s.style.top = (Math.random() * 40) + '%';
    s.style.left = (30 + Math.random() * 60) + '%';
    st.appendChild(s);
    setTimeout(() => s.remove(), 1300);
  }
  setTimeout(shootingStar, 4000 + Math.random() * 4000);
}
shootingStar();
