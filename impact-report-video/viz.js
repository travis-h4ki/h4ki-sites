/* 2026 Impact Report, video edition. Interactive graphics, revision 3 (Dec 1 2026).
   p5.js (instance mode) draws the globe, the mission team, the sponsored kids and the wells.
   Plain DOM widgets run the timeline, flip cards, project filter and plan versus actual.
   Motion stays calm: eased transitions, no bounces, and reduced motion turns animation off.
   Reads globals from app.js: MS, SERVE, TEAMS, BUILD, I, RM, icon, watch. */
(() => {
  const d2r = Math.PI / 180, TAU = Math.PI * 2;
  const FONT = '-apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = k => 1 - Math.pow(1 - k, 3);
  /* lerp factor that behaves the same at 20 or 120 frames a second */
  const lf = (p, k) => 1 - Math.pow(1 - k, Math.min(20, (p.deltaTime || 16.7) / 16.7));
  const st = p => Math.min(20, (p.deltaTime || 16.7) / 16.7);
  const root = document.documentElement;

  /* theme tokens, re-read when light or dark changes */
  const T = {};
  const readTheme = () => {
    const cs = getComputedStyle(root);
    for (const k of ['navy', 'orange', 'orange-ink', 'soft', 'ink', 'muted', 'bg', 'd-orange', 'd-coral', 'd-mint', 'd-blue', 'i-orange', 'i-coral', 'i-mint', 'i-blue']) T[k] = cs.getPropertyValue('--' + k).trim();
    T.dots = [T['d-orange'], T['d-coral'], T['d-mint'], T['d-blue']]; T.inks = [T['i-orange'], T['i-coral'], T['i-mint'], T['i-blue']];
  };
  /* a chapter's own dot color (--acc) and its deeper text shade, read from the element */
  const accOf = el => { const cs = getComputedStyle(el); return { acc: cs.getPropertyValue('--acc').trim() || T['d-orange'], ink: cs.getPropertyValue('--acc-ink').trim() || T['i-orange'] }; };
  readTheme();
  const repaint = new Set();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readTheme(); repaint.forEach(f => f()); });
  const rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const rgba = (h, a) => { const [r, g, b] = rgb(h); return `rgba(${r},${g},${b},${a})`; };
  const local = (cv, e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  const CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';

  /* ---------- Reveal blocks (16px rise) and count numbers up ---------- */
  if (!RM) root.classList.add('rv-on');
  function countUp(el) {
    const raw = el.textContent, m = raw.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
    if (!m || RM) return;
    const [, pre, num, suf] = m, dec = (num.split('.')[1] || '').length, comma = num.includes(','), target = parseFloat(num.replace(/,/g, ''));
    const fmt = v => pre + (comma ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec)) + suf;
    const t0 = performance.now(), dur = 1300;
    const step = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = k < 1 ? fmt(target * ease(k)) : raw; if (k < 1) requestAnimationFrame(step); };
    el.textContent = fmt(0); requestAnimationFrame(step);
  }
  const rv = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    rv.unobserve(e.target); e.target.classList.add('seen');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
  }), { threshold: .08, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.ch > .blk, .thanks .media').forEach(b => rv.observe(b));

  /* ---------- Strips (films, clinic photos, schools): swipe on touch, arrows for a mouse ---------- */
  document.querySelectorAll('.films, .gal, .flip').forEach(el => {
    const wrap = document.createElement('div'); wrap.className = 'railwrap';
    wrap.style.setProperty('--ay', el.classList.contains('films') ? '32%' : '50%');
    el.parentNode.insertBefore(wrap, el); wrap.append(el);
    const mk = (d, lab) => {
      const b = document.createElement('button'); b.className = 'rarr ' + (d < 0 ? 'l' : 'r'); b.setAttribute('aria-label', lab); b.innerHTML = d < 0 ? CHEV_L : CHEV_R;
      b.addEventListener('click', () => el.scrollBy({ left: d * el.clientWidth * .85, behavior: RM ? 'auto' : 'smooth' })); wrap.append(b); return b;
    };
    const L = mk(-1, 'Scroll back'), R = mk(1, 'Scroll forward');
    const upd = () => { L.hidden = el.scrollLeft < 8; R.hidden = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8; };
    el.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); addEventListener('load', upd); upd();
  });

  /* ---------- Mount each graphic shortly before it scrolls into view ---------- */
  const MOUNT = { timeline, globe, teams, kids, wells, flip, build, money };
  const mo = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; mo.unobserve(e.target);
    const f = MOUNT[e.target.dataset.viz];
    if (f) { try { f(e.target); } catch (err) { console.error('viz', e.target.dataset.viz, err); } }
  }), { rootMargin: '400px 0px' });
  document.querySelectorAll('[data-viz]').forEach(el => mo.observe(el));

  /* p5 instance that pauses while off screen */
  function run(el, def) {
    if (!window.p5) { el.classList.add('nop5'); return null; }
    const inst = new p5(def, el.querySelector('.cv'));
    new IntersectionObserver(([e]) => { e.isIntersecting ? inst.loop() : inst.noLoop(); }).observe(el);
    return inst;
  }
  function canvas(p, w, h, label) {
    p.pixelDensity(Math.min(2, window.devicePixelRatio || 1));
    const c = p.createCanvas(w, h);
    c.elt.setAttribute('role', 'img'); c.elt.setAttribute('aria-label', label);
    return c.elt;
  }
  function modeCtl(el, cb) {
    const bs = [...el.querySelectorAll('[data-mode]')];
    bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-checked', x === b)); el.classList.add('used'); cb(b.dataset.mode); }));
  }
  function wrap(ctx, text, max) {
    const out = []; let ln = '';
    for (const w of text.split(' ')) { const t = ln ? ln + ' ' + w : w; if (ln && ctx.measureText(t).width > max) { out.push(ln); ln = w; } else ln = t; }
    out.push(ln); return out;
  }
  function pill(ctx, x, y, w, h) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, h / 2); else ctx.rect(x, y, w, h); }

  /* ---------- Milestones: a month by month rail ---------- */
  function timeline(el) {
    const track = el.querySelector('.tl-track'), rail = el.querySelector('.tl-rail'), nodes = [...rail.children], card = el.querySelector('.tl-card');
    let cur = -1;
    const mid = n => n.offsetLeft + n.offsetWidth / 2;
    const line = () => {
      const a = mid(nodes[0]), z = mid(nodes[nodes.length - 1]);
      rail.style.setProperty('--lx', a + 'px'); rail.style.setProperty('--rx', (rail.scrollWidth - z) + 'px');
      rail.style.setProperty('--fx', (mid(nodes[Math.max(cur, 0)]) - a) + 'px'); rail.style.setProperty('--fw', (z - a) + 'px');
    };
    function show(i, user) {
      i = (i + MS.length) % MS.length; if (i === cur) return; cur = i; const m = MS[i];
      nodes.forEach((n, k) => { n.setAttribute('aria-selected', k === i); n.tabIndex = k === i ? 0 : -1; n.classList.toggle('past', k < i); });
      line();
      if (user) { const n = nodes[i]; track.scrollTo({ left: mid(n) - track.clientWidth / 2, behavior: RM ? 'auto' : 'smooth' }); }
      card.classList.remove('in'); void card.offsetWidth;
      card.innerHTML = `${m.img ? `<img src="${I}${m.img}.jpg" alt="">` : `<div class="tl-ph"><span>${m.m}</span></div>`}
        <div class="tl-tx"><p class="tl-d">${m.d}${m.key ? '<span class="tag">Milestone</span>' : ''}</p><ul>${m.t.map(x => `<li>${x}</li>`).join('')}</ul>${m.film ? watch(m.film) : ''}</div>
        <div class="tl-nav"><button class="icon" data-step="-1" aria-label="Previous">${CHEV_L}</button><button class="icon" data-step="1" aria-label="Next">${CHEV_R}</button></div>`;
      card.style.setProperty('--c', getComputedStyle(nodes[i]).getPropertyValue('--c').trim());
      card.classList.add('in');
    }
    rail.addEventListener('click', e => { const b = e.target.closest('.tl-node'); if (b) show(+b.dataset.i, true); });
    card.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) show(cur + +b.dataset.step, true); });
    rail.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); show(cur + d, true); nodes[cur].focus(); });
    addEventListener('resize', line);
    show(0);
  }

  /* ---------- Where We Serve: a dotted globe you can spin ---------- */
  let landP = null;
  function loadLand() {
    return landP || (landP = (async () => {
      if (!window.topojson) return [];
      const topo = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json').then(r => r.json());
      const geo = topojson.feature(topo, topo.objects.land), fs = geo.features || [geo];
      const w = 720, h = 360, c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000';
      const X = lo => (lo + 180) / 360 * w, Y = la => (90 - la) / 180 * h;
      for (const f of fs) {
        const gm = f.geometry; if (!gm) continue;
        const polys = gm.type === 'Polygon' ? [gm.coordinates] : gm.type === 'MultiPolygon' ? gm.coordinates : [];
        for (const poly of polys) {
          g.beginPath();
          for (const ring of poly) { let px = null; ring.forEach(([lo, la], k) => { (k && Math.abs(lo - px) < 180) ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)); px = lo; }); g.closePath(); }
          g.fill('evenodd');
        }
      }
      const d = g.getImageData(0, 0, w, h).data, pts = [], step = 2;
      for (let la = -56; la <= 78; la += step) {
        const dl = step / Math.max(.3, Math.cos(la * d2r));
        for (let lo = -180 + ((la * .37) % dl + dl) % dl; lo < 180; lo += dl) {
          const x = Math.min(w - 1, Math.floor(X(lo))), y = Math.floor(Y(la));
          if (d[(y * w + x) * 4 + 3] > 100) pts.push([Math.sin(la * d2r), Math.cos(la * d2r), Math.sin(lo * d2r), Math.cos(lo * d2r)]);
        }
      }
      return pts;
    })().catch(() => []));
  }

  function globe(el) {
    const holder = el.querySelector('.cv'), chipEls = [...el.querySelectorAll('[data-c]')], place = el.querySelector('.place');
    const home = SERVE.findIndex(s => s.home);
    const col = i => i === home ? T.navy : T.dots[i % 4];
    let sel = -1, lon0 = 18, tilt = 16, tLon = 18, tTilt = 16, auto = !RM, land = [], drag = null, hover = -1, scr = [], W = 0, H = 0, R = 0, cx = 0, cy = 0, inst = null;
    const vec = (la, lo) => [Math.cos(la * d2r) * Math.cos(lo * d2r), Math.cos(la * d2r) * Math.sin(lo * d2r), Math.sin(la * d2r)];
    const arcs = SERVE.map((c, i) => {
      if (i === home) return null;
      const a = vec(SERVE[home].lat, SERVE[home].lon), b = vec(c.lat, c.lon);
      const om = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)), so = Math.sin(om) || 1e-6, pts = [];
      for (let k = 0; k <= 56; k++) {
        const t = k / 56, s1 = Math.sin((1 - t) * om) / so, s2 = Math.sin(t * om) / so;
        const v = [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
        pts.push([Math.asin(clamp(v[2], -1, 1)) / d2r, Math.atan2(v[1], v[0]) / d2r, 1 + (.05 + .2 * om / Math.PI) * Math.sin(Math.PI * t)]);
      }
      return pts;
    });

    function select(i, fly) {
      sel = i; const c = SERVE[i];
      chipEls.forEach((b, k) => b.setAttribute('aria-selected', k === i));
      if (fly) { auto = false; tLon = c.lon; tTilt = clamp(c.lat * .6, -25, 38); el.classList.add('used'); }
      place.classList.remove('in'); void place.offsetWidth;
      place.innerHTML = `<img src="${I}${c.img}.jpg" alt="${c.name}"><div><h3>${c.name}</h3><p>${c.line}</p>${c.film ? watch(c.film) : ''}</div>`;
      place.classList.add('in');
    }
    chipEls.forEach(b => b.addEventListener('click', () => select(+b.dataset.c, true)));
    select(0, false);
    loadLand().then(p => { land = p; });

    const P = (la, lo, e = 1) => {
      const f = la * d2r, l = (lo - lon0) * d2r, f0 = tilt * d2r, cf = Math.cos(f), sf = Math.sin(f), cl = Math.cos(l);
      const x = cf * Math.sin(l), y = Math.cos(f0) * sf - Math.sin(f0) * cf * cl, z = Math.sin(f0) * sf + Math.cos(f0) * cf * cl;
      return [cx + R * e * x, cy - R * e * y, z, R * e * Math.hypot(x, y)];
    };
    function hit(x, y, touch) {
      let best = -1, bd = touch ? 28 : 18;
      scr.forEach((s, i) => { if (!s || s.z <= 0) return; const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    function bind(cv) {
      cv.style.touchAction = 'pan-y';
      cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, lon: lon0, tilt, moved: 0 }; auto = false; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
      cv.addEventListener('pointermove', e => {
        const [x, y] = local(cv, e);
        if (drag) {
          const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
          if (drag.moved > 4) el.classList.add('used');
          lon0 = tLon = drag.lon - dx / R * 57.3;
          if (e.pointerType === 'mouse') tilt = tTilt = clamp(drag.tilt + dy / R * 57.3, -40, 60);
        } else hover = hit(x, y, false);
        cv.style.cursor = drag && drag.moved > 4 ? 'grabbing' : hover >= 0 ? 'pointer' : 'grab';
      });
      cv.addEventListener('pointerup', e => { if (drag && drag.moved < 6) { const [x, y] = local(cv, e); const h = hit(x, y, e.pointerType !== 'mouse'); if (h >= 0) select(h, true); } drag = null; });
      cv.addEventListener('pointercancel', () => { drag = null; });
      cv.addEventListener('pointerleave', () => { hover = -1; });
    }
    function label(ctx, x, y, text) {
      ctx.font = `700 13px ${FONT}`; const w = ctx.measureText(text).width + 18, h = 26;
      let lx = x + 12, ly = y - h - 8; if (lx + w > W - 4) lx = x - 12 - w; if (ly < 4) ly = y + 12;
      ctx.fillStyle = rgba(T.bg, .94); ctx.shadowColor = 'rgba(10,20,50,.18)'; ctx.shadowBlur = 10; pill(ctx, lx, ly, w, h); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = T.ink; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(text, lx + 9, ly + h / 2 + .5);
    }

    inst = run(el, p => {
      const size = () => { W = holder.clientWidth; H = Math.round(Math.min(W, 440)); R = H * .44; cx = W / 2; cy = H / 2; };
      p.setup = () => { size(); bind(canvas(p, W, H, 'Globe showing the eight countries Hope 4 Kids International serves and the Phoenix home office')); p.frameRate(45); };
      p.windowResized = () => { if (holder.clientWidth !== W) { size(); p.resizeCanvas(W, H); } };
      p.draw = () => {
        const ctx = p.drawingContext, now = p.millis();
        if (auto && !drag) tLon -= .045 * st(p);
        if (!drag) { const dl = ((tLon - lon0) % 360 + 540) % 360 - 180; const g7 = RM ? 1 : lf(p, .07); lon0 += dl * g7; tilt += (tTilt - tilt) * g7; }
        p.clear();
        /* sphere */
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = T.bg; ctx.fill();
        const g = ctx.createRadialGradient(cx - R * .35, cy - R * .45, R * .05, cx, cy, R);
        g.addColorStop(0, rgba(T.navy, 0)); g.addColorStop(1, rgba(T.navy, .13)); ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = rgba(T.navy, .18); ctx.lineWidth = 1; ctx.stroke();
        /* land, drawn in four depth bands */
        const c0 = Math.cos(lon0 * d2r), s0 = Math.sin(lon0 * d2r), cT = Math.cos(tilt * d2r), sT = Math.sin(tilt * d2r);
        const bands = [new Path2D(), new Path2D(), new Path2D(), new Path2D()], r0 = Math.max(.9, R * .0088);
        for (const q of land) {
          const sl = q[2] * c0 - q[3] * s0, cl = q[3] * c0 + q[2] * s0, z = sT * q[0] + cT * q[1] * cl;
          if (z <= 0) continue;
          const x = cx + R * q[1] * sl, y = cy - R * (cT * q[0] - sT * q[1] * cl), b = z > .75 ? 3 : z > .5 ? 2 : z > .25 ? 1 : 0, r = r0 * (.75 + b * .1);
          bands[b].moveTo(x + r, y); bands[b].arc(x, y, r, 0, TAU);
        }
        bands.forEach((b, i) => { ctx.fillStyle = rgba(T.navy, .22 + i * .2); ctx.fill(b); });
        /* routes from the Phoenix office */
        arcs.forEach((a, i) => {
          if (!a) return; const on = i === sel;
          ctx.beginPath(); let pen = false;
          for (const [la, lo, e] of a) { const [x, y, z, rr] = P(la, lo, e); if (z > 0 || rr > R) { pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } else pen = false; }
          ctx.strokeStyle = on ? col(i) : rgba(col(i), .5); ctx.lineWidth = on ? 2.6 : 1.3; ctx.stroke();
          if (!RM) {
            const t = (now / 5600 + i * .23) % 1, [la, lo, e] = a[Math.floor(t * (a.length - 1))], [x, y, z, rr] = P(la, lo, e);
            if (z > 0 || rr > R) { ctx.beginPath(); ctx.arc(x, y, on ? 3.2 : 2.4, 0, TAU); ctx.fillStyle = rgba(col(i), Math.sin(Math.PI * t)); ctx.fill(); }
          }
        });
        /* markers */
        scr = SERVE.map(c => { const [x, y, z] = P(c.lat, c.lon); return { x, y, z }; });
        const order = SERVE.map((_, i) => i).filter(i => i !== sel).concat(sel >= 0 ? [sel] : []);
        for (const i of order) {
          const s = scr[i]; if (s.z <= 0) continue;
          const on = i === sel, hv = i === hover, isHome = SERVE[i].home;
          if (on && !RM) { const k = (now % 2400) / 2400; ctx.beginPath(); ctx.arc(s.x, s.y, 7 + 15 * k, 0, TAU); ctx.strokeStyle = rgba(col(i), .6 * (1 - k)); ctx.lineWidth = 2; ctx.stroke(); }
          ctx.beginPath(); ctx.arc(s.x, s.y, (on ? 7 : 5.5) + (hv ? 1.5 : 0), 0, TAU);
          ctx.fillStyle = col(i); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = T.bg; ctx.stroke();
          if (isHome) { ctx.beginPath(); ctx.arc(s.x, s.y, 2, 0, TAU); ctx.fillStyle = T.bg; ctx.fill(); }
        }
        if (sel >= 0 && scr[sel].z > 0) label(ctx, scr[sel].x, scr[sel].y, SERVE[sel].name);
        if (hover >= 0 && hover !== sel && scr[hover].z > 0) label(ctx, scr[hover].x, scr[hover].y, SERVE[hover].name);
      };
    });
  }

  /* ---------- Mission Teams: 133 dots that regroup ---------- */
  function teams(el) {
    const holder = el.querySelector('.cv'), N = TEAMS.reduce((s, t) => s + t[1], 0), NEW = Math.round(N * .55);
    let mode = 'country', W = 0, H = 0, s = 8, L = {}, dots = [], hov = -1, la = 0;
    modeCtl(el, m => { mode = m; hov = -1; la = 0; dots.forEach(d => d.k = .05 + Math.random() * .07); });
    function layout() {
      W = holder.clientWidth; s = W < 520 ? 7 : 8.6;
      const narrow = W < 520;
      const mk = sets => {
        const items = sets.map(([l, n, sub]) => ({ l, n, sub, r: s * Math.sqrt(n) + s * .7 }));
        const gap = narrow ? 12 : 24, lab = 68, rows = []; let row = [], rw = 0;
        for (const it of items) {
          it.w = Math.max(it.r * 2, Math.min(narrow ? 92 : 120, it.l.length * 7.6));
          if (row.length && rw + gap + it.w > W) { rows.push(row); row = []; rw = 0; }
          rw += (row.length ? gap : 0) + it.w; row.push(it);
        }
        rows.push(row);
        let y = 6; const pos = [];
        for (const r of rows) {
          const rh = Math.max(...r.map(i => i.r * 2)), tw = r.reduce((a, i) => a + i.w, 0) + gap * (r.length - 1);
          let x = (W - tw) / 2;
          for (const it of r) { it.cx = x + it.w / 2; it.cy = y + rh - it.r; it.ly = y + rh + 10; x += it.w + gap; }
          y += rh + lab;
        }
        items.forEach((it, gi) => { for (let k = 0; k < it.n; k++) { const rr = s * Math.sqrt(k + .5), a = k * 2.39996; pos.push([it.cx + rr * Math.cos(a), it.cy + rr * Math.sin(a), gi]); } });
        return { items, pos, h: y - 8 };
      };
      L.country = mk(TEAMS.map(([l, n]) => [l, n, String(n)]));
      L.new = mk([['New this year', NEW, '55%'], ['Returning', N - NEW, '45%']]);
      H = Math.ceil(Math.max(L.country.h, L.new.h));
    }
    function hit(x, y) { const it = L[mode].items; for (let i = 0; i < it.length; i++) if (Math.hypot(x - it[i].cx, y - it[i].cy) < it[i].r + 6) return i; return -1; }
    run(el, p => {
      p.setup = () => {
        layout();
        const cv = canvas(p, W, H, `Unit chart of ${N} mission team members by country`); p.frameRate(50);
        dots = L.country.pos.map(t => RM ? { x: t[0], y: t[1], k: 1 } : { x: W / 2 + (Math.random() - .5) * 40, y: H / 2 + (Math.random() - .5) * 40, k: .04 + Math.random() * .06 });
        cv.addEventListener('pointermove', e => { const [x, y] = local(cv, e); hov = hit(x, y); cv.style.cursor = hov >= 0 && mode === 'country' ? 'pointer' : 'default'; });
        cv.addEventListener('pointerdown', e => { const [x, y] = local(cv, e); hov = hit(x, y); });
        cv.addEventListener('pointerleave', () => { hov = -1; });
      };
      p.windowResized = () => { if (holder.clientWidth !== W) { layout(); p.resizeCanvas(W, H); } };
      p.draw = () => {
        if (!el.classList.contains('seen')) return;
        const ctx = p.drawingContext, lay = L[mode], rd = s * .56, paths = lay.items.map(() => new Path2D()), A = accOf(el);
        p.clear(); la = Math.min(1, la + .035 * st(p));
        dots.forEach((d, i) => {
          const t = lay.pos[i], q = lf(p, d.k); d.x += (t[0] - d.x) * q; d.y += (t[1] - d.y) * q;
          const path = paths[t[2]]; path.moveTo(d.x + rd, d.y); path.arc(d.x, d.y, rd, 0, TAU);
        });
        paths.forEach((path, g) => {
          if (mode === 'new') ctx.fillStyle = g === 0 ? A.acc : T.navy;
          else ctx.fillStyle = rgba(T.dots[g % 4], hov >= 0 && g !== hov ? .28 : 1);
          ctx.fill(path);
        });
        ctx.globalAlpha = RM ? 1 : ease(la); ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        lay.items.forEach((it, gi) => {
          ctx.font = `700 13px ${FONT}`; ctx.fillStyle = T.ink;
          const lines = wrap(ctx, it.l, it.w + 8); lines.forEach((ln, k) => ctx.fillText(ln, it.cx, it.ly + k * 16));
          ctx.font = `800 15px ${FONT}`; ctx.fillStyle = mode === 'new' ? (gi === 0 ? A.ink : T.muted) : T.inks[gi % 4];
          ctx.fillText(it.sub, it.cx, it.ly + lines.length * 16 + 1);
        });
        ctx.globalAlpha = 1;
      };
    });
  }

  /* ---------- Child Sponsorship: 2,756 dots, one per child ---------- */
  function kids(el) {
    const holder = el.querySelector('.cv'), N = 2756, NEW = 217;
    let W = 0, H = 0, s = 7, cols = 1, mode = 'all', k = 0, mx = -1e3, my = -1e3, lens = 0, intro = RM ? 1 : 0, dirty = true;
    modeCtl(el, m => { mode = m; dirty = true; });
    repaint.add(() => dirty = true);
    const size = () => { W = holder.clientWidth; s = W < 400 ? 5.4 : W < 520 ? 6.3 : 8.2; cols = Math.floor((W - 4) / s); H = Math.ceil(N / cols) * s + 4; };
    run(el, p => {
      p.setup = () => {
        size(); const cv = canvas(p, W, H, '2,756 dots, one for each child in the sponsorship program, with the 217 added in 2026 in orange'); p.frameRate(50);
        const at = e => { [mx, my] = local(cv, e); dirty = true; };
        cv.addEventListener('pointermove', at); cv.addEventListener('pointerdown', at);
        const off = () => { mx = my = -1e3; dirty = true; };
        cv.addEventListener('pointerleave', off); cv.addEventListener('pointercancel', off);
        cv.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(off, 500); });
      };
      p.windowResized = () => { if (holder.clientWidth !== W) { size(); p.resizeCanvas(W, H); dirty = true; } };
      p.draw = () => {
        if (!el.classList.contains('seen')) return;
        const tk = mode === 'new' ? 1 : 0; if (Math.abs(k - tk) > .003) { k += (tk - k) * lf(p, .1); dirty = true; } else k = tk;
        const tl = mx > -1e3 ? 1 : 0; if (Math.abs(lens - tl) > .01) { lens += (tl - lens) * lf(p, .15); dirty = true; } else lens = tl;
        if (intro < 1) { intro = Math.min(1, intro + .018 * st(p)); dirty = true; }
        if (!dirty) return; dirty = false;
        const ctx = p.drawingContext, old = new Path2D(), nw = new Path2D(), r0 = s * .34, LR = W < 520 ? 48 : 66;
        const x0 = (W - cols * s) / 2 + s / 2, y0 = 2 + s / 2, shown = Math.floor(ease(intro) * N);
        p.clear();
        for (let i = 0; i < shown; i++) {
          const isNew = i >= N - NEW; let x = x0 + (i % cols) * s, y = y0 + Math.floor(i / cols) * s, r = r0 * (isNew ? 1 + .3 * k : 1);
          if (lens > .01) { const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy); if (d < LR) { const f = Math.pow(1 - d / LR, 2) * lens; r *= 1 + 1.2 * f; if (d > .01) { x += dx / d * f * s; y += dy / d * f * s; } } }
          const path = isNew ? nw : old; path.moveTo(x + r, y); path.arc(x, y, r, 0, TAU);
        }
        ctx.fillStyle = rgba(T.navy, .82 - .66 * k); ctx.fill(old);
        ctx.fillStyle = accOf(el).acc; ctx.fill(nw);
      };
    });
  }

  /* ---------- Water: 1,429 wells in a sunflower that ripples ---------- */
  function wells(el) {
    const holder = el.querySelector('.cv'), N = 1429, NEW = 120, GA = Math.PI * (3 - Math.sqrt(5));
    let W = 0, H = 0, R = 0, c = 1, cx = 0, cy = 0, mode = 'all', k = 0, ripples = [], mx = -1e3, my = -1e3, intro = RM ? 1 : 0, kicked = false, lastR = 0;
    modeCtl(el, m => { mode = m; });
    const size = () => { W = holder.clientWidth; H = Math.round(Math.min(W, 430)); R = H / 2 - 6; c = R / Math.sqrt(N + .5); cx = W / 2; cy = H / 2; };
    run(el, p => {
      p.setup = () => {
        size(); const cv = canvas(p, W, H, '1,429 dots, one for each well since 2006, with the 120 drilled in 2026 in orange on the outer edge'); p.frameRate(50);
        cv.addEventListener('pointerdown', e => { const [x, y] = local(cv, e); if (!RM) ripples.push({ x, y, t: p.millis(), a: 6 }); el.classList.add('used'); });
        cv.addEventListener('pointermove', e => {
          [mx, my] = local(cv, e);
          const now = p.millis();
          if (!RM && e.pointerType === 'mouse' && now - lastR > 420) { lastR = now; ripples.push({ x: mx, y: my, t: now, a: 2.5 }); el.classList.add('used'); }
        });
        cv.addEventListener('pointerleave', () => { mx = my = -1e3; });
      };
      p.windowResized = () => { if (holder.clientWidth !== W) { size(); p.resizeCanvas(W, H); } };
      p.draw = () => {
        if (!el.classList.contains('seen')) return;
        const now = p.millis(), ctx = p.drawingContext;
        if (!kicked && !RM && intro >= 1) { kicked = true; ripples.push({ x: cx, y: cy, t: now, a: 6 }); }
        k += ((mode === 'new' ? 1 : 0) - k) * lf(p, .1);
        if (intro < 1) intro = Math.min(1, intro + .014 * st(p));
        ripples = ripples.filter(q => now - q.t < 3400).slice(-8);
        const old = new Path2D(), nw = new Path2D(), r0 = c * .56, shown = Math.floor(ease(intro) * N);
        p.clear();
        for (let i = 0; i < shown; i++) {
          const rr = c * Math.sqrt(i + .5), a = i * GA, isNew = i >= N - NEW;
          let x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a), r = r0 * (isNew ? 1 + .25 * k : 1);
          for (const q of ripples) {
            const age = now - q.t, dx = x - q.x, dy = y - q.y, d = Math.hypot(dx, dy) || 1, w = Math.exp(-Math.pow(d - age * .15, 2) / 260) * Math.exp(-age / 1500) * q.a;
            x += dx / d * w; y += dy / d * w; r *= 1 + w * .06;
          }
          if (mx > -1e3) { const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy); if (d < 44 && d > .01) { const f = Math.pow(1 - d / 44, 2); x += dx / d * f * 5; y += dy / d * f * 5; } }
          const path = isNew ? nw : old; path.moveTo(x + r, y); path.arc(x, y, r, 0, TAU);
        }
        ctx.fillStyle = rgba(accOf(el).acc, .85 - .68 * k); ctx.fill(old);
        ctx.fillStyle = T['d-orange']; ctx.fill(nw);
      };
    });
  }

  /* ---------- Education: flip cards ---------- */
  function flip(el) {
    el.addEventListener('click', e => {
      const b = e.target.closest('.fc'); if (!b) return;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on); b.classList.toggle('on', on);
      b.setAttribute('aria-label', b.querySelector('.f b').textContent + (on ? ', show photo' : ', show details'));
    });
  }

  /* ---------- Projects: filter by country ---------- */
  function build(el) {
    const fil = el.querySelector('.fil'), ul = el.querySelector('.bt'), names = ['All', ...new Set(BUILD.map(b => b[0]))];
    fil.innerHTML = names.map((c, i) => `<button role="radio" aria-checked="${i === 0}" data-f="${c}">${c}<small>${c === 'All' ? BUILD.length : BUILD.filter(b => b[0] === c).length}</small></button>`).join('');
    ul.innerHTML = BUILD.map(([c, ic, t, s]) => `<li data-c="${c}">${icon(ic)}<span><b>${t}</b><small>${[s, c].filter(Boolean).join(' · ')}</small></span></li>`).join('');
    fil.addEventListener('click', e => {
      const b = e.target.closest('[data-f]'); if (!b) return;
      [...fil.children].forEach(x => x.setAttribute('aria-checked', x === b));
      ul.querySelectorAll('li').forEach(li => { li.hidden = b.dataset.f !== 'All' && li.dataset.c !== b.dataset.f; });
    });
  }

  /* ---------- Stewardship: plan versus actual ---------- */
  function money(el) { el.classList.add('actual'); modeCtl(el, m => el.classList.toggle('actual', m === 'actual')); }
})();
