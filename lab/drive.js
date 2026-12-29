// 운전을 스스로 배우는 자동차들. 화면과 상관없는 계산만 있습니다(신경망 + 세대마다 잘 달린 차를 골라 조금씩 바꾸기).
export const HALF = .78, GX = 260, GY = 170, BX = 13, BY = 8.5;
const RAYS = [-1.35, -.8, -.36, 0, .36, .8, 1.35], IN = RAYS.length + 1, HID = 9, SEE = 5.5;
const LEN = (IN + 1) * HID + (HID + 1) * 2;
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());

// 손으로 그린 선을 닫힌 길로 다듬습니다. 길이 되지 않으면 null
export const makeTrack = raw => {
  let p = raw.map(q => [Math.max(-BX + 1.2, Math.min(BX - 1.2, q[0])), Math.max(-BY + 1.2, Math.min(BY - 1.2, q[1]))]);
  const even = (p, n) => { const c = [...p, p[0]], d = [0]; for (let i = 1; i < c.length; i++) d.push(d[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const L = d.at(-1), o = []; let j = 1; for (let i = 0; i < n; i++) { const s = i / n * L; while (d[j] < s) j++; const f = (s - d[j - 1]) / (d[j] - d[j - 1] || 1); o.push([c[j - 1][0] + (c[j][0] - c[j - 1][0]) * f, c[j - 1][1] + (c[j][1] - c[j - 1][1]) * f]); } return [o, L]; };
  if (p.length < 8) return null;
  let L; [p, L] = even(p, 200); if (L < 14) return null;
  for (let k = 0; k < 14; k++) p = p.map((q, i) => { const a = p[(i + 199) % 200], b = p[(i + 1) % 200]; return [(a[0] + q[0] * 2 + b[0]) / 4, (a[1] + q[1] * 2 + b[1]) / 4]; });
  [p, L] = even(p, Math.round(L / .22)); if (L < 12) return null;
  const n = p.length, dir = p.map((q, i) => { const b = p[(i + 1) % n], a = p[(i + n - 1) % n]; return Math.atan2(b[1] - a[1], b[0] - a[0]); });
  const sd = new Float32Array(GX * GY); // 칸마다 길 가장자리까지의 거리(길 안이 양수)
  for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const x = (i / (GX - 1) * 2 - 1) * BX, y = (j / (GY - 1) * 2 - 1) * BY; let m = 1e9; for (let k = 0; k < n; k++) { const dx = p[k][0] - x, dy = p[k][1] - y, d = dx * dx + dy * dy; if (d < m) m = d; } sd[j * GX + i] = HALF - Math.sqrt(m); }
  const room = (x, y) => { const u = (x / BX + 1) / 2 * (GX - 1), v = (y / BY + 1) / 2 * (GY - 1); if (u < 0 || v < 0 || u >= GX - 1 || v >= GY - 1) return -1; const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * GX + i; return (sd[k] * (1 - a) + sd[k + 1] * a) * (1 - b) + (sd[k + GX] * (1 - a) + sd[k + GX + 1] * a) * b; };
  return { p, dir, n, L, room };
};
export const OVAL = Array.from({ length: 160 }, (_, i) => { const a = -i / 160 * 6.2832; return [Math.cos(a) * 9.6 + Math.cos(3 * a) * .9, Math.sin(a) * 5 + Math.sin(2 * a + .6) * 1.5 + Math.cos(4 * a) * .55]; });

export const makeSwarm = (track, N = 64) => {
  const S = { track, cars: [], gen: 0, best: 0, lap: 0, crashed: [], t: 0 };
  let pool = [];
  const seed = () => Float32Array.from({ length: LEN }, () => gauss() * 1.1);
  const spawn = w => ({ w, x: S.track.p[0][0], y: S.track.p[0][1], a: S.track.dir[0], v: 1, at: 0, run: 0, far: 0, idle: 0, on: true, eye: new Float32Array(IN), lap: 0, t: 0 });
  S.lead = null;
  const start = () => { S.gen++; S.t = 0; S.cars = pool.map(spawn); S.lead = S.cars[0]; };
  S.reset = tr => { if (tr) S.track = tr; S.gen = 0; S.best = 0; S.lap = 0; pool = Array.from({ length: N }, seed); start(); };
  S.keep = tr => { S.track = tr; S.best = 0; S.lap = 0; S.gen--; start(); };
  S.scatter = () => S.cars.forEach((c, i) => { const k = c.at = Math.floor(i / N * S.track.n); [c.x, c.y] = S.track.p[k]; c.a = S.track.dir[k]; c.v = 3; });
  const score = c => c.far + (c.lap ? 400 + 4000 / c.lap : 0) ;
  const breed = () => {
    const r = [...S.cars].sort((a, b) => score(b) - score(a)), top = r.slice(0, 7), next = r.slice(0, 3).map(c => c.w);
    while (next.length < N - 3) { const a = top[Math.random() ** 1.6 * 7 | 0].w, b = top[Math.random() * 7 | 0].w, k = Math.random() < .5 ? .1 : .32, mix = Math.random() < .35; next.push(a.map((v, i) => (mix && Math.random() < .5 ? b[i] : v) + (Math.random() < .35 ? gauss() * k : 0))); }
    while (next.length < N) next.push(seed()); pool = next; start();
  };
  S.step = dt => {
    S.t += dt; S.crashed.length = 0; let live = 0; const { p, n, L, room } = S.track;
    for (const c of S.cars) {
      if (!c.on) continue; live++; c.t += dt;
      for (let i = 0; i < RAYS.length; i++) { const a = c.a + RAYS[i], dx = Math.cos(a), dy = Math.sin(a); let s = 0; for (let k = 0; k < 14 && s < SEE; k++) { const r = room(c.x + dx * s, c.y + dy * s); if (r < .03) break; s += r + .02; } c.eye[i] = Math.min(1, s / SEE); }
      c.eye[IN - 1] = c.v / 9; let k = 0; const h = [];
      for (let j = 0; j < HID; j++) { let s = c.w[k++]; for (let i = 0; i < IN; i++) s += c.w[k++] * (c.eye[i] * 2 - .7); h.push(Math.tanh(s)); }
      const o = [0, 1].map(() => { let s = c.w[k++]; for (let i = 0; i < HID; i++) s += c.w[k++] * h[i]; return Math.tanh(s); });
      c.turn = o[0]; c.v += (o[1] > 0 ? o[1] * 7 : o[1] * 11) * dt; c.v = Math.max(.6, Math.min(9, c.v)); c.a += o[0] * 3.4 / (1 + c.v * .09) * dt; c.x += Math.cos(c.a) * c.v * dt; c.y += Math.sin(c.a) * c.v * dt;
      let bi = 0, bd = 1e9; for (let q = -4; q < 14; q++) { const i = (c.at + q + n) % n, d = (p[i][0] - c.x) ** 2 + (p[i][1] - c.y) ** 2; if (d < bd) { bd = d; bi = q; } }
      c.at = (c.at + bi + n) % n; c.run += bi; if (c.run > c.far) { c.far = c.run; c.idle = 0; } else c.idle += dt;
      if (!c.lap && c.run >= n) { c.lap = c.t; if (!S.lap || c.t < S.lap) S.lap = c.t; }
      if (room(c.x, c.y) < .1) { c.on = false; S.crashed.push(c); } else if (c.idle > 1 || c.run * L / n < (c.t - 1.2) * 1.9) c.on = false; // 부딪히거나 너무 느리면 탈락
      if (c.run >= n * 2) c.on = false;
      S.best = Math.max(S.best, Math.min(1, c.far / n));
    }
    S.live = live; const run = S.cars.filter(c => c.on); if (run.length) { const l = run.reduce((a, b) => b.run > a.run ? b : a); if (!S.lead?.on || l.run > S.lead.run + 6) S.lead = l; }
    if (!live || S.t > Math.min(22, 9 + S.gen * 1.6)) breed();
  };
  S.reset(); return S;
};
export { RAYS, SEE };
