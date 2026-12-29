// 인공지능: 학습된 신경망이 움직이는 로봇 부대. 몸은 물리 엔진(MuJoCo)이 계산하고, 관절은 신경망이 1초에 50번 정합니다.
import * as T from 'three';
import { mergeVertices, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { V, rnd, clamp, soft, BLUE, WHITE, VERT, FRAG, glow, Dots, Wires, base, studio } from './core.js';

const [ROOT, VER] = (() => { const [p, v] = (document.currentScript?.src || '').split('?'); return [p.replace(/[^/]*$/, 'robot/'), v ? '?' + v : '']; })();
const half = h => { const s = h & 0x8000 ? -1 : 1, e = h >> 10 & 31, f = h & 1023; return e ? s * 2 ** (e - 15) * (1 + f / 1024) : s * f * 2 ** -24; };
const once = f => { const m = new Map(); return k => { if (!m.has(k)) m.set(k, f(k).catch(e => { m.delete(k); throw e; })); return m.get(k); }; };
const pull = async u => { const r = await fetch(ROOT + u + VER); if (!r.ok) throw Error(u); return r.arrayBuffer(); };

// 몸 모양, 신경망, 녹화된 걸음이 들어 있는 파일 하나
const body = once(async name => {
  const b = await pull(name + '.bin'), hl = new DataView(b).getUint32(0, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), at = 4 + hl, geo = {};
  for (const [k, m] of Object.entries(j.mesh)) {
    const q = new Uint16Array(b, at + m.o, m.n * 3), p = new Float32Array(m.n * 3); for (let i = 0; i < p.length; i++) p[i] = m.lo[i % 3] + q[i] / 65535 * m.sz[i % 3];
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setIndex(new T.BufferAttribute(new Uint16Array(b, at + m.o + m.n * 6, m.f * 3), 1)); geo[k] = mergeVertices(toCreasedNormals(g, .7));
  }
  const n = j.net[0], dv = new DataView(b, at + j.w); let o = 0; const f32 = c => { const r = new Float32Array(c); for (let i = 0; i < c; i++, o += 4) r[i] = dv.getFloat32(o, true); return r; }, f16 = c => { const r = new Float32Array(c); for (let i = 0; i < c; i++, o += 2) r[i] = half(dv.getUint16(o, true)); return r; };
  const mean = f32(n), inv = f32(n), L = j.net.slice(1).map((out, i) => ({ w: f16(j.net[i] * out), b: f16(out), a: new Float32Array(out) }));
  return { ...j, geo, clip: { n: j.clip[0], go: j.clip[1], q: new Int16Array(b.slice(at + j.c)) }, think: x => { let v = x.map((q, i) => (q - mean[i]) * inv[i]); L.forEach(({ w, b, a }, k) => { const I = v.length, O = a.length; a.set(b); for (let i = 0; i < I; i++) { const q = v[i], s = i * O; if (q) for (let j = 0; j < O; j++) a[j] += q * w[s + j]; } if (k < 3) for (let j = 0; j < O; j++) a[j] /= 1 + Math.exp(-a[j]); v = a; }); return L; } };
});
const engine = once(async () => (await import(ROOT + 'mujoco.js' + VER)).default({ locateFile: f => ROOT + f + VER }));

const KINDS = {
  go1: { name: '로봇 개', many: 9, few: 5, gap: .78, pace: .95, max: [1.45, 1.4], eye: [.285, .045, .03], top: .3, see: [4.1, 1.15], fly: [3.6, 3.4], limit: .5 },
  g1: { name: '사람 로봇', many: 5, few: 3, gap: .95, pace: .62, max: [.95, .9], eye: [.075, .03, .435], top: .85, see: [4.9, 1.25], fly: [2.6, 2.6], limit: .7 }
};
const NEURONS = [512, 256, 128], TOTAL = 896, FIRE = new T.Color('#ff8a3c'), HOT = new T.Color('#ffd9a8'), ICE = new T.Color('#9db8ff');
const Z2Y = new T.Matrix4().makeRotationX(-Math.PI / 2), FLIP = new T.Matrix4().makeScale(1, -1, 1);

// 같은 부품끼리 한꺼번에 그립니다. 바닥에 비친 모습도 함께 만듭니다
const squad = (B, n, mini) => {
  const g = new T.Group(), M = new T.Matrix4(), L = new T.Matrix4(), W = new T.Matrix4(), q = new T.Quaternion(), p = V(), one = V(1, 1, 1);
  const mat = (color, dim) => new T.MeshStandardMaterial({ color, metalness: dim ? .4 : .75, roughness: .3, side: dim ? T.DoubleSide : T.FrontSide, envMapIntensity: dim ? .12 : 1 });
  const skin = { a: mat('#d5dcee'), b: mat('#2a3044'), ra: mat('#141b38', true), rb: mat('#0a0d1c', true) }, parts = B.parts.map(([i, k, at, r, dk]) => {
    const dark = dk || /thigh|hip_pitch|knee|elbow|shoulder_roll/.test(k), m = new T.InstancedMesh(B.geo[k], dark ? skin.b : skin.a, n), f = mini ? null : new T.InstancedMesh(B.geo[k], dark ? skin.rb : skin.ra, n); for (const o of [m, f]) if (o) { o.frustumCulled = false; g.add(o); } m.castShadow = !mini;
    return { i, m, f, local: new T.Matrix4().compose(V(...at), new T.Quaternion(r[1], r[2], r[3], r[0]), one) }; });
  const pose = B.bodies.map(() => new T.Matrix4());
  return { g, pose, body(i, x, y, z, w, a, b, c) { pose[i].compose(p.set(x, y, z), q.set(a, b, c, w).normalize(), one).premultiply(Z2Y); }, write(k, on = true) { for (const { i, m, f, local } of parts) { W.multiplyMatrices(pose[i], local); if (!on) W.makeScale(0, 0, 0); m.setMatrixAt(k, W); if (f) f.setMatrixAt(k, M.multiplyMatrices(FLIP, W)); } }, done() { for (const { m, f } of parts) { m.instanceMatrix.needsUpdate = true; if (f) f.instanceMatrix.needsUpdate = true; } } };
};

export const robot = (mini, idle) => {
  const d = base(mini ? 30 : 44), still = mini || idle; d.bloom = [.34, .5, .82]; let kind = 'go1', K = KINDS.go1, B = null, S = null, N = 1, sim = null, failed = false, t = 0, now = 0, on = true, power = 1, ts = 1, slow = 0, slowOn = false, shake = 0, hits = 0, rose = 0, busy = 0;
  const key = new T.DirectionalLight('#ffffff', 1.1), rim = new T.DirectionalLight('#3b6bff', 1.8), boom = new T.PointLight('#ff9a55', 0, 14, 1.4); d.scene.add(key, key.target, rim, rim.target, boom);
  if (!still) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: .5, far: 14 }); key.shadow.radius = 4; key.shadow.bias = -.0008; key.shadow.normalBias = .03; }
  d.prep = r => { d.scene.environment = studio(r); d.scene.environmentIntensity = still ? 1.9 : 1.15; };
  // 점으로 된 땅. 충격파가 지나가면 솟아오릅니다
  const waves = Array.from({ length: 8 }, () => new T.Vector4(0, 0, 9, 0)); let wi = 0; const wave = (x, z, s) => { waves[wi].set(x, z, 0, s); wi = (wi + 1) % 8; };
  const SIDE = mini ? 60 : 170, GAP = mini ? .14 : .15, land = new Dots(SIDE * SIDE, glow(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[8]; uniform vec2 c0; varying vec4 c;
    void main(){ vec4 q = modelMatrix * vec4(position, 1.); float d = length(q.xz - c0), hot = 0.; for (int i = 0; i < 8; i++) { float t = w[i].z; if (t > 2.2) continue; float e = length(q.xz - w[i].xy) - t * 4.2; float k = exp(-e * e * 5.) * pow(1. - t / 2.2, 1.6) * w[i].w; q.y += k * .42; hot += k; float h = exp(-pow(length(q.xz - w[i].xy), 2.) * 1.6) * pow(1. - t / 2.2, 2.) * w[i].w; hot += h; }
    vec4 p = viewMatrix * q; float f = exp(-d * d / 46.); vec3 cool = mix(vec3(.12,.26,.95), vec3(.75,.85,1.), min(1., hot * 1.2)); c = vec4(mix(cool, vec3(1.,.72,.45), clamp(hot - .8, 0., .8)), clamp(f * .5 + hot * f * 1.3, 0., 1.)); gl_Position = projectionMatrix * p; gl_PointSize = clamp(u * (13. + hot * 16.) / -p.z, 1.2, 13.); }`, { w: { value: waves }, c0: { value: new T.Vector2() } }));
  const dim = new T.Color('#2f62ff'); for (let i = 0; i < SIDE; i++) for (let j = 0; j < SIDE; j++) land.put((i - SIDE / 2) * GAP, 0, (j - SIDE / 2) * GAP, 3, dim, 1); land.done(); d.scene.add(land.o);
  const shade = new T.Mesh(new T.PlaneGeometry(14, 14), new T.ShadowMaterial({ opacity: .7 })); shade.rotation.x = -Math.PI / 2; shade.position.y = .002; shade.receiveShadow = true; if (!still) d.scene.add(shade);
  const pts = new Dots(4200), wires = new Wires(1700); d.scene.add(pts.o, wires.o); d.mats = [land.o.material, pts.o.material];
  // 충격파 껍질
  const shells = Array.from({ length: 4 }, () => { const m = new T.Mesh(new T.SphereGeometry(1, 48, 24, 0, 6.2832, 0, 1.5708), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { a: { value: 0 } }, vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec3 n; varying vec3 v; uniform float a; void main(){ float f = pow(1. - abs(dot(n, v)), 2.6); gl_FragColor = vec4(mix(vec3(.2,.36,1.), vec3(1.,.72,.5), a) * f, f * a * .5);
#include <colorspace_fragment>
}` })); m.visible = false; d.scene.add(m); return { m, t: 9 }; }); let si = 0;
  // 지평선에 뜬 신경망
  const cell = [], link = [], lit = new Float32Array(TOTAL); NEURONS.forEach((n, l) => { for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996, r = [1, .7, .4][l]; cell.push(V(Math.cos(a) * q * r, y * r, Math.sin(a) * q * r)); } }); for (let i = 0; i < 620; i++) { const a = Math.random() * 512 | 0; let b = 512, m = 9; for (let k = 0; k < 14; k++) { const j = 512 + (Math.random() * 384 | 0), e = cell[a].distanceTo(cell[j]); if (e < m) { m = e; b = j; } } link.push([a, b]); }
  const mid = V(), look = V(0, .3, 0), eye = V(3, 1, 3), goal = { x: 0, y: 0, a: 0, turn: 0 }, moon = V(); let yaw = .55, lift = 0, hold = false, rocks = [], bits = [], smoke = [], calmT = 5, touched = false;

  const load = async k => { // 걷는 모습부터 보여 주고, 물리 엔진이 준비되면 바꿔 끼웁니다
    const b = await body(k); if (k !== kind) return; const n = mini ? 1 : idle ? 5 : Math.min(innerWidth, screen.width) < 900 ? K.few : K.many; if (S) d.scene.remove(S.g); B = b; N = n; S = squad(b, n, mini); d.scene.add(S.g); d.ready?.(); if (still) return;
    const mj = await engine(); if (k !== kind) return; const model = mj.MjModel.from_xml_string(b.xml.replace(/<body name="b\d".*?<\/body>/g, '')); model.opt.timestep = b.dt;
    const bots = Array.from({ length: n }, (_, i) => { const data = new mj.MjData(model), row = Math.ceil((Math.sqrt(8 * i + 9) - 3) / 2), col = i - row * (row + 1) / 2; const slot = [-row * K.gap * .95, (col - row / 2) * K.gap * 1.15]; data.qpos.set(b.q0); data.qpos[0] = goal.x + slot[0]; data.qpos[1] = goal.y + slot[1]; data.qpos[2] += .02; mj.mj_forward(model, data); return { data, slot, la: new Float32Array(b.nu), ph: [0, Math.PI], wake: 0, dead: 0, from: null, wait: i * .06 }; });
    if (sim) { sim.bots.forEach(r => r.data.delete()); sim.model.delete(); } goal.a = 0; sim = { mj, model, bots, acc: 0, live: n }; on = true; busy = 0; d.ready?.();
  };
  const start = k => { kind = k; K = KINDS[k]; failed = false; load(k).catch(() => { failed = true; d.ready?.(); }); }; start('go1');

  const rise = r => { r.from = Array.from(r.data.qpos); r.wake = .8; r.dead = 0; };
  const control = (r, lead) => {
    const { mj, model } = sim, { data, la, ph } = r, q = data.qpos, v = data.qvel, s = data.sensordata, x = data.site_xmat, m = B.imu * 9, n = B.nu, g = [-x[m + 6], -x[m + 7], -x[m + 8]], u = data.ctrl;
    if (r.wake > 0) { r.wake -= .02; const k = 1 - clamp(r.wake / .8, 0, 1), e = k * k * (3 - 2 * k); for (let i = 2; i < 7 + n; i++) q[i] = r.from[i] + (B.q0[i] - r.from[i]) * e; q[2] += Math.sin(k * Math.PI) * .05; const w = r.from[3] * B.q0[3] < 0 ? -1 : 1; for (let i = 3; i < 7; i++) q[i] = r.from[i] * w * (1 - e) + B.q0[i] * e; const l = Math.hypot(q[3], q[4], q[5], q[6]) || 1; for (let i = 3; i < 7; i++) q[i] /= l; v.fill(0); u.set(B.q0.slice(7)); la.fill(0); mj.mj_forward(model, data); return false; }
    if (!on || r.dead > .25) { for (let i = 0; i < n; i++) u[i] = q[7 + i] - v[6 + i] * .02; } else {
      const th = Math.atan2(2 * (q[3] * q[6] + q[4] * q[5]), 1 - 2 * (q[5] ** 2 + q[6] ** 2)), ca = Math.cos(goal.a), sa = Math.sin(goal.a), dx = goal.x + r.slot[0] * ca - r.slot[1] * sa - q[0], dy = goal.y + r.slot[0] * sa + r.slot[1] * ca - q[1], along = dx * ca + dy * sa, side = -dx * sa + dy * ca; let e = goal.a + clamp(side * .9, -.9, .9) - th; e = Math.atan2(Math.sin(e), Math.cos(e));
      const c = r.wait > 0 ? [0, 0, 0] : [clamp(K.pace + along * .9, 0, K.max[0]) * Math.max(0, Math.cos(e)), 0, clamp(e * 2, -K.max[1], K.max[1])]; r.wait -= .02;
      const st = [s[B.lin], s[B.lin + 1], s[B.lin + 2], s[B.gyr], s[B.gyr + 1], s[B.gyr + 2], g[0], g[1], g[2]], jt = []; for (let i = 0; i < n; i++) jt.push(q[7 + i] - B.q0[7 + i]); for (let i = 0; i < n; i++) jt.push(v[6 + i]); for (let i = 0; i < n; i++) jt.push(la[i]);
      const L = B.think(Float32Array.from(kind === 'go1' ? [...st, ...jt, ...c] : [...st, ...c, ...jt, Math.cos(ph[0]), Math.cos(ph[1]), Math.sin(ph[0]), Math.sin(ph[1])])); if (lead) { let o = 0; for (let l = 0; l < 3; l++) for (const a of L[l].a) { const w = Math.min(1, Math.abs(a) * .55); if (w > lit[o]) lit[o] = w; o++; } }
      for (let i = 0; i < n; i++) { la[i] = Math.tanh(L[3].a[i]); u[i] = la[i] * .5 + B.q0[7 + i]; } for (const i of [0, 1]) ph[i] = (ph[i] + .06 * Math.PI) % (2 * Math.PI);
    }
    r.dead = on && g[2] > -.5 ? r.dead + .02 : 0; if (r.dead > 1.5) { rise(r); rose++; } return true;
  };
  // 운석이 땅에 닿는 순간: 가까운 로봇일수록 세게 날아갑니다
  const blast = (x, z, big = 1) => {
    hits++; wave(x, z, 1.25 * big); boom.position.set(x, .7, z); boom.intensity = 11; shake = .16 * big; if (!slowOn) slow = .75; const sh = shells[si++ % 4]; sh.t = 0; sh.m.position.set(x, 0, z); sh.m.visible = true;
    for (let i = 0; i < 420; i++) { const a = rnd(6.283), e = rnd(1.35, .1), v = rnd(7, 1.2); bits.push({ x, y: .06, z, vx: Math.cos(a) * Math.cos(e) * v, vy: Math.sin(e) * v, vz: Math.sin(a) * Math.cos(e) * v, t: rnd(1.5, .5), hot: Math.random() < .55 }); } for (let i = 0; i < 26; i++) smoke.push({ x: x + rnd(.3, -.3), y: rnd(.4), z: z + rnd(.3, -.3), vx: rnd(.7, -.7), vy: rnd(1.3, .3), vz: rnd(.7, -.7), t: rnd(1.6, .7) });
    if (sim) for (const r of sim.bots) { const q = r.data.qpos, v = r.data.qvel, dx = q[0] - x, dy = q[1] + z, l = Math.hypot(dx, dy) || .01, f = Math.max(0, 1 - l / 2.5) ** 1.1 * big; if (f <= 0) continue; r.wake = 0; v[0] += dx / l * f * K.fly[0]; v[1] += dy / l * f * K.fly[0]; v[2] += f * K.fly[1]; for (let i = 3; i < 6; i++) v[i] += rnd(9, -9) * f; }
  };
  const drop = (x, z, big = 1, late = 0) => { const a = rnd(6.283); rocks.push({ x, z, t: -late, big, sx: Math.cos(a) * 5 + 1, sz: Math.sin(a) * 5, h: 10 }); };
  const nearPack = r => { const a = rnd(6.283), l = rnd(r, .2); return [mid.x + Math.cos(a) * l + Math.cos(goal.a) * .5, mid.z + Math.sin(a) * l - Math.sin(goal.a) * .5]; };

  const film = f => { // 녹화된 걸음
    const c = B.clip, n = B.bodies.length; for (let k = 0; k < N; k++) { const g = f + k * 17, i0 = Math.floor(g) % c.n, i1 = (i0 + 1) % c.n, e = g % 1, row = Math.ceil((Math.sqrt(8 * k + 9) - 3) / 2), col = k - row * (row + 1) / 2, ox = -row * K.gap * .95, oy = (col - row / 2) * K.gap * 1.15; for (let i = 0; i < n; i++) { const a = (i0 * n + i) * 7, b = (i1 * n + i) * 7, m = j => (c.q[a + j] * (1 - e) + c.q[b + j] * e) / 8000; S.body(i, m(0) + ox, m(1) + oy, m(2), m(3), m(4), m(5), m(6)); if (!i) eyes(1); } S.write(k); } S.done();
  };
  const E = V(), eyes = a => { for (const s of [-1, 1]) { E.set(K.eye[0], K.eye[1] * s, K.eye[2]).applyMatrix4(S.pose[kind === 'go1' ? 0 : torso()]); pts.put(E.x, E.y, E.z, mini ? 5 : 6, WHITE, a); pts.put(E.x, E.y, E.z, mini ? 12 : 17, BLUE, a * .6); } };
  let tor = {}; const torso = () => tor[kind] ??= Math.max(0, B.names.indexOf('torso_link'));

  d.step = (dt, shot) => {
    t += dt; now += dt; slow -= dt; const want = slowOn || slow > 0 ? .16 : 1; ts += (want - ts) * soft(dt, want < ts ? 14 : 3.5); const st = dt * ts; power += ((on ? 1 : 0) - power) * soft(dt, on ? 2.2 : 5); for (let i = 0; i < TOTAL; i++) lit[i] *= Math.exp(-st * 7);
    waves.forEach(w => { w.z += st; }); boom.intensity *= Math.exp(-st * 5); shake *= Math.exp(-dt * 4); if (!S) { pts.done(); wires.done(); return; }
    if (sim) {
      calmT -= st; if (calmT < 0 && on && !hold) { calmT = touched ? 16 : 7.5; drop(...nearPack(1)); touched = false; }
      goal.turn += (rnd(.5, -.5) - goal.turn * .4) * st; goal.a += goal.turn * .16 * st; let lag = 0; const T0 = performance.now(); sim.acc = Math.min(.05, sim.acc + st);
      while (sim.acc >= .02) { sim.acc -= .02; sim.bots.forEach((r, i) => { if (i < sim.live && control(r, i === 0)) for (let k = 0; k < B.sub; k++) sim.mj.mj_step(sim.model, r.data); });
        for (let i = 0; i < sim.live; i++) for (let j = i + 1; j < sim.live; j++) { const a = sim.bots[i].data, b = sim.bots[j].data, dx = a.qpos[0] - b.qpos[0], dy = a.qpos[1] - b.qpos[1], l = Math.hypot(dx, dy) || .01; if (l < K.limit) { const f = (K.limit - l) * .22 / l; a.qvel[0] += dx * f; a.qvel[1] += dy * f; b.qvel[0] -= dx * f; b.qvel[1] -= dy * f; } } }
      busy += ((performance.now() - T0) / 1000 / dt - busy) * soft(dt, .8); if (t > 4 && busy > .55 && sim.live > 3) { sim.live--; busy = .3; } // 느린 기기에서는 로봇 수를 줄입니다
      mid.set(0, 0, 0); let sum = 0; const ca = Math.cos(goal.a), sa = Math.sin(goal.a); sim.bots.forEach((r, k) => { if (k >= sim.live) { S.write(k, false); return; } const { xpos: p, xquat: q, qpos } = r.data; B.bodies.forEach((b, i) => S.body(i, p[b * 3], p[b * 3 + 1], p[b * 3 + 2], q[b * 4], q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3])); S.write(k); eyes(r.dead > .25 ? .15 : Math.max(.04, power)); mid.x += qpos[0]; mid.z -= qpos[1]; sum++; lag += (goal.x + r.slot[0] * ca - qpos[0]) * ca + (goal.y + r.slot[0] * sa - qpos[1]) * sa; }); S.done(); mid.multiplyScalar(1 / sum); lag /= sum;
      const v = on ? K.pace * clamp(1 - lag * .7, 0, 1) : 0; goal.x += ca * v * st; goal.y += sa * v * st;
    } else { film(t * 50); mid.set(mini ? 0 : -.6, 0, 0); }
    const go = sim ? 0 : t * 50 / B.clip.n * B.clip.go; land.o.position.set(sim ? Math.round(mid.x / GAP) * GAP : -(go % GAP), 0, sim ? Math.round(mid.z / GAP) * GAP : 0); land.o.material.uniforms.c0.value.set(mid.x, mid.z); shade.position.set(mid.x, .002, mid.z);
    key.position.set(mid.x + 2, 6, mid.z + 2); key.target.position.copy(mid); rim.position.set(mid.x - 4, 2, mid.z - 5); rim.target.position.copy(mid);

    rocks = rocks.filter(r => { r.t += st; if (r.t < 0) return true; const k = Math.min(1, r.t / .5), e = 1 - k, at = u => [r.x + r.sx * u, r.h * u + .05, r.z + r.sz * u]; for (let i = 0; i < 46; i++) { const u = e + i * .014, [x, y, z] = at(u), f = 1 - i / 46; pts.put(x + rnd(.05, -.05) * i / 20, y + rnd(.05, -.05) * i / 20, z, i < 3 ? 30 : 17 * f + 3, i < 2 ? WHITE : i < 12 ? HOT : FIRE, f); } for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283, b = a + .131, R = .25 + e * 1.3; wires.put(r.x + Math.cos(a) * R, .02, r.z + Math.sin(a) * R, FIRE, k); wires.put(r.x + Math.cos(b) * R, .02, r.z + Math.sin(b) * R, FIRE, k); } if (k < 1) return true; blast(r.x, r.z, r.big); return false; });
    bits = bits.filter(b => { b.t -= st; b.vy -= 8 * st; b.x += b.vx * st; b.y += b.vy * st; b.z += b.vz * st; if (b.y < .02) { b.y = .02; b.vy *= -.35; b.vx *= .6; b.vz *= .6; } pts.put(b.x, b.y, b.z, b.hot ? 6 : 4, b.hot ? FIRE : ICE, Math.min(1, b.t * 1.6)); return b.t > 0; }).slice(-1800);
    smoke = smoke.filter(s => { s.t -= st; s.x += s.vx * st; s.y += s.vy * st; s.z += s.vz * st; pts.put(s.x, s.y, s.z, 70 + (1.6 - s.t) * 50, FIRE, .035 * Math.min(1, s.t)); return s.t > 0; });
    for (const s of shells) if (s.t < 9) { s.t += st; const k = s.t / .8; s.m.visible = k < 1; s.m.scale.setScalar(.2 + 3.6 * (1 - (1 - Math.min(1, k)) ** 2.4)); s.m.material.uniforms.a.value = Math.max(0, 1 - k) ** 1.4; }

    if (mini) { d.cam.position.set(.62, .34, .98); d.cam.lookAt(.02, .19, 0); pts.done(); wires.done(); return; }
    if (!hold) yaw += dt * .05; const k = shot ? 1 : soft(dt, 2.4), f = d.far || 1, [r, h] = idle ? [2.5, .75] : K.see, dir = V(Math.sin(yaw + 1.1 - goal.a * -1), 0, Math.cos(yaw + 1.1 + goal.a)); eye.lerp(V(mid.x + dir.x * r * f, h + lift, mid.z + dir.z * r * f), k); look.lerp(V(mid.x, K.top * .95 + (idle ? .05 : -.02), mid.z), shot ? 1 : soft(dt, 4)); d.cam.position.copy(eye).add(V(rnd(shake, -shake), rnd(shake, -shake) * .6, rnd(shake, -shake))); d.cam.lookAt(look);
    // 신경망: 맨 앞 로봇의 뉴런 값 그대로 빛납니다
    if (sim) {
      const R = 2.05 * (kind === 'g1' ? 1.15 : 1), out = V(mid.x - eye.x, 0, mid.z - eye.z).normalize(); moon.lerp(V(mid.x + out.x * 5.4, 1.25 + K.top * .7, mid.z + out.z * 5.4), shot || now < .2 ? 1 : soft(dt, 6)); const c = Math.cos(now * .12), s = Math.sin(now * .12), at = i => { const p = cell[i]; return [moon.x + (p.x * c + p.z * s) * R, moon.y + p.y * R, moon.z + (p.z * c - p.x * s) * R]; };
      for (let i = 0; i < TOTAL; i++) { const l = lit[i], [x, y, z] = at(i); pts.put(x, y, z, 3 + l * 7, l > .5 ? WHITE : BLUE, .1 + power * (.2 + l * .7)); } link.forEach(([a, b]) => { const l = Math.min(1, lit[a] * lit[b] * 1.6) * power + .035; wires.put(...at(a), BLUE, l); wires.put(...at(b), ICE, l); });
      if (on) sim.bots.forEach((r, i) => { if (i >= sim.live || r.dead > .25) return; const q = r.data.qpos, l = lit[(i * 41) % 128 + 768]; wires.put(moon.x, moon.y, moon.z, BLUE, (.1 + l * .4) * power); wires.put(q[0], q[2], -q[1], BLUE, .02); });
    }
    pts.done(); wires.done(); d.labels = [];
  };
  d.view = (w, h) => { d.far = Math.max(1, 1.05 / (w / h)); };
  const ray = new T.Raycaster(), plane = new T.Plane(V(0, 1, 0), 0);
  d.poke = (x, y) => { touched = true; calmT = 16; ray.setFromCamera(new T.Vector2(x, y), d.cam); const p = V(); if (ray.ray.intersectPlane(plane, p) && p.distanceTo(mid) < 7) drop(p.x, p.z); else drop(...nearPack(.5)); };
  d.down = () => { hold = true; }; d.up = () => { hold = false; }; d.drag = (dx, dy) => { yaw -= dx * 2.2; lift = clamp(lift + dy * 2, -.3, 3); };
  d.buttons = [['운석 떨어뜨리기', () => { touched = true; calmT = 16; drop(...nearPack(.4), 1.15); }], ['운석 퍼붓기', () => { touched = true; calmT = 18; for (let i = 0; i < 7; i++) drop(...nearPack(2.2), .85, i * .22); }], ['슬로모션', () => { slowOn = !slowOn; slow = 0; }], ['신경망 끄기', () => { if (!sim) return; on = !on; if (on) { sim.bots.forEach(rise); wave(mid.x, mid.z, 1); } }], ['사람 로봇 부르기', () => { const k = kind === 'go1' ? 'g1' : 'go1'; rocks = []; hits = rose = 0; t = 0; goal.x = goal.y = goal.a = 0; if (sim) { sim.bots.forEach(r => r.data.delete()); sim.model.delete(); sim = null; } start(k); }]];
  d.on = i => i === 2 ? slowOn : i === 3 ? !on : i === 4 ? kind === 'g1' : null;
  d.note = () => failed ? `${K.name}의 걸음을 녹화한 장면입니다` : !sim ? `${K.name}을 불러오는 중입니다` : !on ? '신경망을 끄자 모두 쓰러졌습니다. 다시 누르면 일어섭니다' : `${K.name} ${sim.live}대가 저마다 신경망으로 걷습니다${hits ? `. 운석 ${hits}번, 다시 일어선 로봇 ${rose}대` : ''}`;
  d.hint = '아무 데나 누르면 운석이 떨어집니다. 뒤에 뜬 것은 맨 앞 로봇의 신경망입니다.'; return d;
};
