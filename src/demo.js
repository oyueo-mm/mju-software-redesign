// 전공이 하는 일을 보여 주는 작은 프로그램 세 개. 모두 점으로 그립니다.
// applied: 요청을 서버에 나눠 주고, 몰리면 서버를 늘립니다. data: 같은 점을 세 가지로 정리합니다. ai: 신경망이 실제로 학습합니다.
const DEMO = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const TAU = Math.PI * 2, rnd = (a = 1, b = 0) => b + Math.random() * (a - b), gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(TAU * Math.random());
  const ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };

  const applied = mini => {
    const cells = mini ? 7 : 14, base = mini ? 7 : 11, cap = mini ? 3 : 7;
    let sv = Array.from({ length: mini ? 3 : 3 }, (_, i) => ({ y: (i + 1) / 4, a: 1, jobs: [] })), q = [], wait = 0, burst = 0;
    const load = s => s.jobs.length + q.filter(r => r.s === s).length;
    return {
      step(dt) {
        wait += dt * (base + (burst > 0 ? 60 : 0)); burst = Math.max(0, burst - dt);
        while (wait > 1) { wait--; q.push({ t: 0, y: rnd(.94, .06), s: null, v: rnd(1.3, .85) }); }
        const total = q.length + sv.reduce((n, s) => n + s.jobs.length, 0), want = mini ? 3 : Math.min(cap, Math.max(3, Math.ceil(total / 8)));
        if (sv.length < want) sv.push({ y: 1.1, a: 0, jobs: [] });
        else if (sv.length > want && !load(sv.at(-1))) sv.pop();
        sv.forEach((s, i) => { s.y += ((i + 1) / (sv.length + 1) - s.y) * Math.min(1, dt * 5); s.a = Math.min(1, s.a + dt * 3); s.jobs = s.jobs.map(j => j - dt).filter(j => j > 0); });
        q = q.filter(r => { r.t += dt * r.v * (r.s ? 1.5 : 1.15); if (r.t < 1) return true; if (!r.s) { r.s = [...sv].sort((a, b) => load(a) - load(b))[0]; r.t = 0; return true; } r.s.jobs.push(rnd(1.9, .8)); return false; });
      },
      draw(c, w, h, ink, hot) {
        const r = mini ? h * .055 : Math.max(3.2, Math.min(w, h) * .0095), bx = w * (mini ? .34 : .3), x1 = w * (mini ? .6 : .56), gap = (w * (mini ? .94 : .95) - x1) / (cells - 1);
        const py = y => h * (.06 + y * .88);
        c.strokeStyle = ink; c.lineWidth = 1; c.globalAlpha = .25;
        sv.forEach(s => { c.beginPath(); c.moveTo(bx, h / 2); c.bezierCurveTo((bx + x1) / 2, h / 2, (bx + x1) / 2, py(s.y), x1 - r * 3, py(s.y)); c.stroke(); });
        sv.forEach(s => { for (let i = 0; i < cells; i++) { const on = i < s.jobs.length; c.globalAlpha = on ? 1 : .28 * s.a; c.fillStyle = on ? hot : ink; dot(c, x1 + i * gap, py(s.y), on ? r * 1.75 : r * .8); } });
        c.fillStyle = ink; c.globalAlpha = 1;
        q.forEach(p => {
          const e = ease(Math.min(1, p.t)); let x, y;
          if (!p.s) { x = bx * e; y = h * p.y + (h / 2 - h * p.y) * e * e; } else { const u = 1 - e, m = (bx + x1) / 2, a = py(p.s.y); x = u ** 3 * bx + 3 * u * u * e * m + 3 * u * e * e * m + e ** 3 * (x1 - r * 3); y = u ** 3 * h / 2 + 3 * u * u * e * h / 2 + 3 * u * e * e * a + e ** 3 * a; }
          dot(c, x, y, r * 1.1);
        });
        dot(c, bx, h / 2, r * (mini ? 2.4 : 3.4));
      },
      poke() { burst = 1.1; },
      note: () => `서버 ${sv.length}대가 요청 ${q.length + sv.reduce((n, s) => n + s.jobs.length, 0)}개를 나눠 처리합니다`, hint: '눌러서 접속을 몰리게 해 보세요',
    };
  };

  const data = mini => {
    const n = mini ? 90 : 280, trend = x => .74 - .5 * x + .1 * Math.sin(x * 7), bins = mini ? 24 : 20;
    const ps = Array.from({ length: n }, () => { const x = rnd(), v = Math.min(.97, Math.max(.03, trend(x) + gauss() * .1)); return { x, v, g: Math.floor(rnd(6)), hot: v < trend(x) - .035, d: rnd(.5), px: rnd(), py: rnd() }; });
    let view = 0, t = 0, line = 0;
    const lay = (w, h) => {
      const pad = mini ? h * .14 : Math.min(w, h) * .06, W = w - pad * 2, H = h - pad * 2;
      if (view === 0) return ps.map(p => [pad + p.x * W, pad + p.v * H]);
      if (view === 1) { const cnt = Array(bins).fill(0), most = Math.max(...ps.reduce((a, p) => (a[Math.min(bins - 1, (1 - p.v) * bins | 0)]++, a), Array(bins).fill(0))), s = Math.min(H / most, W / bins); return [...ps].map((p, i) => [p, i]).sort((a, b) => a[0].hot - b[0].hot).reduce((o, [p, i]) => { const b = Math.min(bins - 1, (1 - p.v) * bins | 0); o[i] = [pad + (b + .5) * W / bins, h - pad - (cnt[b]++ + .5) * s]; return o; }, []); }
      const cols = mini ? 6 : w > h * 1.1 ? 3 : 2, rows = 6 / cols, cnt = Array(6).fill(0), s = Math.min(W / cols, H / rows) * (mini ? .11 : .062);
      return ps.map(p => { const k = cnt[p.g]++, a = k * 2.4, r = s * Math.sqrt(k + .3); return [pad + (p.g % cols + .5) * W / cols + Math.cos(a) * r, pad + (Math.floor(p.g / cols) + .5) * H / rows + Math.sin(a) * r]; });
    };
    return {
      step(dt, w, h) {
        t += dt; if (t > (mini ? 3.4 : 5)) { t = 0; view = (view + 1) % 3; }
        const to = lay(w, h); ps.forEach((p, i) => { const k = t > p.d ? 1 - Math.exp(-dt * 6) : 0; p.px += (to[i][0] / w - p.px) * k; p.py += (to[i][1] / h - p.py) * k; });
        line += ((view === 0 && t > .9 ? 1 : 0) - line) * Math.min(1, dt * 5);
      },
      draw(c, w, h, ink, hot) {
        const r = mini ? h * .05 : Math.max(3, Math.min(w, h) * .0095), pad = mini ? h * .14 : Math.min(w, h) * .06;
        ps.forEach(p => { c.fillStyle = p.hot ? hot : ink; c.globalAlpha = p.hot ? 1 : .85; dot(c, p.px * w, p.py * h, r); });
        if (line > .02) { c.globalAlpha = line; c.strokeStyle = ink; c.lineWidth = mini ? 1.5 : 2.5; c.beginPath(); for (let i = 0; i <= 60 * line; i++) { const x = i / 60; c.lineTo(pad + x * (w - pad * 2), pad + trend(x) * (h - pad * 2)); } c.stroke(); }
      },
      poke() { view = (view + 1) % 3; t = 0; },
      note: () => [`흩어진 점 ${n}개에서 추세를 찾습니다`, '같은 점을 값의 크기대로 쌓았습니다', '같은 점을 여섯 모둠으로 나눴습니다'][view], hint: '누르면 정리 방법이 바뀝니다',
    };
  };

  const ai = mini => {
    const S = [2, 12, 12, 1]; let W, M, V, B, epoch, acc, set = -1, pts, age, asp = 1, field = [], flip = 0, wait = 0;
    const SETS = [ // 풀 문제: 소용돌이, 고리, 물결
      i => { const k = i % 2, u = Math.sqrt(rnd(1, .03)), a = u * 7.6 + k * Math.PI; return [Math.cos(a) * u * .92 + gauss() * .025, Math.sin(a) * u * .92 + gauss() * .025, k]; },
      i => { const k = i % 2, a = rnd(TAU), r = k ? rnd(.42) : rnd(.95, .62); return [Math.cos(a) * r, Math.sin(a) * r, k]; },
      () => { const x = rnd(1, -1), y = rnd(1, -1), m = Math.sin(x * (mini ? 7 : 4)) * .5; return [x, Math.abs(y - m) < .08 ? y + .2 : y, +((Math.abs(y - m) < .08 ? y + .2 : y) > m)]; },
    ];
    const reset = () => {
      set = mini ? 2 : (set + 1) % 3; epoch = 0; acc = 0; age = 0; B = 0;
      W = S.slice(1).map((n, l) => Float64Array.from({ length: n * (S[l] + 1) }, () => gauss() * (l ? .5 : 1.4))); M = W.map(w => new Float64Array(w.length)); V = W.map(w => new Float64Array(w.length));
      pts = Array.from({ length: mini ? 90 : 150 }, (_, i) => SETS[set](i));
    };
    const run = (x, y) => { let a = [x, y]; const all = [a]; for (let l = 0; l < 3; l++) { const n = S[l], o = new Array(S[l + 1]), w = W[l]; for (let j = 0; j < o.length; j++) { let s = w[j * (n + 1) + n]; for (let i = 0; i < n; i++) s += w[j * (n + 1) + i] * a[i]; o[j] = l < 2 ? Math.tanh(s) : 1 / (1 + Math.exp(-s)); } all.push(a = o); } return all; };
    const learn = () => {
      const G = W.map(w => new Float64Array(w.length)); let ok = 0;
      for (const [x, y, k] of pts) { const a = run(x, y); ok += (a[3][0] > .5) === !!k; let d = [a[3][0] - k]; for (let l = 2; l >= 0; l--) { const n = S[l], w = W[l], b = new Array(n).fill(0); d.forEach((e, j) => { for (let i = 0; i < n; i++) { G[l][j * (n + 1) + i] += e * a[l][i]; b[i] += e * w[j * (n + 1) + i]; } G[l][j * (n + 1) + n] += e; }); d = b.map((e, i) => e * (1 - a[l][i] ** 2)); } }
      B++; W.forEach((w, l) => w.forEach((_, i) => { const g = G[l][i] / pts.length; M[l][i] = .9 * M[l][i] + .1 * g; V[l][i] = .99 * V[l][i] + .01 * g * g; w[i] -= .022 * (M[l][i] / (1 - .9 ** B)) / (Math.sqrt(V[l][i] / (1 - .99 ** B)) + 1e-7); }));
      epoch++; acc = ok / pts.length;
    };
    reset();
    const at = (x, y, w, h) => mini ? [x / w * 2 - 1, y / h * 2 - 1] : [(x - w / 2) / (Math.min(w, h) / 2), (y - h / 2) / (Math.min(w, h) / 2)];
    return {
      step(dt) { age += dt; wait += dt; if (wait > (mini ? .05 : .03)) { wait = 0; if (epoch < 500) learn(); } if (age > (mini ? 10 : 18)) reset(); },
      draw(c, w, h, ink, hot) {
        const g = mini ? h / 7 : Math.max(13, Math.min(w, h) / 34), nx = Math.ceil(w / g), ny = Math.ceil(h / g); flip ^= 1;
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const k = j * nx + i, x = (i + .5) * w / nx, y = (j + .5) * h / ny;
          if (field[k] === undefined || (i + j) % 2 === flip) { const p = run(...at(x, y, w, h))[3][0]; field[k] = field[k] === undefined ? p : field[k] + (p - field[k]) * .5; }
          const p = field[k]; c.fillStyle = p > .5 ? hot : ink; c.globalAlpha = p > .5 ? 1 : .3; dot(c, x, y, p > .5 ? g * (.16 + (p - .5) * .62) : g * (.07 + p * .12));
        }
        if (mini) return; const u = Math.min(w, h) / 2; c.lineWidth = 1.8; c.strokeStyle = c.fillStyle = ink; c.globalAlpha = 1;
        pts.forEach(([x, y, k]) => { c.beginPath(); c.arc(w / 2 + x * u, h / 2 + y * u, g * .3, 0, TAU); k ? c.fill() : c.stroke(); });
      },
      poke(x, y, w, h) { const [a, b] = at(x, y, w, h); for (let i = 0; i < 8; i++) pts.push([a + gauss() * .05, b + gauss() * .05, 1]); age = Math.min(age, 8); epoch = Math.min(epoch, 300); },
      note: () => `신경망이 ${epoch}번 학습했고, 점의 ${Math.round(acc * 100)}%를 맞힙니다`, hint: '눌러서 채운 점을 더해 보세요',
    };
  };

  const KIND = { applied, data, ai }; let all = [], raf = 0, prev = 0, tick = 0;
  const fit = d => { const w = d.el.clientWidth, h = d.el.clientHeight, s = Math.min(devicePixelRatio || 1, 2); if (!w || !h) return; Object.assign(d, { w, h, s }); d.cv.width = w * s; d.cv.height = h * s; const st = getComputedStyle(d.el); d.ink = st.color; d.hot = st.getPropertyValue('--hot').trim(); paint(d); };
  const paint = d => { if (!d.w) return; const c = d.cv.getContext('2d'); c.setTransform(d.s, 0, 0, d.s, 0, 0); c.clearRect(0, 0, d.w, d.h); d.run.draw(c, d.w, d.h, d.ink, d.hot); };
  const loop = t => {
    raf = 0; const on = all.filter(d => d.seen && d.w && d.el.isConnected && getComputedStyle(d.el).visibility !== 'hidden'); if (!on.length || document.hidden) { prev = 0; return; }
    const dt = Math.min(.05, prev ? (t - prev) / 1000 : .016); prev = t; tick += dt;
    on.forEach(d => { d.run.step(dt, d.w, d.h); paint(d); }); if (tick > .25) { tick = 0; on.forEach(say); }
    raf = requestAnimationFrame(loop);
  };
  const say = d => { if (d.note) d.note.textContent = d.run.note(); };
  const wake = () => { if (!raf && !calm.matches) { prev = 0; raf = requestAnimationFrame(loop); } };
  const eye = new IntersectionObserver(es => { es.forEach(e => { const d = all.find(x => x.el === e.target); if (d) d.seen = e.isIntersecting; }); wake(); });
  const size = new ResizeObserver(es => es.forEach(e => { const d = all.find(x => x.el === e.target); if (d) { fit(d); if (calm.matches) settle(d); } }));
  const settle = d => { for (let i = 0; i < 260; i++) d.run.step(i < 200 ? .016 : .001, d.w, d.h); paint(d); say(d); }; // 움직임을 줄인 기기: 미리 돌린 한 장면
  document.addEventListener('visibilitychange', wake);
  const scan = () => {
    eye.disconnect(); size.disconnect();
    all = [...document.querySelectorAll('[data-demo]')].map(el => {
      const mini = el.dataset.size === 'mini', run = KIND[el.dataset.demo](mini), cv = document.createElement('canvas'), d = { el, cv, run, note: el.parentElement.querySelector('.note'), seen: false };
      el.replaceChildren(cv); cv.setAttribute('aria-hidden', 'true');
      if (el.dataset.size === 'full') { const tip = el.parentElement.querySelector('.hint'); if (tip) tip.textContent = run.hint; el.onclick = e => { const r = el.getBoundingClientRect(); run.poke(e.clientX - r.left || d.w / 2, e.clientY - r.top || d.h / 2, d.w, d.h); if (calm.matches) settle(d); wake(); }; }
      return d;
    });
    all.forEach(d => { eye.observe(d.el); size.observe(d.el); });
  };
  return { scan, wake };
})();
