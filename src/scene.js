// 세 전공을 뜻하는 입체 조형: 블록(응용소프트웨어), 층(데이터사이언스), 매듭(인공지능).
// 거리 함수를 WebGL 셰이더로 그립니다. 캔버스는 하나뿐이고, 지금 보이는 .obj 자리로 옮겨 다닙니다.
const FRAG = `precision highp float;
uniform vec2 R;uniform float T,K;uniform vec4 A,B,C;uniform vec2 V;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 qa,qb,qc;
float blocks(vec3 p){p.xz*=r2(T*.31+.6);p.xy*=r2(.42);p=abs(p)-(.385+.035*sin(T*.9));vec3 q=abs(p)-.235;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.105;}
float layers(vec3 p){p.xy*=r2(.38);p.yz*=r2(.24);float h=.235,i=clamp(floor(p.y/h+.5),-3.,3.);float d=9.;
 for(int k=-1;k<2;k++){float j=clamp(i+float(k),-3.,3.);float y=j*h;float w=sqrt(max(.06,.86-y*y))*(.93+.07*sin(T*1.3+j*.9));vec2 q=vec2(length(p.xz-vec2(sin(T*.8+j*.55),cos(T*.7+j*.55))*.05)-w,abs(p.y-y)-.05);d=min(d,length(max(q+.045,0.))+min(max(q.x,q.y)+.045,0.)-.045);}return d;}
float knot(vec3 p){p.yz*=r2(1.05);p.xy*=r2(T*.33);float a=atan(p.y,p.x);vec2 q=vec2(length(p.xy)-.68,p.z);q*=r2(a*1.5);q.x=abs(q.x)-.27;return (length(q)-.185)*.56;}
vec2 sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;float m=h*h*.25;float n=m*2.;return a<b?vec2(a-m*k,n):vec2(b-m*k,1.-n);}
vec4 map(vec3 p){
 float a=A.w>.02?blocks((p-A.xyz)/A.w)*A.w:9.,b=B.w>.02?layers((p-B.xyz)/B.w)*B.w:9.,c=C.w>.02?knot((p-C.xyz)/C.w)*C.w:9.;
 vec3 ca=vec3(.02,.17,.98),cb=vec3(.30,.76,1.),cc=vec3(1.,.20,.03);
 vec2 s=sm(a,b,K);vec3 col=mix(ca,cb,s.y);vec2 u=sm(s.x,c,K);return vec4(mix(col,cc,u.y),u.x);}
float box(vec2 p,vec2 c,vec2 s,float b){vec2 q=abs(p-c)-s;return 1.-smoothstep(-b,b,max(q.x,q.y));}
vec3 env(vec3 d){float t=d.y*.5+.5;vec3 c=mix(vec3(.03,.05,.13),vec3(.20,.32,.62),t*t);
 if(d.y>.05){vec2 u=d.xz/d.y;c+=vec3(1.,.98,.95)*2.6*box(u,vec2(-.5,.35),vec2(.75,.42),.12);}
 if(d.x>.05){vec2 u=d.yz/d.x;c+=vec3(.55,.75,1.)*1.5*box(u,vec2(.1,.1),vec2(1.1,.22),.1);}
 if(d.x<-.05){vec2 u=d.yz/-d.x;c+=vec3(1.,.72,.55)*.7*box(u,vec2(-.2,.3),vec2(.8,.2),.12);}return c;}
void main(){vec2 uv=(gl_FragCoord.xy*2.-R)/min(R.x,R.y);
 vec3 ro=vec3(0.,0.,6.2),rd=normalize(vec3(uv,-3.6));
 mat2 rx=r2(V.x),ry=r2(V.y);ro.yz*=rx;rd.yz*=rx;ro.xz*=ry;rd.xz*=ry;
 float bb=dot(ro,rd),dd=bb*bb-dot(ro,ro)+3.8;if(dd<0.){gl_FragColor=vec4(0.);return;}dd=sqrt(dd);
 float t=-bb-dd,m=1e3,px=1.15/(min(R.x,R.y)*3.6)*2.;vec4 h=vec4(0.);bool hit=false;
 for(int i=0;i<110;i++){h=map(ro+rd*t);float e=h.w/(t*px);m=min(m,e);if(h.w<.0012*t*.4){hit=true;break;}t+=h.w*.88;if(t>dd-bb)break;}
 if(!hit&&m>1.){gl_FragColor=vec4(0.);return;}
 float al=hit?1.:clamp(1.-m,0.,1.);
 vec3 p=ro+rd*t;if(!hit){t=min(t,7.5);}
 vec2 e=vec2(.0018,-.0018);vec3 n=normalize(e.xyy*map(p+e.xyy).w+e.yyx*map(p+e.yyx).w+e.yxy*map(p+e.yxy).w+e.xxx*map(p+e.xxx).w);
 float ao=clamp(.35+.65*map(p+n*.12).w/.12,0.,1.)*clamp(.4+.6*map(p+n*.34).w/.34,0.,1.);
 vec3 L=normalize(vec3(-.45,.85,.6));float sh=1.;{float s=.05;for(int i=0;i<18;i++){float d=map(p+n*.01+L*s).w;sh=min(sh,9.*d/s);s+=clamp(d,.04,.22);if(sh<.02||s>2.6)break;}sh=clamp(sh,0.,1.);}
 float nl=max(dot(n,L),0.),nv=max(dot(n,-rd),0.);vec3 alb=h.xyz*h.xyz*.35+h.xyz*.65;
 vec3 c=alb*(nl*sh*vec3(1.55,1.5,1.42)+vec3(.30,.36,.52)*(.55+.45*n.y)*ao+vec3(.10,.16,.34)*max(n.x,0.)*ao);
 c+=alb*pow(1.-nv,2.5)*.55*ao; 
 float f=.04+.96*pow(1.-nv,5.);vec3 r=reflect(rd,n);c+=env(r)*(f*.9+.055)*mix(.35,1.,ao);
 vec3 H=normalize(L-rd);c+=vec3(1.)*pow(max(dot(n,H),0.),240.)*1.6*sh;
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));gl_FragColor=vec4(c*al,al);}`;
const POSE = { // 조각마다 [x, y, z, 크기], k는 녹아 붙는 정도
  apart: { A: [-.95, -.62, 0, .56], B: [.95, -.52, 0, .6], C: [0, .85, 0, .62], K: .02 },
  fusion: { A: [-.62, -.47, .1, .8], B: [.62, -.45, 0, .85], C: [0, .6, 0, .86], K: .45 },
  applied: { A: [0, 0, 0, 1.12], B: [1.5, -1.1, -1, 0], C: [0, 1.7, -1, 0], K: .06 },
  data: { A: [-1.5, -1, -1, 0], B: [0, 0, 0, 1.22], C: [0, 1.7, -1, 0], K: .06 },
  ai: { A: [-1.5, -1, -1, 0], B: [1.5, -1.1, -1, 0], C: [0, 0, 0, 1.2], K: .06 },
};
const SHAPE = (() => {
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const cv = document.createElement('canvas'), flat = p => [...p.A, ...p.B, ...p.C, p.K];
  cv.setAttribute('aria-hidden', 'true');
  let g, prog, u, ready = false, dead = false, host = null, raf = 0, q = 1, now = flat(POSE.apart), T = 1, prev = 0, slow = 0, n = 0, view = [0, 0], aim = [0, 0], seen = new Map();
  const make = () => {
    g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!g) return false;
    const par = g.getExtension('KHR_parallel_shader_compile'), sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); g.attachShader(prog, o); };
    prog = g.createProgram(); sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'); sh(g.FRAGMENT_SHADER, FRAG);
    g.bindAttribLocation(prog, 0, 'a'); g.linkProgram(prog);
    const wait = () => {
      if (par && !g.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) return setTimeout(wait, 60);
      if (!g.getProgramParameter(prog, g.LINK_STATUS)) { dead = true; return; }
      g.useProgram(prog); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
      u = Object.fromEntries(['R', 'T', 'K', 'A', 'B', 'C', 'V'].map(k => [k, g.getUniformLocation(prog, k)])); ready = true; wake();
    };
    wait(); return true;
  };
  const size = () => {
    if (!host) return; const w = host.clientWidth, h = host.clientHeight, cap = innerWidth < 821 ? 420e3 : 11e5;
    const s = Math.min(devicePixelRatio || 1, 2, Math.sqrt(cap / Math.max(1, w * h))) * q;
    cv.width = Math.max(2, w * s | 0); cv.height = Math.max(2, h * s | 0);
  };
  const paint = () => {
    g.viewport(0, 0, cv.width, cv.height); g.uniform2f(u.R, cv.width, cv.height); g.uniform1f(u.T, T); g.uniform1f(u.K, now[12]); g.uniform2fv(u.V, view);
    ['A', 'B', 'C'].forEach((k, i) => g.uniform4fv(u[k], now.slice(i * 4, i * 4 + 4))); g.drawArrays(g.TRIANGLES, 0, 3); host.classList.add('live');
  };
  const goal = () => flat(POSE[host.closest('[data-pose]')?.dataset.pose || 'fusion']);
  const frame = t => {
    raf = 0; if (!host || !ready || dead || document.hidden) { prev = 0; return; }
    const raw = prev ? t - prev : 16, dt = Math.min(raw, 50) / 1000; prev = t; T += dt;
    const to = goal(), e = 1 - Math.exp(-dt * 3.4);
    now = now.map((v, i) => v + (to[i] - v) * e); view = view.map((v, i) => v + (aim[i] - v) * (1 - Math.exp(-dt * 5)));
    paint();
    slow += raw; if (++n === 24) { // 느린 기기에서는 해상도를 낮추고, 그래도 느리면 정지 그림으로
      const avg = slow / n; slow = n = 0;
      if (avg > 26 && q > .62) { q = Math.max(.62, q * .8); size(); } else if (avg > 60) { dead = true; host.classList.remove('live'); cv.remove(); return; }
    }
    raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!host || !ready || dead) return;
    if (still.matches) { now = goal(); T = 1; paint(); return; }
    if (!raf) { prev = 0; slow = n = 0; raf = requestAnimationFrame(frame); }
  };
  const pick = () => {
    const best = [...seen].filter(([el, r]) => r > 0 && el.isConnected).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    if (best === host) return wake();
    host?.classList.remove('live'); host = best;
    if (!host || dead) return;
    if (!prog && !make()) { dead = true; return; }
    now = flat(POSE.apart); if (goal()[3] === 0 || goal()[7] === 0) now = goal().map((v, i) => i % 4 === 3 ? v * .4 : v); // 들어올 때 모이거나 커짐
    host.append(cv); size(); wake();
  };
  const io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting ? e.intersectionRatio + .001 : 0)); pick(); }, { threshold: [0, .1, .5] });
  const ro = new ResizeObserver(() => { size(); wake(); });
  document.addEventListener('visibilitychange', wake);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') aim = [(.5 - e.clientY / innerHeight) * .5, (.5 - e.clientX / innerWidth) * .9]; }, { passive: true });
  cv.addEventListener('webglcontextlost', () => { dead = true; host?.classList.remove('live'); });
  return { wake, scan: () => { io.disconnect(); ro.disconnect(); seen = new Map(); host = null; document.querySelectorAll('.obj').forEach(o => { io.observe(o); ro.observe(o); }); } };
})();
