/* ===== Heart constellation ===== */
(function () {
  const scene = document.getElementById('stars');
  const holder = document.getElementById('mstars');
  if (!scene || !holder) return;
  const stars = Array.from(holder.querySelectorAll('.mstar'));
  const N = stars.length;
  if (!N) return;

  const NS = 'http://www.w3.org/2000/svg';
  const heartPt = t => ({
    x: 16 * Math.pow(Math.sin(t), 3),
    y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
  });

  let d = '';
  for (let i = 0; i <= 240; i++) {
    const p = heartPt((i / 240) * Math.PI * 2);
    d += (i ? 'L' : 'M') + p.x.toFixed(3) + ' ' + p.y.toFixed(3);
  }
  d += 'Z';

  const angles = stars.map((_, i) => ((i + 0.5) / N) * Math.PI * 2);

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '-19 -15 38 35');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.classList.add('heart-svg');
  svg.innerHTML = `
    <defs>
      <linearGradient id="hgFill" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#ff2d6f"/>
        <stop offset=".55" stop-color="#ff6f91"/>
        <stop offset="1" stop-color="#f3c77b"/>
      </linearGradient>
      <filter id="hgGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.1" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <clipPath id="hgClip"><rect id="hgLevel" x="-20" y="17.5" width="40" height="40"/></clipPath>
      <path id="hgShape" d="${d}"/>
      <clipPath id="hgShapeClip"><use href="#hgShape"/></clipPath>
    </defs>
    <g id="hgBeat">
      <use href="#hgShape" class="hg-ghost"/>
      <g id="hgArcs"></g>
      <use href="#hgShape" class="hg-fill" clip-path="url(#hgClip)"/>
      <path id="hgWave" class="hg-wave" d="" clip-path="url(#hgShapeClip)"/>
      <use href="#hgShape" class="hg-outline"/>
    </g>
    <g id="hgSparks"></g>`;
  scene.insertBefore(svg, holder);

  const arcs = angles.map((a, i) => {
    const a2 = i === N - 1 ? angles[0] + Math.PI * 2 : angles[i + 1];
    let ad = '';
    for (let k = 0; k <= 40; k++) {
      const p = heartPt(a + (a2 - a) * (k / 40));
      ad += (k ? 'L' : 'M') + p.x.toFixed(3) + ' ' + p.y.toFixed(3);
    }
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', ad);
    path.setAttribute('class', 'hg-arc');
    path.setAttribute('pathLength', '1');
    svg.querySelector('#hgArcs').appendChild(path);
    return { path, drawn: false };
  });

  function placeStars() {
    const m = svg.getScreenCTM();
    if (!m) return;
    const box = scene.getBoundingClientRect();
    stars.forEach((s, i) => {
      const p = heartPt(angles[i]);
      const pt = svg.createSVGPoint(); pt.x = p.x; pt.y = p.y;
      const sp = pt.matrixTransform(m);
      s.style.left = (sp.x - box.left) + 'px';
      s.style.top = (sp.y - box.top) + 'px';
    });
  }
  addEventListener('resize', placeStars);
  new MutationObserver(() => { if (scene.classList.contains('active')) requestAnimationFrame(placeStars); })
    .observe(scene, { attributes: true, attributeFilter: ['class'] });
  requestAnimationFrame(placeStars);

  const opened = new Set();
  let finished = false;
  stars.forEach((s, i) => s.addEventListener('click', () => {
    opened.add(i);
    arcs.forEach((arc, j) => {
      const next = (j + 1) % N;
      if (!arc.drawn && opened.has(j) && opened.has(next)) {
        arc.drawn = true;
        requestAnimationFrame(() => arc.path.classList.add('on'));
      }
    });
    if (!finished && opened.size === N) {
      finished = true;
      const modal = document.getElementById('modal');
      const run = () => setTimeout(finale, 500);
      if (modal && modal.classList.contains('open')) {
        const obs = new MutationObserver(() => {
          if (!modal.classList.contains('open')) { obs.disconnect(); run(); }
        });
        obs.observe(modal, { attributes: true, attributeFilter: ['class'] });
      } else run();
    }
  }));

  function finale() {
    arcs.forEach(a => a.path.classList.add('on'));
    setTimeout(() => svg.classList.add('closed'), 900);
    const level = svg.querySelector('#hgLevel');
    const wave = svg.querySelector('#hgWave');
    const top = -13, bottom = 17.5, dur = 3200;
    let t0 = null;
    function fill(ts) {
      if (t0 === null) t0 = ts;
      const k = Math.min(1, (ts - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      const y = bottom - (bottom - top) * e;
      level.setAttribute('y', y);
      let w = '';
      for (let x = -20; x <= 20; x += 1) {
        const wy = y + Math.sin(x / 2.2 + ts / 260) * 0.7 * (1 - e);
        w += (x === -20 ? 'M' : 'L') + x + ' ' + wy.toFixed(2);
      }
      wave.setAttribute('d', w);
      wave.style.opacity = k < 1 ? 1 : 0;
      if (k < 1) requestAnimationFrame(fill);
      else { svg.classList.add('full'); burst(); showLine(); }
    }
    setTimeout(() => requestAnimationFrame(fill), 1100);
  }

  function burst() {
    const g = svg.querySelector('#hgSparks');
    for (let i = 0; i < 46; i++) {
      const c = document.createElementNS(NS, 'circle');
      const p = heartPt(Math.random() * Math.PI * 2);
      c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
      c.setAttribute('r', (Math.random() * 0.45 + 0.2).toFixed(2));
      c.setAttribute('class', 'hg-spark');
      const ang = Math.atan2(p.y + 2, p.x);
      c.style.setProperty('--dx', (Math.cos(ang) * (4 + Math.random() * 6)).toFixed(2) + 'px');
      c.style.setProperty('--dy', (Math.sin(ang) * (4 + Math.random() * 6)).toFixed(2) + 'px');
      c.style.animationDelay = (Math.random() * 0.4).toFixed(2) + 's';
      c.setAttribute('fill', Math.random() < 0.5 ? '#f3c77b' : '#ffd1dc');
      g.appendChild(c);
      setTimeout(() => c.remove(), 2600);
    }
  }

  function showLine() {
    const text = (typeof CONFIG !== 'undefined' && CONFIG.text.stars.finale) || 'Every memory leads back to you.';
    const p = document.createElement('p');
    p.className = 'heart-line';
    p.textContent = text;
    scene.appendChild(p);
    requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('show')));
  }
})();
