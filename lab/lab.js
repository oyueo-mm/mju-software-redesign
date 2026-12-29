// 전공 체험 화면. three.js로 그립니다. 묶는 법: cd lab && npm i && npm run build (결과는 assets/lab.js)
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { DOTS, LAND } from './data.js';
import { calm, V, rnd, clamp, soft, bytes, BLUE, WHITE, glow, Dots, Wires, base } from './core.js';
import { subway } from './subway.js';
import { robot } from './robot.js';
import { dna, money, factory } from './wish.js';
import { rocket, drones, hole, galaxy, ink } from './wow.js';
import { battery, chain, taste, stock } from './more.js';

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

// ---------- 화면 관리: 큰 화면은 하나씩, 작은 화면은 가볍게 ----------
const KIND = { applied: planet, data: subway, ai: robot, dna, money, factory, battery, chain, taste, stock, rocket, drones, hole, galaxy, ink }; let big, small, all = [], raf = 0, prev = 0, tick = 0;
const makeBig = () => { const r = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; const c = new EffectComposer(r); c.addPass(new RenderPass(new T.Scene(), new T.Camera())); c.addPass(new UnrealBloomPass(new T.Vector2(2, 2), .6, .5, .1)); c.addPass(new OutputPass()); return { r, c, w: 0, h: 0 }; };
const paint = d => {
  const { w, h, s, full, run, cv } = d; if (!w) return; const W = cv.width, H = cv.height, cam = run.cam; run.view(w, h); cam.aspect = w / h;
  const shift = d.shift(); if (shift) cam.setViewOffset(W, H, -W * shift[0], -H * shift[1], W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); run.mats.forEach(m => { m.uniforms.u.value = s * (d.mini ? Math.max(.4, h / 190) * (run.dot || 1) : Math.sqrt(Math.min(h, w * 1.3) / 800)); });
  run.scene.background = d.bg; const ctx = cv.getContext('2d');
  if (full) { big ||= makeBig(); if (run.prep) { run.prep(big.r); run.prep = null; } if (big.w !== W || big.h !== H) { big.r.setSize(W, H, false); big.c.setSize(W, H); big.w = W; big.h = H; } const [a, b] = big.c.passes; a.scene = run.scene; a.camera = cam; [b.strength, b.radius, b.threshold] = run.bloom; big.c.render(); ctx.drawImage(big.r.domElement, 0, 0); }
  else { small ||= new T.WebGLRenderer({ antialias: true }); if (run.prep) { run.prep(small); run.prep = null; } const e = small.domElement; if (e.width < W || e.height < H) small.setSize(Math.max(e.width, W), Math.max(e.height, H), false); small.setViewport(0, 0, W, H); small.setScissor(0, 0, W, H); small.setScissorTest(true); small.render(run.scene, cam); ctx.drawImage(e, 0, e.height - H, W, H, 0, 0, W, H); }
  if (d.tags) { const v = V(); run.labels.forEach((l, i) => { const e = d.tags.children[i] || d.tags.appendChild(document.createElement('span')); v.copy(l.v).project(cam); const ok = v.z < 1 && Math.abs(v.x) < .97 && Math.abs(v.y) < .95; if (e.textContent !== l.text) e.textContent = l.text; const x = Math.min((v.x + 1) / 2 * w + 12, w - e.offsetWidth - 10); e.style.transform = `translate(${x}px,${(1 - v.y) / 2 * h}px)`; e.style.opacity = ok ? clamp(l.a, 0, 1) : 0; }); for (let i = run.labels.length; i < d.tags.children.length; i++) d.tags.children[i].style.opacity = 0; }
};
const tell = d => { if (!d.note) return; const t = d.run.note(); if (d.note.textContent !== t) d.note.textContent = t; d.btns.forEach((b, i) => { const v = d.run.on ? d.run.on(i) : d.run.active ? i < 3 && d.run.active() === i : null; if (v !== null && v !== undefined) b.setAttribute('aria-pressed', v); }); if (d.run.wantsDraw) d.el.classList.toggle('drawing', d.run.wantsDraw()); };
const live = () => { const v = all.filter(d => d.seen && d.w && d.el.isConnected), f = v.filter(d => d.full).sort((a, b) => b.ratio - a.ratio)[0]; return v.filter(d => !d.full || d === f); };
// 화면이 버거우면 해상도를 조금씩 낮춥니다
let heavy = 0, thin = 1; const pace = (on, dt) => { heavy = clamp(heavy + (dt > .024 ? dt : -dt * .6), 0, 3); if (heavy > 1.4 && thin > .5) { heavy = 0; thin = Math.max(.5, thin * .8); on.filter(d => d.full).forEach(fit); } };
const loop = t => { raf = 0; const on = live(); if (!on.length || document.hidden) { prev = 0; return; } const dt = Math.min(.05, prev ? (t - prev) / 1000 : .016); prev = t; tick += dt; on.forEach(d => { d.run.step(dt); paint(d); }); pace(on, dt); if (tick > .2) { tick = 0; on.forEach(tell); } raf = requestAnimationFrame(loop); };
const wake = () => { if (!raf && !calm.matches) { prev = 0; raf = requestAnimationFrame(loop); } };
const settle = (d, sec = 3) => { if (!d.w) return; if (d.run.prep) paint(d); for (let i = 0; i < sec * 25; i++) d.run.step(.04, true); paint(d); tell(d); }; // 움직임을 줄인 기기: 결과 장면만 보여 줍니다
const fit = d => { const w = d.el.clientWidth, h = d.el.clientHeight; if (!w || !h) return; const s = d.s = Math.min(devicePixelRatio || 1, d.full ? Math.min(2, Math.sqrt((d.run.px || 2.3e6) / (w * h))) * (d.full ? thin : 1) : 2); d.w = w; d.h = h; d.cv.width = Math.round(w * s); d.cv.height = Math.round(h * s); if (calm.matches) settle(d); else if (d.seen) { d.run.step(.001, true); paint(d); } };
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
  eye.disconnect(); size.disconnect(); all.forEach(d => { d.run.free?.(); d.run.scene.traverse(o => { o.geometry?.dispose(); [o.material].flat().forEach(m => m?.dispose?.()); }); });
  all = [...document.querySelectorAll('[data-demo]')].map(el => {
    const full = el.dataset.size === 'full', run = KIND[el.dataset.demo](!full && el.dataset.size === 'mini', !full), cv = document.createElement('canvas'), box = el.closest('.stage'), d = { el, cv, run, full, box, mini: el.dataset.size === 'mini', btns: [], seen: false, ratio: 0, bg: new T.Color(getComputedStyle(el).getPropertyValue('--bg').trim() || '#0c0c0e') };
    if (run.scene.fog) run.scene.fog.color = d.bg; cv.setAttribute('aria-hidden', 'true'); el.replaceChildren(cv); run.ready = () => { if (calm.matches) settle(d, 2); }; d.shift = () => full && d.w > 900 ? [.215, -.02] : null;
    if (full) { d.tags = document.createElement('span'); d.tags.className = 'marks'; d.tags.setAttribute('aria-hidden', 'true'); el.append(d.tags); d.note = box.querySelector('.note'); box.querySelector('.hint').textContent = run.hint; hands(d); tell(d); }
    return d;
  });
  all.forEach(d => { eye.observe(d.el); size.observe(d.el); });
};
window.LAB = { scan, wake };
