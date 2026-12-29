// 데이터사이언스: 실제 승하차 기록으로 보는 수도권 지하철의 하루
import * as T from 'three';
import { V, rnd, clamp, soft, bytes, BLUE, WHITE, Dots, Wires, base } from './core.js';
import { RIDE, STOPS, RAILS, AREA } from './city.js';

const SUN = new T.Color('#ffb04d');
const CITY = (() => { let c; return () => c ||= (() => {
  const b = new DataView(bytes(RIDE).buffer), S = STOPS.map((n, i) => { const o = i * 100, r = k => Array.from({ length: 24 }, (_, h) => b.getUint16(o + k + h * 2, true)); return { n: /역$/.test(n) ? n : n.split('/')[0] + '역', x: b.getInt16(o, true) / 1000, z: b.getInt16(o + 2, true) / 1000, on: r(4), off: r(52), next: {} }; });
  S.forEach(s => { s.sum = [...s.on, ...s.off].reduce((a, v) => a + v, 0); }); RAILS.forEach(([l, a, b]) => { (S[a].next[l] ||= []).push(b); (S[b].next[l] ||= []).push(a); });
  // k-평균으로 시간대별 이용 모양이 닮은 역끼리 셋으로 나눕니다
  const F = S.map(s => [...s.on, ...s.off].map(v => v / (s.sum || 1))), ok = S.map(s => s.sum > 3000), am = f => f.slice(31, 34).reduce((a, v) => a + v, 0) - f.slice(7, 10).reduce((a, v) => a + v, 0); const by = F.map((f, i) => i).filter(i => ok[i]).sort((a, b) => am(F[a]) - am(F[b])); let C = [.05, .5, .95].map(q => F[by[by.length * q | 0]].slice()), g = [];
  const dist = (a, b) => { let s = 0; for (let i = 0; i < 48; i++) s += (a[i] - b[i]) ** 2; return s; }; for (let r = 0; r < 40; r++) { g = F.map(f => { const q = C.map(c => dist(f, c)); return q.indexOf(Math.min(...q)); }); C = C.map((c, k) => { const m = F.filter((f, i) => g[i] === k && ok[i]); return m.length ? c.map((_, j) => m.reduce((a, f) => a + f[j], 0) / m.length) : c; }); }
  const rank = [0, 1, 2].sort((a, b) => am(C[a]) - am(C[b])); S.forEach((s, i) => { s.kind = rank.indexOf(g[i]); }); return S; })(); })();
const KINDS = [['아침에 떠나는 동네', BLUE], ['하루 종일 오가는 동네', SUN], ['아침에 모이는 동네', WHITE]];
const clock = h => { const H = Math.floor(h), m = Math.floor((h % 1) * 6) * 10; return `${H % 24 < 12 ? '오전' : '오후'} ${H % 12 || 12}:${String(m).padStart(2, '0')}`; };

export const subway = mini => {
  const d = base(mini ? 30 : 36), S = CITY(), n = S.length; d.bloom = mini ? [.4, .4, .3] : [.26, .45, .5]; d.dot = .8; const world = new T.Group(); d.scene.add(world);
  const map = new Wires(9000); AREA.forEach((rs, k) => rs.forEach(r => { for (let i = 0; i + 3 < r.length; i += 2) for (const j of [i, i + 2]) map.put(r[j] / 1000, 0, r[j + 1] / 1000, BLUE, [.2, .62, .1][k]); })); map.done();
  const rail = new Wires(RAILS.length * 2); RAILS.forEach(([, a, b]) => { for (const s of [S[a], S[b]]) rail.put(s.x, .004, s.z, BLUE, .5); }); rail.done();
  const g = new T.CylinderGeometry(1, 1, 1, 8, 1, true); g.translate(0, .5, 0); const cap = new T.CircleGeometry(1, 8); cap.rotateX(-Math.PI / 2); cap.translate(0, 1, 0);
  const mat = top => new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'varying float y; varying vec3 c; void main(){ y = position.y; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.); }', fragmentShader: `varying float y; varying vec3 c; void main(){ gl_FragColor = vec4(${top ? 'c * 1.25' : 'mix(vec3(.012,.016,.045), c * .82, .12 + .88 * pow(y, 1.6))'}, 1.);
#include <colorspace_fragment>
}` });
  const bars = new T.InstancedMesh(g, mat(false), n), tops = new T.InstancedMesh(cap, mat(true), n); const col = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3); bars.instanceColor = tops.instanceColor = col; bars.frustumCulled = tops.frustumCulled = false; tops.instanceMatrix = bars.instanceMatrix;
  const R = mini ? 380 : 1500, runs = Array.from({ length: R }, () => { const e = RAILS[Math.random() * RAILS.length | 0]; return { l: e[0], a: e[1], b: e[2], t: Math.random(), q: Math.random() }; }), pts = new Dots(R * 3 + 1400), dial = new Wires(400); world.add(map.o, rail.o, bars, tops, pts.o, dial.o); d.mats = [pts.o.material];
  const TALL = mini ? .5 : .46, now = new Float32Array(n), mix = new Float32Array(n), M = new T.Matrix4(), tint = new T.Color(), tmp = V(); let h = 7, jump = 0, sort = 0, by = 0, yaw = -.25, tilt = .62, hold = false, pick = null, drops = [], idle = 0, wait = 0, zoom = 1, low = 1, hot = []; const look = V(0, 0, 0), want = V(0, 0, 0);
  const val = (a, q) => { const i = Math.floor(q) % 24, k = q % 1; return a[i] * (1 - k) + a[(i + 1) % 24] * k; };
  d.step = (dt, shot) => {
    idle += dt; if (jump) { const e = ((jump - h) % 24 + 24) % 24; if (e < .05 || e > 23.9) { h = jump; jump = 0; wait = 5; } else h += Math.min(e, Math.max(dt * 1.2, e * soft(dt, 3))); } else if (wait > 0) wait -= dt; else if (by < .5) h += dt * (mini ? .8 : .42); if (h >= 24.8) h = 5; if (h < 5 && !jump) h = 5; const q = h % 24; by += clamp(sort - by, -dt / 1.2, dt / 1.2);
    const ease = by * by * (3 - 2 * by); low += ((pick ? .1 : 1) - low) * (shot ? 1 : soft(dt, 5)); let total = 0; S.forEach((s, i) => { const on = val(s.on, q), off = val(s.off, q), a = on + off; total += a; now[i] += ((a / 9000) * (1 - ease) + s.sum / 105000 * ease - now[i]) * (shot ? 1 : soft(dt, 6)); mix[i] = clamp(.5 + (off - on) / (a + 60) * 1.15, 0, 1);
      const w = (.011 + Math.min(.017, now[i] * .011)) * (mini ? 1.5 : 1) * (s === pick ? 1.25 : 1), H = s === pick ? .16 : Math.max(.004, now[i] * TALL * low); M.makeScale(w, H, w).setPosition(s.x, 0, s.z); bars.setMatrixAt(i, M); tint.copy(BLUE).lerp(WHITE, mix[i] ** 1.4).lerp(KINDS[s.kind][1], ease); const f = (.42 + Math.min(.58, now[i] * .75)) * (pick && s !== pick ? .45 : 1); col.setXYZ(i, tint.r * f, tint.g * f, tint.b * f); }); bars.instanceMatrix.needsUpdate = true; col.needsUpdate = true;
    // 열차 불빛: 그 시간 이용객이 많은 구간일수록 많이 달립니다
    for (const r of runs) { const a = S[r.a], b = S[r.b], len = Math.hypot(a.x - b.x, a.z - b.z) || .01; r.t += dt * .34 / len; if (r.t >= 1) { const o = (b.next[r.l] || []).filter(x => x !== r.a); const nx = o.length ? o[Math.random() * o.length | 0] : r.a; r.a = r.b; r.b = nx; r.t = 0; continue; } const busy = clamp((val(a.on, q) + val(a.off, q) + val(b.on, q) + val(b.off, q)) / 9000, .06, 1); if (r.q > busy + .08) continue; for (let k = 0; k < 3; k++) { const t = r.t - k * .022 / len; if (t < 0) break; pts.put(a.x + (b.x - a.x) * t, .008, a.z + (b.z - a.z) * t, [4.2, 3, 2][k], k ? BLUE : WHITE, [.85, .7, .35][k] * (1 - ease * .6)); } }
    if (!mini && ease < .5) for (let k = 0; k < dt * 260; k++) { const s = S[Math.random() * Math.random() * n | 0], i = S.indexOf(s); if (Math.random() * 1.2 < now[i]) { const out = Math.random() < mix[i]; drops.push({ s, i, out, x: rnd(.03, -.03), z: rnd(.03, -.03), t: 0 }); } }
    drops = drops.filter(p => { p.t += dt * .9; if (p.t > 1) return false; const H = p.s === pick ? .16 : now[p.i] * TALL * low, y = p.out ? H + p.t * .3 : H + (1 - p.t) * .3; pts.put(p.s.x + p.x, y, p.s.z + p.z, 3, p.out ? WHITE : BLUE, Math.sin(p.t * Math.PI) * .9); return true; }); pts.done();
    if (pick) for (let i = 0; i < 20; i++) { const H = (5 + i) % 24, a = i / 20 * 6.283 - 1.57, on = pick.on[H], off = pick.off[H], cur = Math.floor(q) === H; [[on, BLUE, -.06], [off, WHITE, .06]].forEach(([v, c, o]) => { const x = pick.x + Math.cos(a + o) * .2, z = pick.z + Math.sin(a + o) * .2; for (let e = -1; e < 2; e++) { dial.put(x + e * .003, 0, z, c, cur ? 1 : .5); dial.put(x + e * .003, v / Math.max(...pick.on, ...pick.off) * .34 + .004, z, c, cur ? 1 : .7); } }); } dial.done();
    if (!hold) yaw += dt * (mini ? .12 : .035); if (pick) want.set(pick.x, .12, pick.z); else want.set(0, 0, 0); look.lerp(want, shot ? 1 : soft(dt, 2.4)); zoom += ((pick ? .3 : 1) - zoom) * (shot ? 1 : soft(dt, 2.2));
    const D = (mini ? 2.6 : 4.9) * zoom * (d.far || 1); d.cam.position.set(look.x + Math.sin(yaw) * Math.cos(tilt) * D, look.y + Math.sin(tilt) * D, look.z + Math.cos(yaw) * Math.cos(tilt) * D); d.cam.lookAt(look);
    if (mini) return; const lab = []; if (by > .6) KINDS.forEach(([t], k) => { S.filter(s => s.kind === k).slice(0, 2).forEach((s, j) => lab.push({ v: V(s.x, now[S.indexOf(s)] * TALL + .05, s.z), text: j ? s.n : `${s.n}, ${t}`, a: (by - .6) * 2.5 })); });
    else if (pick) { const H = Math.floor(q); lab.push({ v: V(pick.x, 1 * .4, pick.z), text: `${pick.n} ${clock(H).replace(':00', '시')}대, 타는 사람 ${pick.on[H].toLocaleString('ko')}명, 내리는 사람 ${pick.off[H].toLocaleString('ko')}명`, a: 1 }); }
    else { if (!hot.length || Math.floor(h * 2) !== hot.k) { hot = S.map((s, i) => [i, val(s.on, q) + val(s.off, q)]).sort((a, b) => b[1] - a[1]).slice(0, 14).reduce((r, [i]) => (r.length < 6 && r.every(j => Math.hypot(S[i].x - S[j].x, S[i].z - S[j].z) > .32) ? [...r, i] : r), []); hot.k = Math.floor(h * 2); } hot.forEach(i => lab.push({ v: V(S[i].x, now[i] * TALL + .05, S[i].z), text: S[i].n, a: .95 })); }
    d.labels = lab; d.total = total;
  };
  d.view = (w, h) => { d.far = Math.max(1, 1.12 / (w / h)); };
  d.poke = (x, y) => { let b = null, m = .09; S.forEach((s, i) => { for (const k of [0, .5, 1]) { tmp.set(s.x, now[i] * TALL * k, s.z).project(d.cam); const q = Math.hypot((tmp.x - x) * d.cam.aspect, tmp.y - y) - Math.min(.02, now[i] * .02); if (q < m) { m = q; b = s; } } }); pick = b === pick ? null : b; if (pick) sort = 0; };
  d.down = () => { hold = true; }; d.up = () => { hold = false; }; d.drag = (dx, dy) => { yaw -= dx * 2; tilt = clamp(tilt + dy * 1.3, .16, 1.45); };
  const go = v => () => { sort = 0; pick = null; jump = v; wait = 0; }; d.buttons = [['아침 8시', go(8)], ['저녁 6시', go(18)], ['밤 11시', go(23)], ['닮은 동네끼리 나누기', () => { sort = sort ? 0 : 1; pick = null; }]];
  const near = v => (jump === v || (!jump && Math.abs(h - v) < .3)) && !sort; d.on = i => [near(8), near(18), near(23), sort > 0][i];
  d.note = () => sort ? `역 ${n}곳을 하루 이용 모양만 보고 셋으로 나눴습니다. 파랑은 집, 하양은 일터에 가깝습니다` : pick ? `${pick.n}의 하루. 막대는 새벽 5시부터 자정까지입니다` : `${clock(h)}, 1시간에 ${Math.round((d.total || 0) / 1e4).toLocaleString('ko')}만 명이 타고 내립니다`;
  d.hint = '2025년 5월 하루 평균. 파란 기둥은 타는 사람, 흰 기둥은 내리는 사람이 많은 역입니다.'; return d;
};
