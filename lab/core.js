// 체험 화면이 함께 쓰는 것: 빛점, 빛줄기, 장면 틀
import * as T from 'three';

export const calm = matchMedia('(prefers-reduced-motion:reduce)');
export const V = (x, y, z) => new T.Vector3(x, y, z), rnd = (a = 1, b = 0) => b + Math.random() * (a - b), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), soft = (dt, k) => 1 - Math.exp(-dt * k);
export const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const BLUE = new T.Color('#2f62ff'), WHITE = new T.Color('#ffffff');

// 부드러운 빛점. px는 화면 높이 900일 때의 지름
export const VERT = `attribute float size; attribute vec3 tint; attribute float a; uniform float u; varying vec4 c; void main(){ c = vec4(tint, a); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a > 0. ? max(size * u, 1.2) : 0.; }`;
export const FRAG = `varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float g = smoothstep(1., .55, d); gl_FragColor = vec4(c.rgb, c.a * g); if (g < .01) discard;
#include <colorspace_fragment>
}`;
export const glow = (vertexShader = VERT, uniforms = {}, fragmentShader = FRAG) => new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { u: { value: 1 }, ...uniforms }, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
export class Dots {
  constructor(n, mat = glow()) {
    const g = this.g = new T.BufferGeometry(), at = (k, s) => { const b = new T.BufferAttribute(new Float32Array(n * s), s); b.setUsage(T.DynamicDrawUsage); g.setAttribute(k, b); return b; };
    this.p = at('position', 3); this.s = at('size', 1); this.c = at('tint', 3); this.a = at('a', 1); this.n = n; this.i = 0;
    this.o = new T.Points(g, mat); this.o.frustumCulled = false;
  }
  put(x, y, z, size, color, a) { const i = this.i; if (i >= this.n) return; this.i++; this.p.setXYZ(i, x, y, z); this.s.setX(i, size); this.c.setXYZ(i, color.r, color.g, color.b); this.a.setX(i, a); }
  done() { const n = this.i; if (!n && !this.was) return; this.was = n; this.g.setDrawRange(0, n); this.i = 0; for (const b of [this.p, this.s, this.c, this.a]) { b.clearUpdateRanges(); b.addUpdateRange(0, n * b.itemSize); b.needsUpdate = true; } }
}
export class Wires {
  constructor(n) { const g = this.g = new T.BufferGeometry(); this.p = new T.BufferAttribute(new Float32Array(n * 6), 3); this.c = new T.BufferAttribute(new Float32Array(n * 6), 3); g.setAttribute('position', this.p); g.setAttribute('color', this.c); this.n = n * 2; this.i = 0; this.o = new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); this.o.frustumCulled = false; }
  put(x, y, z, c, a) { if (this.i >= this.n) return; this.p.setXYZ(this.i, x, y, z); this.c.setXYZ(this.i++, c.r * a, c.g * a, c.b * a); }
  done() { const n = this.i; if (!n && !this.was) return; this.was = n; this.g.setDrawRange(0, n); this.i = 0; for (const b of [this.p, this.c]) { b.clearUpdateRanges(); b.addUpdateRange(0, n * 3); b.needsUpdate = true; } }
}
export const base = (fov = 40) => ({ scene: new T.Scene(), cam: new T.PerspectiveCamera(fov, 1, .05, 9000), mats: [], labels: [], bloom: [.55, .5, .1], buttons: [], poke() {}, drag() {}, down() {}, up() {} });

// 손으로 돌려 보는 카메라
export const orbit = (d, r, y, tilt = .2, spin = .1, yaw = .4) => { let up = tilt, hold = false; d.down = () => { hold = true; }; d.up = () => { hold = false; }; d.drag = (dx, dy) => { yaw -= dx * 2; up = clamp(up + dy, -.6, 1.3); }; return dt => { if (!hold) yaw += dt * spin; const D = r * (d.far || 1); d.cam.position.set(Math.sin(yaw) * Math.cos(up) * D, y + Math.sin(up) * D, Math.cos(yaw) * Math.cos(up) * D); d.cam.lookAt(0, y, 0); }; };
export const lamp = d => { const a = new T.DirectionalLight('#fff', 2.1), b = new T.DirectionalLight('#3b6bff', 4); a.position.set(2, 4, 3); b.position.set(-3, 1, -3); d.scene.add(a, b, new T.HemisphereLight('#8ea6ff', '#10131f', .9)); };
export const wide = d => { d.view = (w, h) => { d.far = Math.max(1, 1.05 / (w / h)); }; };
// 모양에 색을 입혀 한 덩어리로 합칠 수 있게 합니다
export const paintGeo = (g, color) => { const c = new T.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
// 금속에 비칠 조명 스튜디오
const rooms = new WeakMap();
export const studio = r => {
  if (rooms.has(r)) return rooms.get(r);
  const s = new T.Scene(), add = (c, k, w, h, d, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) })); m.position.set(x, y, z); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: '#070a18', side: T.BackSide }))); add('#ffffff', 3.2, 7, .2, 2.4, 0, 8, 1); add('#3f6dff', 5, .3, 6, 9, -9, 3, -2); add('#3f6dff', 3.4, .3, 5, 9, 9, 3, -3); add('#cfdcff', 1.5, 8, 1.4, .2, 0, 3, 10); add('#1b3cff', .7, 16, .2, 16, 0, -7, 0);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .03).texture; p.dispose(); rooms.set(r, t); return t;
};

