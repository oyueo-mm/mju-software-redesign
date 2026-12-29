// 전공 체험 화면 세 개. three.js로 그립니다. 묶는 법: cd lab && npm i && npm run build (결과는 assets/lab.js)
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { STARS, BRIGHT, LINES, NAMES, DOTS, LAND, BRAINS } from './data.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeTrack, makeSwarm, OVAL, RAYS, SEE, HALF, BX, BY } from './drive.js';

const calm = matchMedia('(prefers-reduced-motion:reduce)');
const V = (x, y, z) => new T.Vector3(x, y, z), rnd = (a = 1, b = 0) => b + Math.random() * (a - b), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), soft = (dt, k) => 1 - Math.exp(-dt * k);
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const BLUE = new T.Color('#2f62ff'), WHITE = new T.Color('#ffffff');

// 부드러운 빛점. px는 화면 높이 900일 때의 지름
const VERT = `attribute float size; attribute vec3 tint; attribute float a; uniform float u; varying vec4 c; void main(){ c = vec4(tint, a); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a > 0. ? max(size * u, 1.2) : 0.; }`;
const FRAG = `varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float g = smoothstep(1., .55, d); gl_FragColor = vec4(c.rgb, c.a * g); if (g < .01) discard;
#include <colorspace_fragment>
}`;
const glow = (vertexShader = VERT, uniforms = {}, fragmentShader = FRAG) => new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { u: { value: 1 }, ...uniforms }, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
class Dots {
  constructor(n, mat = glow()) {
    const g = this.g = new T.BufferGeometry(), at = (k, s) => { const b = new T.BufferAttribute(new Float32Array(n * s), s); b.setUsage(T.DynamicDrawUsage); g.setAttribute(k, b); return b; };
    this.p = at('position', 3); this.s = at('size', 1); this.c = at('tint', 3); this.a = at('a', 1); this.n = n; this.i = 0;
    this.o = new T.Points(g, mat); this.o.frustumCulled = false;
  }
  put(x, y, z, size, color, a) { const i = this.i; if (i >= this.n) return; this.i++; this.p.setXYZ(i, x, y, z); this.s.setX(i, size); this.c.setXYZ(i, color.r, color.g, color.b); this.a.setX(i, a); }
  done() { this.g.setDrawRange(0, this.i); this.i = 0; for (const b of [this.p, this.s, this.c, this.a]) b.needsUpdate = true; }
}
class Wires {
  constructor(n) { const g = this.g = new T.BufferGeometry(); this.p = new T.BufferAttribute(new Float32Array(n * 6), 3); this.c = new T.BufferAttribute(new Float32Array(n * 6), 3); g.setAttribute('position', this.p); g.setAttribute('color', this.c); this.n = n * 2; this.i = 0; this.o = new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); this.o.frustumCulled = false; }
  put(x, y, z, c, a) { if (this.i >= this.n) return; this.p.setXYZ(this.i, x, y, z); this.c.setXYZ(this.i++, c.r * a, c.g * a, c.b * a); }
  done() { this.g.setDrawRange(0, this.i); this.i = 0; this.p.needsUpdate = this.c.needsUpdate = true; }
}
const base = (fov = 40) => ({ scene: new T.Scene(), cam: new T.PerspectiveCamera(fov, 1, .05, 9000), mats: [], labels: [], bloom: [.55, .5, .1], buttons: [], poke() {}, drag() {}, down() {}, up() {} });

// ---------- 응용소프트웨어: 전 세계 접속을 나눠 받는 서버망 ----------
const at = (lat, lon, r = 1) => { const a = lat * Math.PI / 180, o = lon * Math.PI / 180; return V(Math.cos(a) * Math.sin(o) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(o) * r); };
const HUBS = [['서울', 37.6, 127], ['도쿄', 35.7, 139.7], ['싱가포르', 1.3, 103.8], ['뭄바이', 19, 72.8], ['시드니', -33.9, 151.2], ['프랑크푸르트', 50.1, 8.7], ['런던', 51.5, -.1], ['스톡홀름', 59.3, 18], ['두바이', 25.2, 55.3], ['케이프타운', -33.9, 18.4], ['상파울루', -23.5, -46.6], ['버지니아', 38.9, -77.4], ['오리건', 45.5, -122.7], ['댈러스', 32.8, -96.8]];
const TOWNS = [[35.2, 129], [33.5, 126.5], [36.3, 127.4], [43, 141.3], [34.7, 135.5], [39.9, 116.4], [31.2, 121.5], [23.1, 113.3], [30.6, 104], [22.3, 114.2], [25, 121.5], [14.6, 121], [21, 105.8], [13.7, 100.5], [10.8, 106.7], [-6.2, 106.8], [3.1, 101.7], [28.6, 77.2], [13, 80.3], [22.6, 88.4], [23.8, 90.4], [24.9, 67], [35.7, 51.4], [41, 29], [55.8, 37.6], [59.9, 30.3], [50.5, 30.5], [52.2, 21], [52.5, 13.4], [48.9, 2.3], [40.4, -3.7], [41.9, 12.5], [38.7, -9.1], [30, 31.2], [6.5, 3.4], [-1.3, 36.8], [9, 38.7], [33.6, -7.6], [-26.2, 28], [-37.8, 145], [-27.5, 153], [-31.9, 115.9], [-36.8, 174.8], [40.7, -74], [42.4, -71], [25.8, -80.2], [41.9, -87.6], [34, -118.2], [37.8, -122.4], [49.3, -123.1], [43.7, -79.4], [39.7, -105], [19.4, -99.1], [4.7, -74], [-12, -77], [-33.4, -70.6], [-34.6, -58.4], [-22.9, -43.2], [-3.7, -38.5], [21.3, -157.9], [61.2, -149.9], [64.1, -21.9], [56, 92.9], [43.1, 131.9]].map(p => at(...p));
const planet = mini => {
  const d = base(mini ? 24 : 34), globe = new T.Group(); d.dot = .62; const waves = Array.from({ length: 6 }, () => new T.Vector4(0, 0, 0, 9)); let wi = 0;
  d.scene.add(globe); d.bloom = [.36, .5, .2];
  const bits = bytes(LAND), idx = []; for (let i = 0; i < DOTS; i++) if (bits[i >> 3] & 1 << (i & 7)) idx.push(i);
  const land = new Dots(idx.length, glow(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[6]; varying vec4 c;
    void main(){ vec3 n = normalize(position); float lift = 0., hot = 0.; for (int i = 0; i < 6; i++) { float t = w[i].w; if (t > 2.6) continue; float d = acos(clamp(dot(n, w[i].xyz), -1., 1.)) - t * .75; float r = exp(-d * d * 260.) * (1. - t / 2.6); lift += r * .075; hot += r; }
    vec4 p = modelViewMatrix * vec4(position * (1. + lift), 1.); vec3 v = normalize((modelViewMatrix * vec4(n, 0.)).xyz); float f = dot(v, normalize(-p.xyz)); c = vec4(mix(tint, vec3(1.), min(1., hot)), a * smoothstep(-.02, .5, f) + min(1., hot) * .8 * step(0., f)); gl_Position = projectionMatrix * p; gl_PointSize = size * u * (1. + hot * .9); }`, { w: { value: waves } }));
  idx.forEach(i => { const y = 1 - 2 * (i + .5) / DOTS, r = Math.sqrt(1 - y * y), lon = i * 137.50776405 * Math.PI / 180; land.put(Math.sin(lon) * r, y, Math.cos(lon) * r, mini ? 5.2 : 4.6, new T.Color(.42, .5, .78), .72); }); land.done();
  const ball = new T.Mesh(new T.SphereGeometry(.992, 64, 48), new T.ShaderMaterial({ vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec3 n; varying vec3 v; void main(){ float f = pow(1. - max(0., dot(n, v)), 3.2); gl_FragColor = vec4(vec3(.004,.006,.014) + vec3(.03,.12,.75) * f, 1.);
#include <colorspace_fragment>
}` }));
  const air = new T.Mesh(new T.SphereGeometry(1.16, 64, 48), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying vec3 n; varying vec3 v; void main(){ float f = pow(max(0., dot(n, v)), 4.) * 3.2; gl_FragColor = vec4(vec3(.05,.2,1.) * f, f); }' }));
  const cap = mini ? 260 : 1500, tail = mini ? 7 : 11, fly = new Dots(cap * tail + 900), beams = new Wires(HUBS.length * 5 + 200);
  globe.add(ball, land.o, fly.o, beams.o); d.scene.add(air); d.mats = [land.o.material, fly.o.material];
  const hubs = HUBS.map(([name, la, lo]) => ({ name, n: at(la, lo), load: 0, down: 0, flash: 0 })); let reqs = [], sparks = [], flood = 0, wait = 0, served = 0, ms = 90, rate = 0, lost = null, lostT = 0;
  const choose = a => { let b = null, m = 1e9; for (const h of hubs) { if (h.down > 0) continue; const s = Math.acos(clamp(a.dot(h.n), -1, 1)) + h.load * .011; if (s < m) { m = s; b = h; } } return b; };
  const send = (r, a, h0) => { r.h = choose(a); if (!r.h) return false; const g = Math.acos(clamp(a.dot(r.h.n), -1, 1)); Object.assign(r, { a, h0, g, t: 0, up: Math.min(.42, .05 + g * .3), v: 1 / (.35 + g * .85) }); return true; };
  const spot = (r, t, o) => { const g = r.g, s = Math.sin(g); if (s < .001) o.copy(r.h.n); else o.copy(r.a).multiplyScalar(Math.sin((1 - t) * g) / s).addScaledVector(r.h.n, Math.sin(t * g) / s); return o.multiplyScalar(1.004 + r.h0 * (1 - t) ** 2 + r.up * Math.sin(Math.PI * t)); };
  const wave = n => { waves[wi].set(n.x, n.y, n.z, 0); wi = (wi + 1) % 6; };
  const kill = h => {
    if (!h || h.down > 0 || hubs.filter(x => x.down <= 0).length < 4) return; h.down = 9; h.load = 0; wave(h.n); lost = h; lostT = 0;
    for (let i = 0; i < 260; i++) { const v = V(rnd(1, -1), rnd(1, -1), rnd(1, -1)).normalize().multiplyScalar(rnd(.5, .08)).addScaledVector(h.n, rnd(.75, .1)); sparks.push({ p: h.n.clone().multiplyScalar(1.02), v, t: rnd(1.5, .5) }); }
    const q = V(); for (const r of reqs) if (r.h === h) { spot(r, r.t, q); const l = q.length(); send(r, q.clone().normalize(), l - 1.004); }
  };
  let lon = -2.05, lat = .42, vl = mini ? .1 : .05, vt = 0, hold = false, zoom = 1; const tmp = V();
  d.step = dt => {
    const want = (mini ? 55 : 190) * (flood > 0 ? 5.5 : 1); flood -= dt; rate += (want - rate) * soft(dt, 2.5); wait += rate * dt;
    while (wait > 1) { wait--; if (reqs.length >= cap) { wait = 0; break; } const t = TOWNS[Math.random() * TOWNS.length | 0], r = {}; if (send(r, t.clone().add(V(rnd(.05, -.05), rnd(.05, -.05), rnd(.05, -.05))).normalize(), 0)) reqs.push(r); }
    for (const h of hubs) { h.load *= Math.exp(-dt * .9); h.flash *= Math.exp(-dt * 5); if (h.down > 0) { h.down -= dt; if (h.down <= 0) wave(h.n); } }
    reqs = reqs.filter(r => { r.t += dt * r.v; if (r.t < 1) return true; r.h.load++; r.h.flash = 1; served++; ms += ((r.g * 6371 / 200 * 2 + 12 + r.h.load * .25) - ms) * .006; return false; });
    sparks = sparks.filter(s => { s.t -= dt; s.p.addScaledVector(s.v, dt); s.v.multiplyScalar(Math.exp(-dt * 1.4)); return s.t > 0; });
    waves.forEach(w => { w.w += dt; }); if (lost) { lostT += dt; if (lostT > 4.5) lost = null; }
    for (const r of reqs) for (let k = 0; k < tail; k++) { const t = r.t - k * .016 * (1 + r.v * .4); if (t < 0) break; spot(r, t, tmp); const f = 1 - k / tail; fly.put(tmp.x, tmp.y, tmp.z, (k ? 4.2 * f + 1 : 6.6) * (mini ? 1.5 : 1), k ? BLUE : WHITE, (k ? f * .6 : .9)); }
    for (const s of sparks) fly.put(s.p.x, s.p.y, s.p.z, 5, WHITE, Math.min(1, s.t * 1.6));
    for (const h of hubs) { const L = .05 + Math.min(.55, h.load * .0065), on = h.down <= 0; if (on) for (let k = 0; k < 4; k++) { const o = (k - 1.5) * .0035; beams.put(h.n.x + o, h.n.y, h.n.z - o, WHITE, .75 + h.flash * .25); beams.put(h.n.x * (1 + L) + o, h.n.y * (1 + L), h.n.z * (1 + L) - o, BLUE, .5); } fly.put(h.n.x * 1.006, h.n.y * 1.006, h.n.z * 1.006, on ? 10 + h.flash * 4 : 7, on ? WHITE : BLUE, on ? 1 : .5 + .4 * Math.sin(h.down * 9)); }
    fly.done(); beams.done();
    if (!hold) { lon += (vl) * dt; vl += ((mini ? .1 : .05) - vl) * soft(dt, 1.2); lat += vt * dt; vt *= Math.exp(-dt * 3); lat += (.38 - lat) * soft(dt, .25); }
    globe.rotation.set(lat, lon, 0);
    d.labels = lost ? [{ v: lost.n.clone().multiplyScalar(1.1).applyEuler(globe.rotation), text: `${lost.name} 멈춤, 다른 곳이 대신 받는 중`, a: Math.min(1, lostT * 5, (4.5 - lostT) * 2) }] : [];
  };
  d.view = (w, h) => { if (mini) { d.cam.position.set(0, .84, 1.62); d.cam.lookAt(0, .84, 0); return; } const n = Math.min(1, w / h * 1.02); d.cam.position.set(0, 0, 4.4 / n * zoom); d.cam.lookAt(0, 0, 0); };
  const near = (x, y) => { let b = null, m = .16; for (const h of hubs) { if (h.down > 0) continue; tmp.copy(h.n).applyEuler(globe.rotation); if (tmp.z < .1) continue; tmp.project(d.cam); const q = Math.hypot((tmp.x - x) * d.cam.aspect, tmp.y - y); if (q < m) { m = q; b = h; } } return b; };
  d.poke = (x, y) => { const h = near(x, y) || hubs.filter(h => h.down <= 0 && h.n.clone().applyEuler(globe.rotation).z > .25).sort((a, b) => b.load - a.load)[0]; kill(h); };
  d.down = () => { hold = true; vl = vt = 0; }; d.drag = (dx, dy, dt) => { lon += dx * 1.9; lat = clamp(lat + dy * 1.4, -1.1, 1.2); vl = clamp(dx * 1.9 / dt, -5, 5); vt = clamp(dy / dt, -2, 2); }; d.up = () => { hold = false; };
  d.buttons = [['서버 터뜨리기', () => d.poke(9, 9)], ['접속 폭주시키기', () => { flood = 7; }]];
  d.note = () => { const n = hubs.filter(h => h.down <= 0).length; return `서버 ${n}곳이 1초에 ${Math.round(rate * 1000).toLocaleString('ko')}건을 처리하는 모의 실험. 평균 응답 ${Math.round(ms)}ms`; };
  d.hint = '빛나는 점을 누르면 그 서버가 멈춥니다. 끌면 지구가 돕니다.'; return d;
};

// ---------- 데이터사이언스: 실제 별 관측 데이터 ----------
const SKY = (() => { let s; return () => s ||= (() => { const b = new DataView(bytes(STARS).buffer), n = b.byteLength / 10, r = []; for (let i = 0; i < n; i++) { const o = i * 10, ra = b.getUint16(o, true) / 65535 * 2 * Math.PI, de = b.getInt16(o + 2, true) / 32767 * Math.PI / 2, q = b.getUint16(o + 4, true), ly = q ? Math.exp(q / 5000) : 0; r.push({ dir: V(-Math.cos(de) * Math.sin(ra), Math.sin(de), -Math.cos(de) * Math.cos(ra)), ly, m: b.getInt16(o + 6, true) / 100, bv: b.getInt16(o + 8, true) / 100 + (i < BRIGHT ? 0 : rnd(.045, -.045)) }); } return r; })(); })();
const heat = bv => { const t = clamp((bv + .3) / 1.9, 0, 1), c = new T.Color(); return t < .35 ? c.lerpColors(new T.Color('#2a63ff'), new T.Color('#a9c4ff'), t / .35) : t < .55 ? c.lerpColors(new T.Color('#a9c4ff'), new T.Color('#ffffff'), (t - .35) / .2) : c.lerpColors(new T.Color('#ffffff'), new T.Color('#ff9a52'), (t - .55) / .45); };
const FIG = [['Ori', '오리온자리', ['베텔게우스', '리겔', '벨라트릭스', '알닐람', '사이프']], ['UMa', '북두칠성', ['두베', '메라크', '알리오트', '알카이드']], ['Cas', '카시오페이아자리', ['카프', '셰다르', '감마별', '루크바', '세긴']]];
const stars = mini => {
  const d = base(44), S = SKY(), n = S.length; d.bloom = [.6, .6, .05]; const known = S.filter(s => s.ly).length;
  const g = new T.BufferGeometry(), F = (k, s, f) => { const a = new Float32Array(n * s); S.forEach((q, i) => { [].concat(f(q, i)).forEach((v, j) => { a[i * s + j] = v; }); }); g.setAttribute(k, new T.BufferAttribute(a, s)); };
  const abs = s => s.m - 5 * Math.log10((s.ly || 1500) / 32.6156);
  F('position', 3, s => s.dir.clone().multiplyScalar(s.ly || 1500).toArray()); F('tint', 3, s => heat(s.bv).toArray()); F('info', 4, (s, i) => [s.m, abs(s), s.ly ? 1 : 0, rnd()]); F('hr', 2, s => [clamp((s.bv + .35) / 2.35, 0, 1.03) * 2 - 1 + rnd(.012, -.012), 1 - (abs(s) + 8) / 24 * 2]);
  const mat = glow(`attribute vec3 tint; attribute vec4 info; attribute vec2 hr; uniform float u; uniform float away; uniform float m; uniform vec2 box; uniform float time; varying vec4 c;
    void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); float k = smoothstep(0., 1., clamp(m * 1.7 - info.w * .7, 0., 1.)); vec4 q = vec4(hr * box, -10., 1.); vec3 mid = mix(p.xyz, q.xyz, k); if (k > 0. && k < 1.) { float z = mix(max(-p.z, 10.), 10., k); mid = vec3(mix(p.xy / max(abs(p.z), 1.) * 10., q.xy, k) * z / 10., -z); mid.xy += vec2(sin(info.w * 40.), cos(info.w * 57.)) * sin(k * 3.1416) * 1.6 * z / 10.; }
    float sky = clamp((6.4 - info.x) / 7.6, 0., 1.); float out_ = clamp((7. - info.y) / 13., .12, 1.); float s = mix(sky * sky * 17. + 1.6, mix(out_ * out_ * 9. + 1.8, 3.4, k), max(away, k)); float seen = mix(step(info.x, 6.5) * (.25 + sky), (.35 + out_ * .65) * info.z, max(away, k));
    seen *= 1. + .25 * sin(time * (2. + info.w * 3.) + info.w * 90.) * (1. - k); c = vec4(tint, clamp(seen, 0., 1.)); gl_Position = projectionMatrix * vec4(mid, 1.); gl_PointSize = seen > .01 ? max(s * u, 1.3) : 0.; }`, { away: { value: 0 }, m: { value: 0 }, box: { value: new T.Vector2(1, 1) }, time: { value: 0 } });
  const pts = new T.Points(g, mat); pts.frustumCulled = false; const wire = new Wires(700); d.scene.add(pts, wire.o); d.mats = [mat];
  let f = 0, yaw = 0, pitch = 0, to = 0, m = 0, mto = 0, t = 0, idle = 0, hold = false, mode = 0; d.dot = 1.5; let auto = true, drift = 0; const pivot = V(), look = V(), P = V(), up = V(0, 1, 0), home = V();
  const aim = () => { const s = [...new Set(LINES[FIG[f][0]])].map(i => S[i]); P.set(0, 0, 0); s.forEach(q => P.add(q.dir)); P.normalize(); const l = s.map(q => q.ly).sort((a, b) => a - b); home.copy(P).multiplyScalar(l[l.length >> 1] * 1.02); }; aim(); pivot.copy(home);
  const go = k => { mode = k; idle = 0; mto = k === 2 ? 1 : 0; to = k === 1 ? 1.25 : 0; if (k !== 1) pitch *= .5; };
  d.step = dt => {
    t += dt; idle += dt; mat.uniforms.time.value = t;
    if (mini) { yaw += dt * .12; m = 0; } else {
      if (auto && !hold && idle > [5, 9, 9][mode]) { if (mode === 2) { f = (f + 1) % FIG.length; aim(); } go((mode + 1) % 3); }
      if (!hold) { yaw += (to + (mode === 1 ? Math.sin(t * .25) * .12 : 0) - yaw) * soft(dt, 1.3); pitch += ((mode === 1 ? .22 : 0) - pitch) * soft(dt, 1.3); }
      m += clamp(mto - m, -dt / 2.4, dt / 2.4);
    }
    pivot.lerp(home, soft(dt, 2.2)); const away = clamp(Math.abs(yaw) * 1.6 + Math.abs(pitch) - .06, 0, 1); mat.uniforms.away.value = away; mat.uniforms.m.value = m;
    const back = pivot.clone().negate(), side = V().crossVectors(up, back).normalize(); back.applyAxisAngle(side, -pitch).applyAxisAngle(up, yaw); d.cam.position.copy(pivot).add(back); d.cam.up.copy(up); d.cam.lookAt(pivot);
    const show = 1 - clamp(m * 3, 0, 1); d.labels = [];
    if (show > 0) {
      FIG.concat(Object.keys(LINES).filter(k => !FIG.some(x => x[0] === k)).map(k => [k])).forEach(([k], j) => { const main = k === FIG[f][0], a = (main ? .95 : .16 * (1 - away)) * show; if (a < .01) return; const l = LINES[k], c = main ? BLUE : WHITE; for (let i = 0; i < l.length; i++) { const s = S[l[i]]; look.copy(s.dir).multiplyScalar(s.ly || 1500); wire.put(look.x, look.y, look.z, c, a); } });
      if (!mini) { if (away > .25) FIG[f][2].forEach(k => { const s = S[NAMES[k]]; d.labels.push({ v: s.dir.clone().multiplyScalar(s.ly), text: `${k} ${Math.round(s.ly)}광년`, a: (away - .25) * 1.3 * show }); }); if (away > .5) d.labels.push({ v: V(0, 0, 0), text: '지구', a: show * away, hot: 1 }); }
    }
    wire.done();
    if (m > .9) for (const [x, y, s] of [[-.95, .93, '밝고 뜨거움'], [.72, .93, '밝고 차가움'], [-.3, -.18, '별 대부분이 이 띠에서 일생을 보냅니다'], [.62, .52, '늙어서 부푼 별'], [-.8, -.55, '타고 남은 별']]) d.labels.push({ q: [x, y], text: s, a: (m - .9) * 10 });
    if (m > .9) d.labels.forEach(l => { if (l.q) { l.v = V(l.q[0] * mat.uniforms.box.value.x, l.q[1] * mat.uniforms.box.value.y, -10).applyMatrix4(d.cam.matrixWorld); } });
  };
  d.view = (w, h) => { const H = Math.tan(d.cam.fov * Math.PI / 360) * 10; mat.uniforms.box.value.set(H * Math.min(w / h * .8, .98), H * .76); d.cam.fov = mini ? 26 : w / h < .8 ? 58 : 40; };
  d.down = () => { hold = true; idle = 0; }; d.up = () => { hold = false; idle = -6; if (!mto) { mode = Math.abs(yaw) > .25 ? 1 : 0; to = mode ? yaw : 0; } };
  d.drag = (dx, dy) => { idle = 0; if (mto) return; yaw += dx * 2.6; to = yaw; pitch = clamp(pitch + dy * 1.4, -1.1, 1.1); };
  d.poke = () => { auto = true; go((mode + 1) % 3); };
  d.buttons = [['지구에서 보기', () => go(0)], ['옆에서 보기', () => go(1)], ['온도와 밝기로 정리', () => go(2)], ['다른 별자리', () => { f = (f + 1) % FIG.length; aim(); if (mode === 2) go(0); idle = 0; }]];
  d.active = () => mode;
  d.note = () => [`${FIG[f][1]}. 지구에서 올려다본 실제 밤하늘입니다`, `${FIG[f][1]}를 옆에서 보면 별들이 이만큼 떨어져 있습니다. 거리는 추정값입니다`, `별 ${known.toLocaleString('ko')}개를 온도와 밝기로 정리하자 별의 일생이 드러났습니다`][mode];
  d.hint = '옆으로 끌면 별자리가 흩어집니다.'; return d;
};

// ---------- 인공지능: 스스로 운전하는 신경망 ----------
const PAINT = new T.Color('#5b86ff');
const drive = mini => {
  const d = base(42); d.bloom = [.7, .55, .12]; let track = makeTrack(OVAL); const N = mini ? 14 : 56, sw = makeSwarm(track, N);
  const smart = () => { sw.reset(track); sw.cars.forEach((c, i) => { const b = BRAINS[i % 3], k = i < 3 ? 0 : .015 + i / N * .09; c.w = Float32Array.from(b, v => v + (Math.random() < .5 ? rnd(k, -k) * 2.4 : 0)); }); sw.scatter(); }; smart(); let taught = true;
  const LEN = mini ? 26 : 46, walls = new T.Group(), trails = new Wires(N * LEN + 400), pts = new Dots(1400), rays = new Wires(40);
  const part = (w, h, l, x, y, z, c, nose = 1) => { const g = new T.BoxGeometry(w, h, l), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getZ(i) > 0) { p.setX(i, p.getX(i) * nose); if (p.getY(i) > 0) p.setY(i, p.getY(i) * (nose < 1 ? .2 : 1)); } g.translate(x, y, z); g.setAttribute('color', new T.Float32BufferAttribute(Array.from({ length: p.count }, () => c).flat(), 3)); return g; },
    body = mergeGeometries([part(.3, .09, .62, 0, 0, 0, [.42, .42, .42], .72), part(.2, .07, .24, 0, .07, -.06, [.03, .03, .05], .8), part(.34, .025, .07, 0, .09, -.29, [.8, .8, .8]), ...[-1, 1].flatMap(s => [part(.06, .1, .15, s * .16, -.02, -.19, [.02, .02, .03]), part(.06, .1, .15, s * .13, -.02, .19, [.02, .02, .03]), part(.05, .03, .02, s * .08, .01, .31, [1, 1, 1]), part(.08, .03, .02, s * .09, .03, -.315, [1, 1, 1])])]), mesh = new T.InstancedMesh(body, new T.MeshBasicMaterial({ vertexColors: true }), N); mesh.frustumCulled = false;
  const grid = new Wires(120); for (let i = -30; i <= 30; i++) { for (const [a, b, c, e] of [[i, -30, i, 30], [-30, i, 30, i]]) { grid.put(a, -.02, b, BLUE, .1); grid.put(c, -.02, e, BLUE, .1); } } grid.done();
  d.scene.add(walls, trails.o, pts.o, rays.o, mesh, grid.o); d.mats = [pts.o.material]; d.scene.fog = new T.Fog('#0c0c0e', 14, 46);
  const wallMat = new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { flow: { value: 0 } }, vertexShader: 'attribute vec2 k; varying vec2 q; void main(){ q = k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: `uniform float flow; varying vec2 q; void main(){ float e = smoothstep(.86, 1., q.x); float p = pow(.5 + .5 * sin(q.y * .55 - flow * 5.), 14.); gl_FragColor = vec4(mix(vec3(.02,.12,.9), vec3(.7,.82,1.), e), .16 * (1. - q.x) + e * .95 + p * .35 * (1. - q.x));
#include <colorspace_fragment>
}` });
  const build = () => {
    walls.clear(); for (const side of [-1, 1]) { const v = [], k = [], n = track.n, q = i => { const j = (i + n) % n, a = track.dir[j] + side * Math.PI / 2; return [track.p[j][0] + Math.cos(a) * HALF, track.p[j][1] + Math.sin(a) * HALF]; };
      for (let i = 0; i < n; i++) { const [a, b] = q(i), [c, e] = q(i + 1); if (track.room((a + c) / 2, (b + e) / 2) > .09) continue; const H = .34, P = [[a, 0, b, 0, i], [c, 0, e, 0, i + 1], [c, H, e, 1, i + 1], [a, 0, b, 0, i], [c, H, e, 1, i + 1], [a, H, b, 1, i]]; P.forEach(([x, y, z, u, w]) => { v.push(x, y, z); k.push(u, w); }); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('k', new T.Float32BufferAttribute(k, 2)); const m = new T.Mesh(g, wallMat); m.frustumCulled = false; walls.add(m); }
  }; build();
  let hist = [], sparks = [], cars = null, t = 0, chase = false, draw = false, ink = [], warn = 0, fast = 0, pen = null, spin = 0, wasBest = 0; const eyeP = V(0, 14, 13), eyeL = V(0, 0, 0), M = new T.Object3D(), ray = new T.Raycaster(), floor = new T.Plane(V(0, 1, 0), 0);
  let acc = 0; const H = 1 / 60;
  const sync = () => { if (sw.cars !== cars) { cars = sw.cars; hist = cars.map(() => []); } };
  d.step = (dt, shot) => {
    if (taught && sw.gen > 1) smart(); sync(); t += dt; warn -= dt; if (!hold && !chase) spin += dt * .05; wallMat.uniforms.flow.value = t; acc += draw ? 0 : dt * (fast > 0 ? 9 : 1); fast -= dt; let guard = 0;
    while (acc > H && guard++ < 14) { acc -= H; sw.step(H);
      sync();
      if (guard % 2 || fast <= 0) cars.forEach((c, i) => { const h = hist[i]; if (c.on) h.push(c.x, c.y); else if (h.length) h.splice(0, 2); if (h.length > LEN * 2) h.splice(0, 2); });
      for (const c of sw.crashed) if (sparks.length < 900) for (let i = 0; i < 16; i++) { const a = rnd(6.28), v = rnd(4, .6); sparks.push({ x: c.x, y: .15, z: c.y, vx: Math.cos(a) * v + Math.cos(c.a) * c.v * .3, vy: rnd(4.5, 1), vz: Math.sin(a) * v + Math.sin(c.a) * c.v * .3, t: rnd(.8, .3) }); }
    } if (guard > 13) acc = 0;
    sparks = sparks.filter(s => { s.t -= dt; s.x += s.vx * dt; s.y = Math.max(.02, s.y + s.vy * dt); s.z += s.vz * dt; s.vy -= 11 * dt; return s.t > 0; });
    sparks.forEach(s => pts.put(s.x, s.y, s.z, 4.5, WHITE, Math.min(1, s.t * 3)));
    cars.forEach((c, i) => { const lead = c === sw.lead, h = hist[i], n = h.length / 2, k = lead ? 1 : .42; for (let j = 1; j < n; j++) { const a = j / n; trails.put(h[j * 2 - 2], .09, h[j * 2 - 1], lead ? WHITE : BLUE, a * a * k); trails.put(h[j * 2], .09, h[j * 2 + 1], lead ? WHITE : BLUE, a * a * k); } M.position.set(c.x, .14, c.y); M.rotation.set(0, Math.PI / 2 - c.a, 0); M.scale.setScalar(c.on ? (lead ? 1.3 : 1) * (mini ? 1.7 : 1) : .0001); M.updateMatrix(); mesh.setMatrixAt(i, M.matrix); mesh.setColorAt(i, lead ? WHITE : PAINT); if (lead && c.on) pts.put(c.x, .16, c.y, 20, BLUE, .3); });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; mesh.visible = !draw;
    d.bloom = chase && !draw ? [.32, .5, .3] : [.7, .55, .12]; const L = sw.lead; if (L?.on && !mini && !draw) RAYS.forEach((r, i) => { const s = L.eye[i] * SEE, x = L.x + Math.cos(L.a + r) * s, y = L.y + Math.sin(L.a + r) * s; rays.put(L.x, .15, L.y, WHITE, .5); rays.put(x, .15, y, WHITE, .06); pts.put(x, .15, y, 5, WHITE, .8); }); rays.done();
    if (draw) { ink.forEach((p, i) => { if (i) { trails.put(ink[i - 1][0], .05, ink[i - 1][1], WHITE, 1); trails.put(p[0], .05, p[1], WHITE, 1); } if (i % 2 === 0) pts.put(p[0], .05, p[1], 7, WHITE, .9); }); walls.visible = false; } else walls.visible = true;
    pts.done(); trails.done();
    const k = soft(dt, draw ? 5 : chase ? 3.2 : 2); let p, l; const far = d.far || 1;
    if (mini) { p = [L.x, 3.1, L.y + 3.4]; l = [L.x, 0, L.y + .1]; } else if (draw) { p = [0, 21 * far, .01]; l = [0, 0, 0]; } else if (chase && L) { const a = L.a; p = [L.x - Math.cos(a) * 3.1, 1.55, L.y - Math.sin(a) * 3.1]; l = [L.x + Math.cos(a) * 3, .1, L.y + Math.sin(a) * 3]; } else { const a = spin; p = [Math.sin(a) * 13.5 * far, 13.5 * far, Math.cos(a) * 13.5 * far]; l = [0, 0, 0]; }
    eyeP.lerp(V(...p), shot ? 1 : k); eyeL.lerp(V(...l), shot ? 1 : k * 1.15); d.cam.position.copy(eyeP); d.cam.up.set(0, draw ? 0 : 1, draw ? -1 : 0); d.cam.lookAt(eyeL);
    d.labels = L?.on && !draw && !mini && !chase ? [{ v: V(L.x, .9, L.y), text: `선두`, a: .9 }] : [];
  };
  let hold = false; d.view = (w, h) => { d.far = Math.max(1.12, 1.5 / (w / h)); };
  const hit = (x, y) => { ray.setFromCamera(new T.Vector2(x, y), d.cam); const q = V(); return ray.ray.intersectPlane(floor, q) ? [q.x, q.z] : null; };
  d.wantsDraw = () => draw;
  d.down = (x, y) => { if (draw) { const p = hit(x, y); ink = p ? [p] : []; } else hold = true; };
  d.drag = (dx, dy, dt, x, y) => { if (draw) { const p = hit(x, y), l = ink.at(-1); if (p && (!l || Math.hypot(p[0] - l[0], p[1] - l[1]) > .18)) ink.push(p); } else if (!chase) spin -= dx * 1.6; };
  const start = () => { build(); cars = null; draw = false; ink = []; };
  d.up = () => { hold = false; if (!draw || ink.length < 2) return; const n = makeTrack(ink); if (!n) { warn = 3; ink = []; return; } track = n; if (taught) smart(); else sw.keep(track); start(); };
  d.buttons = [['내 트랙 그리기', () => { draw = !draw; ink = []; if (draw && innerWidth < 900) d.scroll?.(); }], ['운전석에서 보기', () => { chase = !chase; draw = false; }], ['백지에서 다시 배우기', () => { taught = false; sw.reset(track); cars = null; draw = false; }], ['빨리 감기', () => { fast = 4; }]];
  d.on = i => [draw, chase, !taught && sw.gen < 2, fast > 0][i];
  d.note = () => warn > 0 ? '조금 더 크게, 한 바퀴를 이어서 그려 주세요' : draw ? '화면에 한 바퀴를 그려 보세요. 손을 떼면 바로 달립니다' : taught ? `미리 학습한 신경망이 ${track === d.first ? '' : '처음 보는 '}트랙을 달립니다${sw.lap ? `. 한 바퀴 ${sw.lap.toFixed(1)}초` : ''}` : `${sw.gen}세대, ${sw.live}대가 달리는 중. ${sw.lap ? `가장 빠른 한 바퀴 ${sw.lap.toFixed(1)}초` : `가장 멀리 간 차 ${Math.round(sw.best * 100)}%`}`;
  d.first = track; d.hint = '일곱 방향의 거리만 보고 신경망이 핸들과 속도를 정합니다.'; return d;
};

// ---------- 화면 관리: 큰 화면은 하나씩, 작은 화면은 가볍게 ----------
const KIND = { applied: planet, data: stars, ai: drive }; let big, small, all = [], raf = 0, prev = 0, tick = 0;
const makeBig = () => { const r = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); r.setPixelRatio(1); const c = new EffectComposer(r); c.addPass(new RenderPass(new T.Scene(), new T.Camera())); c.addPass(new UnrealBloomPass(new T.Vector2(2, 2), .6, .5, .1)); c.addPass(new OutputPass()); return { r, c, w: 0, h: 0 }; };
const paint = d => {
  const { w, h, s, full, run, cv } = d; if (!w) return; const W = cv.width, H = cv.height, cam = run.cam; run.view(w, h); cam.aspect = w / h;
  const shift = d.shift(); if (shift) cam.setViewOffset(W, H, -W * shift[0], -H * shift[1], W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); run.mats.forEach(m => { m.uniforms.u.value = s * (d.mini ? Math.max(.4, h / 190) * (run.dot || 1) : Math.sqrt(Math.min(h, w * 1.3) / 800)); });
  run.scene.background = d.bg; const ctx = cv.getContext('2d');
  if (full) { big ||= makeBig(); if (big.w !== W || big.h !== H) { big.r.setSize(W, H, false); big.c.setSize(W, H); big.w = W; big.h = H; } const [a, b] = big.c.passes; a.scene = run.scene; a.camera = cam; [b.strength, b.radius, b.threshold] = run.bloom; big.c.render(); ctx.drawImage(big.r.domElement, 0, 0); }
  else { small ||= new T.WebGLRenderer({ antialias: true }); const e = small.domElement; if (e.width < W || e.height < H) small.setSize(Math.max(e.width, W), Math.max(e.height, H), false); small.setViewport(0, 0, W, H); small.setScissor(0, 0, W, H); small.setScissorTest(true); small.render(run.scene, cam); ctx.drawImage(e, 0, e.height - H, W, H, 0, 0, W, H); }
  if (d.tags) { const v = V(); run.labels.forEach((l, i) => { const e = d.tags.children[i] || d.tags.appendChild(document.createElement('span')); v.copy(l.v).project(cam); const ok = v.z < 1 && Math.abs(v.x) < .97 && Math.abs(v.y) < .95; if (e.textContent !== l.text) e.textContent = l.text; const x = Math.min((v.x + 1) / 2 * w + 12, w - e.offsetWidth - 10); e.style.transform = `translate(${x}px,${(1 - v.y) / 2 * h}px)`; e.style.opacity = ok ? clamp(l.a, 0, 1) : 0; }); for (let i = run.labels.length; i < d.tags.children.length; i++) d.tags.children[i].style.opacity = 0; }
};
const tell = d => { if (!d.note) return; const t = d.run.note(); if (d.note.textContent !== t) d.note.textContent = t; d.btns.forEach((b, i) => { const v = d.run.on ? d.run.on(i) : d.run.active ? i < 3 && d.run.active() === i : null; if (v !== null) b.setAttribute('aria-pressed', v); }); if (d.run.wantsDraw) d.el.classList.toggle('drawing', d.run.wantsDraw()); };
const live = () => { const v = all.filter(d => d.seen && d.w && d.el.isConnected), f = v.filter(d => d.full).sort((a, b) => b.ratio - a.ratio)[0]; return v.filter(d => !d.full || d === f); };
const loop = t => { raf = 0; const on = live(); if (!on.length || document.hidden) { prev = 0; return; } const dt = Math.min(.05, prev ? (t - prev) / 1000 : .016); prev = t; tick += dt; on.forEach(d => { d.run.step(dt); paint(d); }); if (tick > .2) { tick = 0; on.forEach(tell); } raf = requestAnimationFrame(loop); };
const wake = () => { if (!raf && !calm.matches) { prev = 0; raf = requestAnimationFrame(loop); } };
const settle = (d, sec = 3) => { if (!d.w) return; for (let i = 0; i < sec * 25; i++) d.run.step(.04, true); paint(d); tell(d); }; // 움직임을 줄인 기기: 결과 장면만 보여 줍니다
const fit = d => { const w = d.el.clientWidth, h = d.el.clientHeight; if (!w || !h) return; const s = d.s = Math.min(devicePixelRatio || 1, d.full ? Math.min(2, Math.sqrt(2.6e6 / (w * h))) : 2); d.w = w; d.h = h; d.cv.width = Math.round(w * s); d.cv.height = Math.round(h * s); if (calm.matches) settle(d); else if (d.seen) { d.run.step(.001, true); paint(d); } };
const eye = new IntersectionObserver(es => { es.forEach(e => { const d = all.find(x => x.el === e.target); if (d) { d.seen = e.isIntersecting; d.ratio = e.intersectionRatio; } }); wake(); }, { threshold: [0, .15, .3, .45, .6, .75, .9] });
const size = new ResizeObserver(es => { es.forEach(e => { const d = all.find(x => x.el === e.target); if (d) fit(d); }); wake(); });
document.addEventListener('visibilitychange', wake);
const hands = d => {
  let p = null, moved = 0; const xy = e => { const r = d.el.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; }, after = () => { if (calm.matches) settle(d, 1.2); wake(); };
  d.el.addEventListener('pointerdown', e => { if (e.button) return; p = { x: e.clientX, y: e.clientY, t: performance.now() }; moved = 0; d.el.setPointerCapture(e.pointerId); d.run.down(...xy(e)); });
  d.el.addEventListener('pointermove', e => { if (!p) return; const now = performance.now(), dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.hypot(dx, dy); if (moved > 8) d.box.classList.add('play'); d.run.drag(dx / d.h * 1.1, dy / d.h * 1.1, Math.max(.008, (now - p.t) / 1000), ...xy(e)); p = { x: e.clientX, y: e.clientY, t: now }; if (calm.matches) { d.run.step(.001, true); paint(d); } });
  const end = e => { if (!p) return; p = null; d.run.up(); if (e.type === 'pointerup' && moved < 8) d.run.poke(...xy(e)); after(); tell(d); }; d.el.addEventListener('pointerup', end); d.el.addEventListener('pointercancel', end);
  d.btns = d.run.buttons.map(([t, f]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => { d.box.classList.add('play'); f(); after(); tell(d); }; return b; }); d.box.querySelector('.ctl').replaceChildren(...d.btns);
};
const scan = () => {
  eye.disconnect(); size.disconnect(); all.forEach(d => d.run.scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }));
  all = [...document.querySelectorAll('[data-demo]')].map(el => {
    const full = el.dataset.size === 'full', run = KIND[el.dataset.demo](!full && el.dataset.size === 'mini'), cv = document.createElement('canvas'), box = el.closest('.stage'), d = { el, cv, run, full, box, mini: el.dataset.size === 'mini', btns: [], seen: false, ratio: 0, bg: new T.Color(getComputedStyle(el).getPropertyValue('--bg').trim() || '#0c0c0e') };
    if (run.scene.fog) run.scene.fog.color = d.bg; cv.setAttribute('aria-hidden', 'true'); el.replaceChildren(cv); run.scroll = () => el.scrollIntoView({ block: 'start', behavior: 'smooth' }); d.shift = () => full && d.w > 900 ? [.215, -.02] : null;
    if (full) { d.tags = document.createElement('span'); d.tags.className = 'marks'; d.tags.setAttribute('aria-hidden', 'true'); el.append(d.tags); d.note = box.querySelector('.note'); box.querySelector('.hint').textContent = run.hint; hands(d); tell(d); }
    return d;
  });
  all.forEach(d => { eye.observe(d.el); size.observe(d.el); });
};
window.LAB = { scan, wake };
