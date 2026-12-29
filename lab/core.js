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
  done() { this.g.setDrawRange(0, this.i); this.i = 0; for (const b of [this.p, this.s, this.c, this.a]) b.needsUpdate = true; }
}
export class Wires {
  constructor(n) { const g = this.g = new T.BufferGeometry(); this.p = new T.BufferAttribute(new Float32Array(n * 6), 3); this.c = new T.BufferAttribute(new Float32Array(n * 6), 3); g.setAttribute('position', this.p); g.setAttribute('color', this.c); this.n = n * 2; this.i = 0; this.o = new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); this.o.frustumCulled = false; }
  put(x, y, z, c, a) { if (this.i >= this.n) return; this.p.setXYZ(this.i, x, y, z); this.c.setXYZ(this.i++, c.r * a, c.g * a, c.b * a); }
  done() { this.g.setDrawRange(0, this.i); this.i = 0; this.p.needsUpdate = this.c.needsUpdate = true; }
}
export const base = (fov = 40) => ({ scene: new T.Scene(), cam: new T.PerspectiveCamera(fov, 1, .05, 9000), mats: [], labels: [], bloom: [.55, .5, .1], buttons: [], poke() {}, drag() {}, down() {}, up() {} });

