// 인공지능: 학습된 신경망이 움직이는 로봇. 몸은 물리 엔진(MuJoCo)이 계산하고, 관절은 신경망이 1초에 50번 정합니다.
import * as T from 'three';
import { mergeVertices, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { V, rnd, clamp, soft, BLUE, WHITE, Dots, Wires, base } from './core.js';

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

const KINDS = { go1: { name: '로봇 개', top: .3, brain: .56, r: .2, push: 2.4, ball: .11, hit: 9, max: [1.3, 1.4], see: [2.35, 1.0] }, g1: { name: '사람 로봇', top: .95, brain: 1.02, r: .23, push: .95, ball: .12, hit: 7, max: [.9, .9], see: [3.7, 1.55] } };
const NEURONS = [512, 256, 128], TOTAL = 896;

const make = (B, mini) => { // 부품을 몸체 순서대로 조립
  const g = new T.Group(), paint = c => new T.MeshStandardMaterial({ color: c, metalness: .35, roughness: .42 }), white = paint('#d9deec'), dark = paint('#2b2f3d'), bodies = B.bodies.map(() => { const o = new T.Group(); g.add(o); return o; });
  for (const [i, k, p, q, dk] of B.parts) { const m = new T.Mesh(B.geo[k], dk || /thigh|hip_pitch|knee|elbow/.test(k) ? dark : white); m.position.set(...p); m.quaternion.set(q[1], q[2], q[3], q[0]); m.castShadow = !mini; m.receiveShadow = !mini; bodies[i].add(m); }
  g.rotation.x = -Math.PI / 2; return { g, bodies };
};

export const robot = (mini, idle) => {
  const d = base(mini ? 30 : 38); d.bloom = [.24, .45, .78]; d.dot = 1.2; let kind = 'go1', K = KINDS[kind], B = null, R = null, sim = null, failed = false, t = 0, brainOn = true, wake = 0, dead = 0, from = null, off = 0;
  const key = new T.DirectionalLight('#ffffff', 1.7), rim = new T.DirectionalLight('#3b6bff', 3.6), rim2 = new T.DirectionalLight('#6f95ff', 1.4), room = new T.HemisphereLight('#aab8e8', '#141a30', .75); if (mini || idle) { key.intensity = 3; rim.intensity = 8; room.intensity = 1.6; } d.scene.add(key, key.target, rim, rim.target, rim2, rim2.target, room);
  if (!mini) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: .5, far: 9 }); key.shadow.radius = 5; key.shadow.bias = -.0006; key.shadow.normalBias = .02; }
  const rings = Array.from({ length: 12 }, () => new T.Vector4(0, 0, 9, 0)); let ri = 0; const ring = (x, z, s = 1) => { rings[ri].set(x, z, 0, s); ri = (ri + 1) % 12; };
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new T.Vector2() }, w: { value: rings }, far: { value: mini ? 2.2 : 5 } }, vertexShader: 'varying vec2 p; void main(){ vec4 q = modelMatrix * vec4(position,1.); p = q.xz; gl_Position = projectionMatrix * viewMatrix * q; }', fragmentShader: `varying vec2 p; uniform vec2 c; uniform vec4 w[12]; uniform float far; float line(vec2 q, float s){ vec2 g = abs(fract(q / s - .5) - .5) * s / fwidth(q); return 1. - min(min(g.x, g.y), 1.); }
    void main(){ float d = length(p - c), f = exp(-d * d / (far * far) * 2.2); float g = line(p, .5) * .3 + line(p, 2.) * .35; float r = 0.; for (int i = 0; i < 12; i++) { float t = w[i].z; if (t > 1.6) continue; float e = length(p - w[i].xy) - t * 1.5 * w[i].w; r += exp(-e * e * 1400. / w[i].w) * pow(1. - t / 1.6, 2.) * min(1., w[i].w * .8); }
    vec3 col = mix(vec3(.13,.24,.75), vec3(.55,.7,1.), min(1., r)); gl_FragColor = vec4(col, clamp(g * f * (.55 + r * 2.5) + r * .75 * f + f * .05, 0., 1.));
#include <colorspace_fragment>
}` })); floor.rotation.x = -Math.PI / 2; d.scene.add(floor);
  const shade = new T.Mesh(new T.PlaneGeometry(8, 8), new T.ShadowMaterial({ opacity: .75 })); shade.rotation.x = -Math.PI / 2; shade.position.y = .001; shade.receiveShadow = true; if (!mini) d.scene.add(shade);
  const balls = Array.from({ length: mini ? 0 : 8 }, () => { const m = new T.Mesh(new T.SphereGeometry(1, 32, 20), new T.MeshStandardMaterial({ color: '#2f62ff', emissive: '#2450ff', emissiveIntensity: .35, roughness: .35 })); m.visible = false; m.castShadow = true; d.scene.add(m); return m; });
  const pts = new Dots(1400), wires = new Wires(400); wires.o.material.blending = T.AdditiveBlending; wires.o.material.transparent = true; wires.o.material.depthWrite = false; d.scene.add(pts.o, wires.o); d.mats = [pts.o.material];
  const cell = (() => { const r = []; NEURONS.forEach((n, l) => { for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996; r.push([Math.cos(a) * q, y, Math.sin(a) * q, [1, .66, .36][l]]); } }); return r; })(), lit = new Float32Array(TOTAL);
  const pos = V(), eyeP = V(1.5, 1, 2), eyeL = V(0, .25, 0), spot = { x: 0, z: 0, on: false, t: 0, user: false }; let yaw = .7, hold = false, lift = 0, count = 0, saved = 0, near = 0;

  const load = async k => { // 모양부터 보여 주고, 물리 엔진이 준비되면 바꿔 끼웁니다
    const b = await body(k); if (k !== kind) return; if (R) d.scene.remove(R.g); B = b; R = make(b, mini); d.scene.add(R.g); if (mini || idle) { d.ready?.(); return; }
    const mj = await engine(); if (k !== kind) return; const model = mj.MjModel.from_xml_string(b.xml), data = new mj.MjData(model); model.opt.timestep = b.dt; const S = { mj, model, data, B: b, la: new Float32Array(b.nu), ph: [0, Math.PI], ball: 0, acc: 0, seen: [] };
    const p = pos.clone(); data.qpos.set(b.q0); data.qpos[0] = p.x; data.qpos[1] = -p.z; data.qpos[2] += .02; mj.mj_forward(model, data); sim?.data.delete(); sim?.model.delete(); sim = S; balls.forEach(m => { m.visible = false; m.scale.setScalar(K.ball); }); dead = 0; from = null; brainOn = true; d.ready?.();
  };
  const start = k => { kind = k; K = KINDS[k]; failed = false; load(k).catch(() => { failed = true; d.ready?.(); }); }; start('go1');

  const goal = () => { const S = sim.data, q = S.qpos, th = Math.atan2(2 * (q[3] * q[6] + q[4] * q[5]), 1 - 2 * (q[5] ** 2 + q[6] ** 2)), dx = spot.x - q[0], dy = -spot.z - q[1], far = Math.hypot(dx, dy); if (far < .25) { spot.on = false; return [0, 0, 0]; } let e = Math.atan2(dy, dx) - th; e = Math.atan2(Math.sin(e), Math.cos(e)); return [Math.max(0, Math.cos(e)) ** 2 * Math.min(K.max[0], .25 + far), 0, clamp(e * 2, -K.max[1], K.max[1])]; };
  const control = () => {
    const { mj, model, data, B: b, la, ph } = sim, q = data.qpos, v = data.qvel, s = data.sensordata, x = data.site_xmat, m = b.imu * 9, n = b.nu, g = [-x[m + 6], -x[m + 7], -x[m + 8]], c = spot.on ? goal() : [0, 0, 0], u = data.ctrl;
    if (wake > 0) { // 다시 일으켜 세우기: 0.7초 동안 시작 자세로 옮깁니다
      wake -= .02; const k = 1 - clamp(wake / .7, 0, 1), e = k * k * (3 - 2 * k); for (let i = 2; i < 7 + n; i++) q[i] = from[i] + (b.q0[i] - from[i]) * e; q[2] += Math.sin(k * Math.PI) * .06; const l = Math.hypot(q[3], q[4], q[5], q[6]) || 1; for (let i = 3; i < 7; i++) q[i] /= l; for (let i = 0; i < 6 + n; i++) v[i] = 0; u.set(b.q0.slice(7)); la.fill(0); mj.mj_forward(model, data); if (wake <= 0) ring(q[0], -q[1], 1); return false;
    }
    if (!brainOn) { for (let i = 0; i < n; i++) u[i] = q[7 + i]; return true; }
    const st = [s[b.lin], s[b.lin + 1], s[b.lin + 2], s[b.gyr], s[b.gyr + 1], s[b.gyr + 2], ...g], jt = []; for (let i = 0; i < n; i++) jt.push(q[7 + i] - b.q0[7 + i]); for (let i = 0; i < n; i++) jt.push(v[6 + i]); jt.push(...la);
    const L = b.think(Float32Array.from(kind === 'go1' ? [...st, ...jt, ...c] : [...st, ...c, ...jt, Math.cos(ph[0]), Math.cos(ph[1]), Math.sin(ph[0]), Math.sin(ph[1])])); let o = 0; for (let l = 0; l < 3; l++) for (const a of L[l].a) { const w = Math.min(1, Math.abs(a) * .55); lit[o] = Math.max(lit[o], w); o++; }
    for (let i = 0; i < n; i++) { la[i] = Math.tanh(L[3].a[i]); u[i] = la[i] * .5 + b.q0[7 + i]; } for (const i of [0, 1]) ph[i] = (ph[i] + .06 * Math.PI) % (2 * Math.PI);
    dead = g[2] > -.45 ? dead + .02 : 0; if (dead > 1.1) rise(); return true;
  };
  const rise = () => { if (!sim) return; count = 0; from = Array.from(sim.data.qpos.slice(0, 7 + B.nu)); wake = .7; dead = 0; brainOn = true; };
  const cam = V(); const toss = (dir, k = 0) => { // 카메라 쪽에서 몸통을 향해 던집니다
    if (!sim || wake > 0) return; const q = sim.data.qpos, v = sim.data.qvel, i = sim.ball++ % 8, r = 1.9 + k * .7, T0 = r / K.hit, h = K.top * (kind === 'g1' ? .92 : 1), P = [q[0] + dir[0] * r, q[1] + dir[1] * r, h + .15], o = 7 + B.nu + i * 7, w = 6 + B.nu + i * 6; P.forEach((p, a) => { q[o + a] = p; }); q[o + 3] = 1; q[o + 4] = q[o + 5] = q[o + 6] = 0;
    v[w] = (q[0] + v[0] * T0 - P[0]) / T0; v[w + 1] = (q[1] + v[1] * T0 - P[1]) / T0; v[w + 2] = (h - P[2]) / T0 + 4.9 * T0; v[w + 3] = v[w + 4] = v[w + 5] = 0; balls[i].visible = true; count++; };
  const camDir = (o = 0) => { const a = Math.atan2(-(d.cam.position.z - pos.z), d.cam.position.x - pos.x) + o; return [Math.cos(a), Math.sin(a)]; };
  const shove = () => { if (!sim || wake > 0) return; const a = rnd(6.28), v = sim.data.qvel; v[0] += Math.cos(a) * K.push; v[1] += Math.sin(a) * K.push; ring(pos.x, pos.z, 1.6); ring(pos.x, pos.z, 1); count++; };

  const place = (i, x, y, z, w, a, b, c) => { const o = R.bodies[i]; o.position.set(x, y, z); o.quaternion.set(a, b, c, w); };
  d.step = (dt, shot) => {
    t += dt; rings.forEach(r => { r.z += dt; }); for (let i = 0; i < TOTAL; i++) lit[i] *= Math.exp(-dt * 9); if (!R) { pts.done(); wires.done(); return; }
    if (sim) {
      spot.t -= dt; if (!spot.on && spot.t < 0 && brainOn) { spot.user = false; spot.x = clamp(pos.x + rnd(2.4, -2.4), -4, 4); spot.z = clamp(pos.z + rnd(2.4, -2.4), -4, 4); spot.on = true; spot.t = 7; } if (spot.t < -9) spot.on = false;
      sim.acc = Math.min(.06, sim.acc + dt); while (sim.acc >= .02) { sim.acc -= .02; if (control()) for (let k = 0; k < B.sub; k++) sim.mj.mj_step(sim.model, sim.data); }
      const { xpos: p, xquat: q, qpos } = sim.data; B.bodies.forEach((b, i) => place(i, p[b * 3], p[b * 3 + 1], p[b * 3 + 2], q[b * 4], q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3])); pos.set(qpos[0], qpos[2], -qpos[1]);
      balls.forEach((m, i) => { const b = B.ball + i; m.position.set(p[b * 3], p[b * 3 + 2], -p[b * 3 + 1]); m.quaternion.set(q[b * 4 + 1], q[b * 4 + 3], -q[b * 4 + 2], q[b * 4]); if (m.visible && m.position.distanceTo(pos) > 14) m.visible = false; });
      B.feet.forEach((f, i) => { const z = p[f * 3 + 2], down = z < (kind === 'go1' ? .185 : .075); if (down && sim.seen[i] === false && brainOn) ring(p[f * 3], -p[f * 3 + 1], .2); sim.seen[i] = down; });
    } else { // 녹화된 걸음
      const c = B.clip, f = t * 50, i0 = Math.floor(f) % c.n, i1 = (i0 + 1) % c.n, k = f % 1, n = B.bodies.length, go = f / c.n * c.go * 0; for (let i = 0; i < n; i++) { const a = (i0 * n + i) * 7, b = (i1 * n + i) * 7, m = j => (c.q[a + j] * (1 - k) + c.q[b + j] * k * (i1 || j ? 1 : 1)) / 8000, o = R.bodies[i]; place(i, m(0) + go, m(1), m(2), m(3), m(4), m(5), m(6)); o.quaternion.normalize(); }
      pos.set(R.bodies[0].position.x, R.bodies[0].position.z, 0); floor.material.uniforms.c.value.set(0, 0); floor.position.x = -(f / c.n * c.go) % 2;
    }
    if (sim) { floor.position.set(pos.x, 0, pos.z); shade.position.set(pos.x, .001, pos.z); floor.material.uniforms.c.value.set(pos.x, pos.z); }
    key.position.set(pos.x + 1.6, 4, pos.z + 1.4); key.target.position.copy(pos); rim.position.set(pos.x - 2.4, 1.5, pos.z - 2.6); rim.target.position.copy(pos); rim2.position.set(pos.x + 3, .8, pos.z - 2); rim2.target.position.copy(pos);
    // 머리 위의 신경망. 밝기는 실제 뉴런 값입니다
    if (!mini && sim) {
      const h = K.brain, s = Math.sin(t * .35), c = Math.cos(t * .35), X = pos.x, Y = Math.max(h, pos.y + h - K.top) + (kind === 'g1' ? .38 : 0), Z = pos.z; near = Y;
      cell.forEach(([x, y, z, r], i) => { const l = lit[i], q = K.r * r * (1 + l * .05); pts.put(X + (x * c + z * s) * q, Y + y * q, Z + (z * c - x * s) * q, 2 + l * 4.6, l > .55 ? WHITE : BLUE, .16 + l * .84); });
      if (brainOn && wake <= 0) B.feet.concat(B.bodies[0]).forEach((b, i) => { const p = sim ? [sim.data.xpos[b * 3], sim.data.xpos[b * 3 + 2], -sim.data.xpos[b * 3 + 1]] : null; if (!p) return; const a = .12 + .3 * lit[768 + i * 25]; wires.put(X, Y - K.r * .4, Z, BLUE, a); wires.put(...p, BLUE, 0); });
      if (spot.on && spot.user) { const k = .12 + .03 * Math.sin(t * 6); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, b = a + .157; wires.put(spot.x + Math.cos(a) * k, .01, spot.z + Math.sin(a) * k, WHITE, .9); wires.put(spot.x + Math.cos(b) * k, .01, spot.z + Math.sin(b) * k, WHITE, .9); } }
    }
    pts.done(); wires.done(); if (!hold && !mini) yaw += dt * .07;
    const k = shot ? 1 : soft(dt, 2.6), [r, hh] = idle ? [1.35, .62] : K.see, f = d.far || 1; if (mini) { const g = sim ? 1 : 1; d.cam.position.set(.62 * g, .38, 1.02); d.cam.lookAt(.02, .19, 0); }
    else { const w = V(pos.x + Math.sin(yaw) * r * f, hh * f + lift, pos.z + Math.cos(yaw) * r * f), l = V(pos.x, K.brain * (idle ? .36 : .72) + (kind === 'g1' ? .12 : -.02), pos.z); eyeP.lerp(w, k); eyeL.lerp(l, shot ? 1 : soft(dt, 5)); d.cam.position.copy(eyeP); d.cam.lookAt(eyeL); }
    d.labels = !mini && t < 12 && sim ? [{ v: V(pos.x + K.r * .8, near + K.r * .5, pos.z), text: `뉴런 ${TOTAL}개짜리 신경망`, a: Math.min(1, 12 - t) }] : [];
  };
  d.view = (w, h) => { d.far = Math.max(1, 1.1 / (w / h)); };
  const ray = new T.Raycaster(), plane = new T.Plane(V(0, 1, 0), 0);
  d.poke = (x, y) => { ray.setFromCamera(new T.Vector2(x, y), d.cam); const c = V(pos.x, K.top * .8, pos.z); if (ray.ray.distanceToPoint(c) < K.top * .75 + .12) { toss(camDir(rnd(.25, -.25))); return; } const p = V(); if (ray.ray.intersectPlane(plane, p) && p.distanceTo(pos) < 12) { Object.assign(spot, { x: p.x, z: p.z, on: true, user: true, t: 9 }); ring(p.x, p.z, .5); } else toss(camDir()); };
  d.down = () => { hold = true; }; d.up = () => { hold = false; }; d.drag = (dx, dy) => { yaw -= dx * 2.2; lift = clamp(lift + dy * 1.6, -.7, 1.8); };
  d.buttons = [['공 던지기', () => { for (let i = 0; i < 3; i++) toss(camDir(rnd(.7, -.7)), i); }], ['세게 밀기', shove], ['신경망 끄기', () => { if (!sim) return; if (brainOn) { brainOn = false; dead = 0; spot.on = false; } else rise(); }], ['사람 로봇으로 바꾸기', () => { const k = kind === 'go1' ? 'g1' : 'go1'; sim = null; count = 0; t = 0; pos.y = 0; start(k); }]];
  d.on = i => i === 2 ? !brainOn : i === 3 ? kind === 'g1' : null;
  d.note = () => failed ? `${K.name}의 걸음을 녹화한 장면입니다` : !sim ? `${K.name}을 불러오는 중입니다` : !brainOn ? '신경망을 끄자 바로 주저앉았습니다. 다시 누르면 일어섭니다' : wake > 0 ? '다시 일어섭니다' : dead > .2 ? '넘어졌습니다' : `학습된 신경망이 ${K.name}의 관절 ${B.nu}개를 1초에 50번 움직입니다${count ? `. 지금까지 ${count}번 버텼습니다` : ''}`;
  d.hint = '로봇을 누르면 공이 날아가고, 바닥을 누르면 그리로 걸어갑니다.'; return d;
};
