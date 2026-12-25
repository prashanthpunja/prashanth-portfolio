/* "Looking out": the photography museum above the clouds. One module, used by the flight (through its window) and by the minimal site.
   The light in the rooms was calculated beforehand (museum/lm); here we only add what moves: reflections, water, fire, clouds.
   openMuseum({door, home, sound, close}) walks someone in; door says how the page underneath gives way to the sky.
   openMuseum({list: true, home, walk, close}) opens the plain page with all photos first; walk(true or false) tells when someone goes in or comes back. */
import * as D from './data.js';
const { PH, ROOMS, FLOOR } = D;
/* upright screens get their own walk, square in front of each photo */
let KEYS, OUT, TEND, TALL; const route = () => { TALL = innerWidth / innerHeight < .9; KEYS = TALL ? D.KEYS_TALL : D.KEYS; OUT = TALL ? D.OUT_TALL : D.OUT; TEND = KEYS.at(-1)[0]; }; route();
/* the 3D library is only fetched when someone walks in; the plain page of photos does without it */
let T = null, HOME = true; const lib = async () => { if (!T) T = await import('../journey/three.module.min.js'); };
const BASE = new URL('./', import.meta.url).href, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ss = k => k * k * (3 - 2 * k), io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* a smooth path through keyed points: [seconds, x, forward, height, look x, look forward, look height, field of view, exposure] */
function along(K, t) {
  let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const P = j => K[clamp(j, 0, K.length - 1)], a = P(i), b = P(i + 1), d = b[0] - a[0], k = clamp((t - a[0]) / d), k2 = k * k, k3 = k2 * k, o = [];
  /* where two points share a value the path stands still there, so a photo stays centred while someone looks at it */
  const slope = (j, c) => { const p = P(j - 1), q = P(j), n = P(j + 1); return q[c] === n[c] || q[c] === p[c] ? 0 : (n[c] - p[c]) / Math.max(1e-6, n[0] - p[0]) * d; };
  for (let c = 1; c < 9; c++) o.push((2 * k3 - 3 * k2 + 1) * a[c] + (k3 - 2 * k2 + k) * slope(i, c) + (-2 * k3 + 3 * k2) * b[c] + (k3 - k2) * slope(i + 1, c));
  return o;
}

const VS = `varying vec2 a,b;varying vec3 w;attribute vec2 lmuv;void main(){a=uv;b=lmuv;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const BODY = {
  base: 'c=l;', tex: 'c=l/.8*un(texture2D(tx,(a-.5)*cr+.5).rgb);',
  title: 'vec4 p=texture2D(tx,a);c=l/.8*mix(vec3(.80,.77,.71),un(p.rgb),p.a);',
  emit: 'c=un(texture2D(tx,(a-.5)*cr+.5).rgb)*g;if(w.z<-8.05&&w.z>-19.1)c*=mix(1.,fl,.5);',
  floor: 'float f=.05+.62*pow(1.-max(V.y,0.),4.);vec2 o=(vec2(fb(w.xz*3.),fb(w.zx*3.+7.))-.5)*.006;c=l+rf(o,2.2+1.6*fb(w.xz*1.4),.0035)*f/ex;',
  water: 'vec2 q=w.xz*vec2(1.1,2.6);float d=.18;vec2 r=vec2(fb(q+vec2(d,0)+t*.10)-fb(q-vec2(d,0)+t*.10),fb(q+vec2(0,d)-t*.13)-fb(q-vec2(0,d)-t*.13));float f=.06+.94*pow(1.-max(V.y,0.),3.2);c=vec3(.004,.010,.018)+rf(r*vec2(.018,.05),.6,.0012)*clamp(f*1.25,0.,.92)/ex;',
  glass: 'float f=.045+.9*pow(1.-max(V.y,0.),5.);c=rf(vec2(0),.4,.0008)/ex;A=clamp(f,0.,1.);',
  sea: 'c=un(texture2D(tx,(a-.5)*3.+.5).rgb)*.95;',
  haze: 'float q=fb(w.xz*.16+vec2(t*.05,t*.09));A=smoothstep(.55,.85,q)*.32;c=vec3(.93,.96,1.)*.95;',
  sky: 'float y=-V.y;c=mix(vec3(.62,.77,.90),vec3(.075,.235,.52),smoothstep(-.02,.50,y));c=mix(c,vec3(.80,.89,.96),smoothstep(-.02,-.35,y));c/=ex;',
  puff: 'vec4 p=texture2D(tx,a);c=un(p.rgb)*.95/ex;A=p.a*g;',
  ink: 'vec4 p=texture2D(tx,a);c=vec3(.010,.017,.045);A=p.a;', amb: 'c=vec3(.94,.50,.13)*g;',
};
const FS = k => `precision highp float;varying vec2 a,b;varying vec3 w;uniform sampler2D lm,tx,rt;uniform float t,g,ml,ex,mir,fl;uniform vec2 res,cr;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.52+n(p*2.1)*.30+n(p*4.3)*.18;}
 vec3 tone(vec3 c){c*=ex;c=max(c,0.);float m=max(c.r,max(c.g,c.b)),s=.72;if(m>s){float q=1.-(1.-s)*(1.-s)/(m-s+1.-s);c*=q/m;c=mix(c,vec3(q),.18*(1.-1./(1.+(m-q))));}return pow(c,vec3(1./2.2));}
 vec3 un(vec3 c){return pow(c,vec3(2.2));}
 vec3 rf(vec2 o,float lod,float r){vec2 u=gl_FragCoord.xy/res+o;vec3 c=un(texture2D(rt,u,lod).rgb)*.4;c+=un(texture2D(rt,u+vec2(0.,r*2.),lod).rgb)*.18+un(texture2D(rt,u-vec2(0.,r*2.),lod).rgb)*.18+un(texture2D(rt,u+vec2(r,0.),lod).rgb)*.12+un(texture2D(rt,u-vec2(r,0.),lod).rgb)*.12;return c;}
 void main(){if(mir>.5&&w.y>-.002)discard;${k === 'base' || k === 'tex' || k === 'floor' ? 'if(cameraPosition.z>.6&&w.y>.1&&length(vec2(w.x/4.95,max(w.y-1.55,0.)/3.62))>1.02)discard;' : ''}vec3 V=normalize(cameraPosition-w),c;float A=1.;vec3 l=texture2D(lm,b).rgb;l=l*l*ml;if(w.z<-8.05&&w.z>-19.1)l*=fl;
 ${BODY[k]}
 vec3 z=tone(c)+(h(gl_FragCoord.xy+fract(t))-.5)/255.;gl_FragColor=vec4(z,A);}`;

const CSS = `:host{all:initial}*{box-sizing:border-box}
.h{position:fixed;inset:0;z-index:9500;font:400 16px/1.5 Inter,system-ui,sans-serif;color:#FBF7EC;-webkit-font-smoothing:antialiased;overflow:hidden}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;visibility:hidden}canvas.on{visibility:visible}
.sc{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;outline:0;display:none;scrollbar-width:none}.sc::-webkit-scrollbar{display:none}.in .sc{display:block}
button{font:500 14px/38px Inter,system-ui,sans-serif;height:38px;padding:0 17px;border:0;border-radius:99px;background:#FFFBF0;color:#16213E;cursor:pointer;box-shadow:0 6px 18px rgba(10,16,40,.22);white-space:nowrap}
button:focus-visible{outline:2px solid #FFFBF0;outline-offset:3px}@media (hover:hover){button:hover{background:#fff}}
.bar{position:absolute;left:clamp(14px,2.4vw,40px);right:clamp(14px,2.4vw,40px);top:18px;display:flex;justify-content:space-between;align-items:center;gap:10px;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .4s}.bar>*{pointer-events:auto}.in .bar{opacity:1;visibility:visible}
.rt{position:absolute;left:50%;transform:translateX(-50%);height:38px;line-height:38px;padding:0 17px;border-radius:99px;background:#FFFBF0;color:#16213E;font-size:14px;white-space:nowrap;box-shadow:0 6px 18px rgba(10,16,40,.22);pointer-events:none!important}
.pn{display:flex}.pn button{border-radius:0;padding:0 15px}.pn button:first-child{border-radius:99px 0 0 99px;border-right:1px solid #ddd3bd}.pn button:last-child{border-radius:0 99px 99px 0}.pn button:disabled{color:#8b8778;cursor:default}
.lo{position:absolute;left:clamp(14px,2.4vw,40px);right:clamp(14px,2.4vw,40px);bottom:max(20px,env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:center;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .4s}.lo>*{pointer-events:auto}.in .lo{opacity:1;visibility:visible}
.hint{position:absolute;left:50%;bottom:0;transform:translateX(-50%);height:38px;line-height:38px;padding:0 17px;border-radius:99px;background:#FFFBF0;color:#16213E;font-size:14px;white-space:nowrap;transition:opacity .5s;pointer-events:none!important}.hint.off{opacity:0}
.end{position:absolute;left:0;right:0;bottom:clamp(80px,17vh,170px);text-align:center;opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .5s,transform .5s,visibility .5s}.end.on{opacity:1;visibility:visible;transform:none}.end button{height:56px;line-height:56px;padding:0 34px;font-size:18px}
.wh{position:absolute;inset:0;background:#EAF2F8;opacity:0;visibility:hidden;pointer-events:none}
.wait{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 20px;border-radius:99px;background:#FFFBF0;color:#16213E;font-size:15px;opacity:0;transition:opacity .3s;pointer-events:none;white-space:nowrap}.wait.on{opacity:1}
h1,h2,.ls{outline:0}.pv .bar,.pv .lo{opacity:0;visibility:hidden}
/* one photo, up close */
.vw{position:absolute;inset:0;display:none;background:rgba(13,12,11,0);transition:background .35s}.vw.on{display:block}.vw.lit{background:rgba(13,12,11,.96)}
.vw img{position:absolute;display:block;object-fit:contain;transform-origin:0 0}
.cp{position:absolute;left:clamp(18px,3.4vw,56px);bottom:max(22px,env(safe-area-inset-bottom));right:clamp(18px,3.4vw,56px);display:flex;justify-content:space-between;align-items:flex-end;gap:20px;opacity:0;transition:opacity .3s .1s}.lit .cp{opacity:1}
.cp h2{margin:0;font:400 clamp(27px,2.8vw,40px)/1.08 'Cormorant Garamond',Georgia,serif;letter-spacing:-.01em}.cp p{margin:5px 0 0;color:#D9D2C3;font-size:16px}.cp .pn{flex:none}
.x{position:absolute;right:clamp(14px,2.4vw,40px);top:18px}
/* every photo as a plain list */
.ls{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;background:#FBF7EC;color:#16213E;display:none;padding:84px clamp(18px,5.6vw,92px) 90px}.ls.on{display:block}
.ls .kk{margin:0 0 10px;font-size:16px;color:#36425F}.ls .go{margin-top:26px;height:52px;line-height:52px;padding:0 28px;background:#16213E;color:#FFFBF0;font-size:16px;box-shadow:none}.ls .go:focus-visible{outline-color:#16213E}@media (hover:hover){.ls .go:hover{background:#2A3A66}}
.ls h1{margin:0;font:300 clamp(44px,6vw,92px)/1 'Cormorant Garamond',Georgia,serif;letter-spacing:-.022em}.ls h1 i{font:400 1.02em/1 'Pinyon Script',cursive;letter-spacing:0}.ls .ld{margin:16px 0 0;max-width:34em;font-size:clamp(16px,1.3vw,19px);line-height:1.6;color:#36425F}
.ls h2{margin:clamp(54px,8vh,90px) 0 6px;font:400 clamp(30px,3vw,44px)/1.05 'Cormorant Garamond',Georgia,serif}.ls h2+p{margin:0 0 24px;color:#36425F}
.gr{display:flex;flex-wrap:wrap;gap:26px 18px}.gr button{all:unset;box-sizing:border-box;cursor:pointer;flex:var(--r) 1 calc(var(--r)*230px);max-width:calc(var(--r)*400px)}.gr button:focus-visible{outline:2px solid #16213E;outline-offset:4px}.gr img{display:block;width:100%;aspect-ratio:var(--r);object-fit:cover;background:#DDD3BD}.gr b{display:block;margin-top:10px;font:500 16px/1.35 Inter,sans-serif}.gr span{display:block;font-size:15px;color:#4A5571}
.bar.dk{opacity:1;visibility:visible;z-index:2}.vw{z-index:3}.wh{z-index:4}.wait{z-index:5}
@media (max-width:760px){.rt{position:absolute;top:50px;height:34px;line-height:34px;font-size:13.5px}.bar button{padding:0 14px}.hint{font-size:13.5px;bottom:52px}.cp{flex-direction:column;align-items:flex-start;gap:14px}.gr button{flex:1 1 100%;max-width:none}.x{top:14px}.bar{top:14px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}`;

/* ---------- sound: soft, made here, only when asked for ---------- */
function ambience() {
  const C = self.AudioContext || self.webkitAudioContext; if (!C) return null;
  const ac = new C(), out = ac.createGain(), R = ac.sampleRate, buf = ac.createBuffer(2, R * 4, R); out.gain.value = 0; out.connect(ac.destination);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const noise = (f, q, type = 'bandpass') => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b); b.connect(g); g.connect(out); s.start(0, Math.random() * 4); return g; };
  const L = { room: noise(230, .5), fire: noise(210, .6), water: noise(720, .5), high: noise(460, .5), wind: noise(420, .45) }, pad = ac.createGain(); pad.gain.value = 0; pad.connect(out);
  [[146.8, .30], [220, .24], [293.7, .16], [440, .08]].forEach(([f, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(pad); o.start(); });
  const set = (p, v, s = .5) => p.setTargetAtTime(v, ac.currentTime, s), hit = (f, d, v, type = 'sine', to) => { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(1e-4, n + d); o.connect(g); g.connect(out); o.start(); o.stop(n + d); };
  const crack = v => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), n = ac.currentTime; s.buffer = buf; b.type = 'bandpass'; b.frequency.value = 900 + Math.random() * 3800; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(1e-4, n + .012 + Math.random() * .05); s.connect(b); b.connect(g); g.connect(out); s.start(n, Math.random() * 3.8, .08); };
  let step = 0, py = null, drip = 0;
  return { on(v) { if (v) ac.resume(); set(out.gain, v ? .9 : 0, .25); if (!v) setTimeout(() => out.gain.value < .02 && ac.suspend(), 1500); }, end() { set(out.gain, 0, .2); setTimeout(() => ac.close(), 1200); },
    tick(y, t) { const w = (a, b, s = 1.6) => 1 / (1 + Math.exp(-(y - a) / s * 3)) / (1 + Math.exp((y - b) / s * 3)), sky = Math.max(clamp((-3 - y) / 6), clamp((y - 62) / 5)), wv = .6 + .4 * Math.sin(t * 1.05 + Math.sin(t * .31) * 2), F = w(6, 20), Q = w(29, 43);
      set(L.room.gain, .035); set(L.fire.gain, F * (.16 + .06 * Math.sin(t * 1.9))); set(L.water.gain, Q * .06 * wv); set(L.high.gain, w(42, 55) * .05 * wv); set(L.wind.gain, sky * (.20 + .05 * Math.sin(t * 1.3))); set(pad.gain, w(54, 72, 2.4) * .16);
      if (F > .3 && Math.random() < .34) crack(.05 + Math.random() ** 3 * .30 * F); if (Q > .5 && t > drip) { if (drip) hit(900 + Math.random() * 700, .28, .03, 'sine', 1300 + Math.random() * 600); drip = t + 1 + Math.random() * 1.6; }
      if (py != null && y > -1 && y < 69) { step += Math.abs(y - py); if (step > .8) { step = 0; const wood = y > 30 && y < 42; hit(wood ? 150 : 88, .10, wood ? .10 : .07); } } py = y; } };
}

/* ---------- the building, loaded once and kept while the page is open ---------- */
let world = null;
function build() {
  if (world) return world;
  const mob = innerWidth < 760 || matchMedia('(pointer:coarse)').matches, size = mob ? 1024 : 2048;
  const cv = document.createElement('canvas'), R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); R.autoClear = false; R.outputColorSpace = T.LinearSRGBColorSpace;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, .04, 420), rt = new T.WebGLRenderTarget(8, 8, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, samples: 0 });
  const dummy = new T.DataTexture(new Uint8Array(4), 1, 1); dummy.needsUpdate = true;
  const U = { t: { value: 0 }, rt: { value: rt.texture }, res: { value: new T.Vector2() }, ex: { value: 1 }, mir: { value: 0 }, fl: { value: 1 } }, G = {}, noMir = [], cache = {};
  const il = new T.ImageBitmapLoader(); il.setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  /* pictures are unpacked off the main thread where the browser does that reliably, the usual way everywhere else */
  const bm = /Chrome\//.test(navigator.userAgent), plain = new T.TextureLoader(), set = t => { t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; R.initTexture(t); return t; };
  const tex = u => cache[u] || (cache[u] = new Promise((ok, no) => bm ? il.load(BASE + u, b => { const t = new T.Texture(b); t.flipY = false; ok(set(t)); }, 0, no) : plain.load(BASE + u, t => ok(set(t)), 0, no)));
  const M = (k, o = {}) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS(k), transparent: !!o.tr, depthWrite: !o.tr, side: T.DoubleSide, uniforms: { ...U, lm: { value: o.lm || dummy }, tx: { value: o.tx || dummy }, g: { value: o.g || 1 }, ml: { value: o.ml || 1 }, cr: { value: new T.Vector2(...(o.cr || [1, 1])) } } });
  async function group(g) {
    const [lm, b, j] = await Promise.all([tex(`lm/${size}/${g}.webp`), fetch(`${BASE}geo/${g}.bin`).then(r => r.arrayBuffer()), fetch(`${BASE}geo/${g}.json`).then(r => r.json())]);
    const ib = new T.InterleavedBuffer(new Int16Array(b), 8), iu = new T.InterleavedBuffer(new Uint16Array(b), 8), geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.InterleavedBufferAttribute(ib, 3, 0, true)); geo.setAttribute('uv', new T.InterleavedBufferAttribute(iu, 2, 4, true)); geo.setAttribute('lmuv', new T.InterleavedBufferAttribute(iu, 2, 6, true));
    const ms = await Promise.all(j.parts.map(async ([k, s, c, file, gain], i) => { geo.addGroup(s, c, i); const p = PH.find(p => file === `ph/${p.k}.webp`), q = p && p.w ? p.w / p.h / p.r : 1; return M(k, { lm, tx: file ? await tex(HOME ? file : file.replace('sign-6', 'sign-7')) : null, g: gain, ml: j.max, cr: q < 1 ? [q, 1] : [1, 1 / q] }); }));
    const m = new T.Mesh(geo, ms); m.scale.set(...j.half); m.position.set(...j.mid); m.frustumCulled = false; m.visible = false; S.add(m); G[g] = m;
  }
  const plane = (w, h, k, o, p, r) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), M(k, o)); m.geometry.setAttribute('lmuv', m.geometry.getAttribute('uv')); m.position.set(...p); m.rotation.set(...r); m.frustumCulled = false; S.add(m); noMir.push(m); return m; };
  const X = {}, near = [], far = [], deep = [];
  const sky = async () => {
    const s = new T.Mesh(new T.SphereGeometry(380, 24, 16), M('sky')); s.geometry.setAttribute('lmuv', s.geometry.getAttribute('uv')); s.frustumCulled = false; s.renderOrder = -10; s.material.depthWrite = false; S.add(s); X.sky = s;
    const c = await Promise.all([1, 2, 3].map(i => tex(`tx/cl${i}.webp`))); let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    const puff = (i, x, y, f, w, L) => { const t = c[i % 3], m = plane(w, w * t.image.height / t.image.width, 'puff', { tr: 1, tx: t }, [x, y, -f], [0, 0, 0]); m._x = x; m._v = .5 + rnd(); L.push(m); };
    /* a sea of cloud under and around the building; nothing is allowed to pass through it */
    for (let i = 0; i < 64; i++) { const a = rnd(), b = rnd(), f = -58 + b * 190, x = (a - .5) * 210; if (Math.abs(x) < 26 && f > -30 && f < 84) puff(i, x, -15 - rnd() * 4, f, 34 + rnd() * 16, near); else puff(i, x, -11.5 - rnd() * 6 + (Math.abs(x) > 60 ? rnd() * 7 : 0), f, 32 + rnd() * 26, near); }
    [[0, -34, 15, 96, 44], [1, 40, 22, 120, 52], [2, 92, 9, 60, 46], [0, -84, 12, 40, 44], [1, 10, 30, 170, 60]].forEach(q => puff(...q, near));
    [[0, -13.5, -3.4, -2, 17], [1, -13, -3.8, 12, 19], [2, -13.6, -3.4, 27, 18], [0, -13, -3.8, 42, 20], [1, 14, -3.4, 0, 18], [2, 14, -3.8, 18, 20], [0, 9.5, -4.6, -15, 13], [1, -9, -5, -16, 13]].forEach(q => puff(...q, near));
    [[0, -26, -4, 128, 66], [1, 24, 3, 124, 60], [2, 2, -13, 114, 74], [0, 36, -13, 108, 60], [1, -36, -14, 104, 60], [2, -6, 22, 132, 58], [0, 0, -20, 98, 60]].forEach(q => puff(...q, far));
  };
  const under = async () => {
    const t = await tex('ph/81.1.webp'); t.wrapS = t.wrapT = T.MirroredRepeatWrapping; t.needsUpdate = true;
    deep.push(plane(108, 62.77, 'sea', { tx: t }, [0, -6, -62.8], [-Math.PI / 2, 0, -Math.PI / 2]), plane(60, 70, 'haze', { tr: 1 }, [0, -3, -56], [-Math.PI / 2, 0, 0]), plane(60, 70, 'haze', { tr: 1 }, [3, -2.2, -56], [-Math.PI / 2, 0, .4]), plane(5.1, 10.2, 'glass', { tr: 1 }, [0, -.01, -48.1], [-Math.PI / 2, 0, 0]));
    deep.forEach((m, i) => m.renderOrder = i);
  };
  const SEE = { ext: [-99, -.6], ent: [-99, 12.5], r1: [-3, 23], r2: [8, 34], r3: [15, 46], r4: [26, 58], r5: [38, 75], bay: [50, 80] };
  let dpr = 1, asp = 1, slow = 0, lastN = 0;
  function resize(q) { if (q) dpr = q; const w = innerWidth, h = innerHeight; asp = w / h; R.setPixelRatio(dpr); R.setSize(w, h, false); rt.setSize(Math.round(w * dpr / 2), Math.round(h * dpr / 2)); U.res.value.set(w * dpr, h * dpr); cam.aspect = asp; }
  resize(Math.min(devicePixelRatio || 1, mob ? 1.5 : 1.75));
  const FIT = new T.Matrix4(), pos = new T.Vector3(), look = new T.Vector3();
  let want = 0;
  function draw(v, time, yaw = 0, pitch = 0, win = null) {
    if (want) { resize(want); want = 0; }
    pos.set(v[0], v[2], -v[1]); look.set(v[3], v[5], -v[4]); cam.position.copy(pos); cam.up.set(0, 1, 0); cam.lookAt(look); cam.rotateY(yaw); cam.rotateX(pitch);
    cam.fov = TALL ? v[6] : asp >= 1.2 ? v[6] : mix(v[6], Math.min(88, v[6] * 1.42), clamp((1.2 - asp) / .7)); cam.updateProjectionMatrix(); if (win) cam.projectionMatrix.premultiply(FIT.makeScale(win[0], win[0], 1).setPosition(win[1], win[2], 0)); cam.updateMatrixWorld();
    const y = v[1], out = y < -.6, N = x => Math.sin(x * 7.1) * .5 + Math.sin(x * 12.7 + 1) * .3 + Math.sin(x * 23.3 + 2) * .2;
    U.t.value = time; U.ex.value = v[7]; U.fl.value = still ? 1 : 1 + .13 * N(time);
    for (const g in SEE) if (G[g]) G[g].visible = y > SEE[g][0] && y < SEE[g][1];
    if (X.sky) { X.sky.visible = y < 12 || y > 50; X.sky.position.copy(cam.position); }
    const bb = (L, on) => L.forEach(m => { m.visible = on; if (on) { m.quaternion.copy(cam.quaternion); m.position.x = m._x + (still ? 0 : Math.sin(time * .05 * m._v) * 5); } });
    bb(near, y < 4); bb(far, y > 50); deep.forEach(m => m.visible = y > 26 && y < 58); if (X.intro) X.intro.visible = y < 9; if (X.front) X.front.visible = out;
    if (!out) { const s = noMir.map(m => m.visible), sk = X.sky && X.sky.visible; noMir.forEach(m => m.visible = false); if (X.sky) X.sky.visible = false; U.mir.value = 1; U.rt.value = dummy; S.scale.y = -1; S.updateMatrixWorld(true); R.setRenderTarget(rt); R.setClearColor(y > 60 ? 0xbcd6ea : 0x05070c, 1); R.clear(); R.render(S, cam); S.scale.y = 1; S.updateMatrixWorld(true); U.mir.value = 0; U.rt.value = rt.texture; noMir.forEach((m, i) => m.visible = s[i]); if (X.sky) X.sky.visible = sk; }
    R.setRenderTarget(null); R.clear(); R.render(S, cam);
    const n = performance.now(), d = n - lastN; lastN = n; if (d < 400) { slow = slow * .95 + (d > 34 ? 1 : 0) * .05; if (slow > .8 && dpr > .8) { slow = 0; want = Math.max(.8, dpr * .78); } }
  }
  /* the parts of the walls that can be tapped */
  const two = new T.MeshBasicMaterial({ side: T.DoubleSide }), hits = PH.filter(p => p.c).map(p => { const m = new T.Mesh(new T.PlaneGeometry(p.w, p.h), two), u = new T.Vector3(p.u[0], 0, -p.u[1]), z = new T.Vector3().crossVectors(u, new T.Vector3(0, 1, 0)); m.position.set(p.c[0], p.c[2], -p.c[1]).addScaledVector(z, .07); m.matrixAutoUpdate = true; m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u, new T.Vector3(0, 1, 0), z)); m.updateMatrixWorld(true); m._p = p; return m; });
  { const m = new T.Mesh(new T.PlaneGeometry(FLOOR.w, FLOOR.h), two); m.rotation.x = -Math.PI / 2; m.position.set(0, .01, -FLOOR.y); m.updateMatrixWorld(true); m._p = PH.find(p => p.k === FLOOR.k); hits.push(m); }
  const ray = new T.Raycaster(), q = new T.Vector2();
  function pick(x, y) { q.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(q, cam); const f = pos.z, h = ray.intersectObjects(hits, false).filter(i => i.object._p.m - 1 === ROOMS.findIndex(r => -f < r.to))[0]; return h ? h.object : null; }
  function rect(o) { const g = o.geometry.getAttribute('position'), v = new T.Vector3(); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < 4; i++) { v.fromBufferAttribute(g, i).applyMatrix4(o.matrixWorld).project(cam); const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); } return { x: a, y: b, w: c - a, h: d - b }; }
  /* first what is seen from the window, then room after room */
  const ready = {}, mark = g => { ready[g] = 1; };
  const first = (async () => { await Promise.all([sky(), group('ext'), group('ent').then(() => mark('ent'))]); const it = await tex('tx/intro.webp'); X.intro = plane(3.5, 1.318, 'ink', { tr: 1, tx: it }, [-1.35, 1.9, -7.98], [0, 0, 0]); X.front = plane(5, 1.4, 'ink', { tr: 1, tx: await tex('tx/front.webp') }, [0, 3.75, 3.335], [0, 0, 0]); await group('r1'); mark('r1'); for (const m of Object.values(G)) m.visible = true; try { await R.compileAsync(S, cam); } catch (e) {} })();
  let lost = 0; const rest = first.then(async () => { for (const g of ['r2', 'r3', 'r4', 'r5', 'bay']) { if (g === 'r4') await under(); try { await group(g); } catch (e) { await new Promise(r => setTimeout(r, 1500)); await group(g); } mark(g); } }).catch(() => { lost = 1; });
  /* how far someone can walk with what has arrived */
  const limit = () => { const o = ['r1', 'r2', 'r3', 'r4', 'r5', 'bay'], i = o.findIndex(g => !ready[g]); return i < 0 ? 1e9 : (i ? ROOMS[i - 1].to : ROOMS[0].from) - 1.2; };
  return world = { cv, R, draw, resize, pick, rect, first, rest, limit, lost: () => lost, mob, drop() { world = null; R.dispose(); R.forceContextLoss(); } };
}

/* ---------- the visit ---------- */
let open = null;
/* fetch what is needed first, quietly, a moment before it may be asked for */
export function warm() { lib().catch(() => {}); const s = innerWidth < 760 || matchMedia('(pointer:coarse)').matches ? 1024 : 2048; ['ext', 'ent', 'r1'].forEach(g => [`lm/${s}/${g}.webp`, `geo/${g}.bin`, `geo/${g}.json`].forEach(u => fetch(BASE + u).catch(() => {}))); ['cl1', 'cl2', 'cl3', 'front', 'title', 'intro'].forEach(n => new Image().src = `${BASE}tx/${n}.webp`); }
export function openMuseum({ door = null, home = 'Back', sound = null, close = null, list = false, start = false, walk = null } = {}) {
  if (open) return open;
  route(); if (!world) HOME = !!door;
  const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }); host.id = 'museum';
  root.innerHTML = `<style>${CSS}</style><div class="h" role="dialog" aria-modal="true" aria-label="Looking out: photographs by Prashanth Punja"><div class="sc" tabindex="0" aria-label="Scroll to walk through the museum"><div class="len"></div></div>
  <div class="bar"><button type="button" class="bk">← ${esc(home)}</button><span class="rt" aria-live="polite"></span><span class="pn rooms"><button type="button" data-r="-1">← Room</button><button type="button" data-r="1">Room →</button></span></div>
  <div class="lo"><button type="button" class="all">All photos</button><span class="hint">Scroll to walk. Tap a photo to see it big</span><button type="button" class="sd" aria-pressed="false">Sound off</button></div>
  <div class="end"><button type="button">${list ? 'Back to all photos' : esc(home)} →</button></div><p class="wait">Opening the next room</p>
  <div class="ls" tabindex="-1"></div><div class="vw" role="dialog" aria-label="Photo"><img alt=""><div class="cp"><div><h2 tabindex="-1"></h2><p></p></div><span class="pn"><button type="button" data-p="-1">← Prev</button><button type="button" data-p="1">Next →</button></span></div><button type="button" class="x">Close</button></div><div class="wh"></div></div>`;
  document.body.append(host); const $ = s => root.querySelector(s), H = $('.h'), sc = $('.sc'), len = $('.len'), vw = $('.vw'), im = $('.vw img'), ls = $('.ls');
  const back = document.activeElement, ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; const inert = []; for (const n of document.body.children) if (n !== host && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE' && !n.inert) { n.inert = true; inert.push(n); }
  let W = null, t = KEYS[0][0], tg = t, raf = 0, mode = 'door', T0 = performance.now(), last = T0, yaw = 0, pit = 0, py = 0, pp = 0, room = -1, au = null, aon = false, moved = false, done = false, tin = 0, glide = null, mounted = false;
  const view = v => { let k = -1; const y = v[1]; for (let i = 0; i < ROOMS.length; i++) if (y >= ROOMS[i].from && y < ROOMS[i].to) k = i; const n = y < ROOMS[0].from ? 'Entrance' : k < 0 ? 'The sky' : `Room ${k + 1} of 5 · ${ROOMS[k].n}`; if (n !== $('.rt').textContent) { $('.rt').textContent = n; const b = root.querySelectorAll('[data-r]'); b[0].disabled = y < ROOMS[0].from; b[1].disabled = y > ROOMS[4].to; if (k >= 0 && self.gaEv && k !== room) gaEv('museum_room', { room: ROOMS[k].n }); room = k; } };
  const size = () => { len.style.height = Math.round((TEND - KEYS[0][0]) * (TALL ? 135 : innerWidth < 760 ? 190 : 235) + innerHeight) + 'px'; }, maxS = () => sc.scrollHeight - sc.clientHeight, toT = s => KEYS[0][0] + s / Math.max(1, maxS()) * (TEND - KEYS[0][0]), toS = x => (x - KEYS[0][0]) / (TEND - KEYS[0][0]) * maxS();
  const at = y => { for (let x = KEYS[0][0]; x < TEND; x += .05) if (along(KEYS, x)[1] >= y) return x; return TEND; };
  function frame(now) {
    raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(.1, (now - last) / 1000); last = now; tin += dt;
    if (mode === 'walk') {
      if (vw.classList.contains('lit') || ls.classList.contains('on')) return;
      if (glide) { const k = clamp((now - glide.t0) / glide.d); sc.scrollTop = mix(glide.a, glide.b, ss(k)); if (k >= 1) glide = null; }
      tg = toT(sc.scrollTop); const lim = W.limit(); let hold = false; if (along(KEYS, tg)[1] > lim) { const m = at(lim); if (tg > m) { tg = m; hold = true; } } $('.wait').classList.toggle('on', hold && t > tg - .15); if (hold && W.lost()) $('.wait').textContent = 'The next room did not load. “All photos” has every picture';
      t = still ? tg : t + (tg - t) * (1 - Math.exp(-dt * 5.5)); yaw += (py - yaw) * (1 - Math.exp(-dt * 4)); pit += (pp - pit) * (1 - Math.exp(-dt * 4)); const v = along(KEYS, t); W.draw(v, tin, yaw, pit); view(v); if (au) au.tick(v[1], tin);
      $('.end').classList.toggle('on', t > TEND - 1.1); $('.hint').classList.toggle('off', moved);
    } else if (door && door.step) door.step(dt, now);
  }
  /* ---- in through the door: the page underneath says where its window is ---- */
  const OE = OUT.at(-1)[0];
  function clip(pts) { W.cv.style.clipPath = pts ? 'polygon(' + pts.map(p => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')' : ''; }
  let k0 = 1; const inWin = (pts, f) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of pts) { a = Math.min(a, p[0]); c = Math.max(c, p[0]); b = Math.min(b, p[1]); d = Math.max(d, p[1]); } const w = innerWidth, h = innerHeight, tall = clamp((1.2 - w / h) / .7), fov = mix(46, 65, tall); if (!f) k0 = Math.min(1, (c - a) * .78 / (.70 * h * Math.tan(.4014) / Math.tan(fov * Math.PI / 360))); const k = mix(k0, 1, ss(clamp(f / .85))), e = 1 - ss(clamp((f - .3) / .7)); return [k, ((a + c) / w - 1) * e, (1 - (b + d) / h) * e]; };
  async function enter() {
    try { await lib(); W = build(); } catch (e) { console.error(e); return noGo(); }
    if (done) return;
    let failed = false; if (door) await door.shut(); const slowT = setTimeout(() => { const c = door ? door.centre() : [innerWidth / 2, innerHeight / 2], w = $('.wait'); w.textContent = 'Opening the museum'; w.style.left = c[0] + 'px'; w.style.top = c[1] + 'px'; w.classList.add('on'); }, 700); try { await W.first; } catch (e) { failed = true; console.error(e); } clearTimeout(slowT); { const w = $('.wait'); w.classList.remove('on'); setTimeout(() => { w.style.left = w.style.top = ''; w.textContent = 'Opening the next room'; }, 400); }
    if (done || mode === 'list') return; if (failed) { if (door) door.restore(); return noGo(); }
    W.cv.addEventListener('webglcontextlost', lost); W.resize(); size(); W.draw(along(OUT, 0), tin, 0, 0, door && inWin(door.outline(), 0));
    if (still || !door) { H.prepend(W.cv); W.cv.classList.add('on'); clip(null); if (list) clear(); if (still) return inside(); } else { clip(door.outline()); door.mount(W.cv); mounted = true; }
    raf || (raf = requestAnimationFrame(frame)); let z = 0, s0 = 0; const go = !door; if (go) s0 = performance.now();
    await new Promise(res => { mode = 'door'; const run = now => { if (done || mode === 'list') return res(); let k = 0;
      if (door && !s0) { const p = door.outline(); W.draw(along(OUT, 0), tin, 0, 0, inWin(p, 0)); clip(p); if (door.opened()) s0 = now; }
      else { const e = (now - s0) / 1000, D = OE; k = clamp(e / D); const v = along(OUT, Math.min(OE, e)); let wn = null; if (door) { const q = clamp(e / 1.7), f = io(q); if (q < 1) { const p = door.zoom(f); wn = inWin(p, f || 1e-6); clip(p); } else if (!z) { z = 1; clip(null); H.prepend(W.cv); W.cv.classList.add('on'); door.gone(); } } W.draw(v, tin, 0, 0, wn); if (au) au.tick(v[1], tin); if (k >= 1) return res(); }
      requestAnimationFrame(run); }; requestAnimationFrame(run); });
    if (!done && mode !== 'list') inside();
  }
  function inside() { mode = 'walk'; H.classList.add('in'); if (door) door.gone(); sc.scrollTop = 0; t = tg = KEYS[0][0]; last = performance.now(); raf || (raf = requestAnimationFrame(frame)); sc.focus({ preventScroll: true }); if (self.gaEv) gaEv('museum_in'); }
  /* ---- from the plain page into the rooms, and back to it ---- */
  const cloud = (a, b, d) => { const w = $('.wh'); w.style.visibility = 'visible'; return still ? (w.style.opacity = b, Promise.resolve()) : w.animate([{ opacity: a }, { opacity: b }], { duration: d, fill: 'forwards' }).finished; };
  const clear = () => cloud(1, 0, 500).then(() => { $('.wh').style.visibility = 'hidden'; });
  const noGo = () => { showList(true); if (list) { $('.wh').style.visibility = 'hidden'; const g = $('.go'); if (g) g.outerHTML = '<p class="ld">The museum could not open in this browser, but every photo is here.</p>'; } };
  async function goIn(quiet) { if (mode !== 'list') return; mode = 'door'; lsY = ls.scrollTop; if (walk && !quiet) walk(true); await cloud(ls.classList.contains('on') ? 0 : 1, 1, 300); ls.classList.remove('on'); H.classList.remove('in'); $('.bar').classList.remove('dk'); $('.lo').style.display = ''; $('.all').style.visibility = 'hidden'; $('.rt').style.visibility = $('.rooms').style.visibility = ''; $('.bk').textContent = '← All photos'; if (aon && au) au.on(true); enter(); }
  let lsY = 0; async function toList(quiet) { if (mode === 'list' || done) return; mode = 'list'; if (cur >= 0) hide(); if (walk && !quiet) walk(false); if (au) au.on(false); await cloud(0, 1, 320); cancelAnimationFrame(raf); raf = 0; if (W) W.cv.remove(); if (W && W.mob) { W.cv.removeEventListener('webglcontextlost', lost); W.drop(); W = null; } glide = null; $('.wait').classList.remove('on'); showList(true); ls.scrollTop = lsY; const g = $('.go'); if (g) g.focus({ preventScroll: true }); clear(); }
  const exit = () => list && mode !== 'list' ? toList() : leave();
  /* ---- back: a white cloud, then the window again ---- */
  async function leave() {
    if (done) return; done = true; if (list) { if (au) au.end(); if (!still) await H.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished; return bye(); } H.classList.remove('in'); if (au) au.end(); const wh = $('.wh'); wh.style.visibility = 'visible'; if (!still) await wh.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, fill: 'forwards' }).finished; ls.classList.remove('on'); vw.classList.remove('on', 'lit'); cancelAnimationFrame(raf);
    if (mounted) { mode = 'door'; W.draw(along(OUT, .9), tin); await door.back(); clip(door.zoom(1)); wh.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' }); const t0 = performance.now(); await new Promise(res => { const run = n => { const k = clamp((n - t0) / 1150), f = 1 - io(k); const p = door.zoom(f); W.draw(along(OUT, .9 * f), tin += .016, 0, 0, inWin(p, f || 1e-6)); clip(p); k < 1 ? requestAnimationFrame(run) : res(); }; requestAnimationFrame(run); }); }
    if (door) await door.end(() => { if (W) { W.cv.classList.remove('on'); clip(null); } });
    if (!door && !still) await H.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished; bye();
  }
  function bye() {
    cancelAnimationFrame(raf); if (W) { W.cv.remove(); W.cv.removeEventListener('webglcontextlost', lost); if (W.mob || W.dead) W.drop(); } inert.forEach(n => n.inert = false); document.documentElement.style.overflow = ov; host.remove(); removeEventListener('keydown', key, true); removeEventListener('resize', rs); open = null; if (back && back.isConnected) back.focus({ preventScroll: true }); if (close) close();
  }
  /* ---- one photo ---- */
  const lost = e => { e.preventDefault(); W.dead = true; mounted = false; cancelAnimationFrame(raf); if (!done) { if (door) door.restore(); mode = 'list'; noGo(); } };
  let cur = -1, from = null; const fit = p => { const w = innerWidth, h = innerHeight, m = w < 760 ? 14 : 56, top = w < 760 ? 64 : 34, bot = w < 760 ? 190 : 130, k = Math.min((w - m * 2) / p.r, h - top - bot), W_ = k * p.r; return { x: (w - W_) / 2, y: top + (h - top - bot - k) / 2, w: W_, h: k }; };
  const put = r => Object.assign(im.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
  function show(i, r, first) { cur = (i + PH.length) % PH.length; const p = PH[cur], f = fit(p); im.src = `${BASE}ph/${p.k}.webp`; im.alt = p.t + (p.p ? ', ' + p.p : ''); $('.cp h2').textContent = p.t; $('.cp p').textContent = p.p || ''; put(f); vw.classList.add('on'); if (r && !still) im.animate([{ transform: `translate(${r.x - f.x}px,${r.y - f.y}px) scale(${r.w / f.w},${r.h / f.h})` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.75,.2,1)' }); else if (!first && !still) im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); requestAnimationFrame(() => cur >= 0 && (vw.classList.add('lit'), H.classList.add('pv'))); if (first) $('.cp h2').focus({ preventScroll: true }); if (self.gaEv) gaEv('museum_photo', { photo: p.t }); }
  function hide() { if (cur < 0) return; const el = from; cur = -1; vw.classList.remove('lit'); H.classList.remove('pv'); const end = () => { vw.classList.remove('on'); im.removeAttribute('src'); }; still ? end() : setTimeout(end, 260); (el || sc).focus({ preventScroll: true }); from = null; last = performance.now(); }
  /* ---- all photos ---- */
  function showList(only) { if (only) mode = 'list'; if (!ls.innerHTML) ls.innerHTML = (list ? '<p class="kk">Photography</p>' : '') + `<h1>Looking <i>out</i></h1><p class="ld">${list ? '24 photos in five rooms. See them all here, or walk through the museum they hang in.' : 'Every photo in the museum, room by room.'}</p>${list ? '<button type="button" class="go">Walk through the museum →</button>' : ''}` + ROOMS.map((r, i) => `<h2>${esc(r.n)}</h2><p>${esc(r.d)}</p><div class="gr">${PH.map((p, j) => p.m === i + 1 ? `<button type="button" data-i="${j}" style="--r:${p.r.toFixed(3)}"><img src="${BASE}ph/${p.k}.webp" alt="" loading="lazy"><b>${esc(p.t)}</b><span>${esc(p.p)}</span></button>` : '').join('')}</div>`).join(''); ls._only = only; ls.classList.add('on'); ls.scrollTop = 0; ls.focus({ preventScroll: true }); $('.bar').classList.add('dk'); $('.rt').style.visibility = $('.rooms').style.visibility = 'hidden'; $('.bk').textContent = only ? '← ' + home : '← Back to the museum'; if (only) { H.classList.add('in'); $('.lo').style.display = 'none'; } }
  function hideList() { if (ls._only) return leave(); ls.classList.remove('on'); $('.bar').classList.remove('dk'); $('.rt').style.visibility = $('.rooms').style.visibility = ''; $('.bk').textContent = '← ' + home; last = performance.now(); sc.focus({ preventScroll: true }); }
  const jump = d => { const v = along(KEYS, tg)[1], i = ROOMS.findIndex(r => v < r.to), a = i < 0 ? 5 : v < ROOMS[0].from ? -1 : i, n = clamp(a + d, -1, 5), y = n < 0 ? 0 : n > 4 ? 0 : TALL ? ROOMS[n].seeT : ROOMS[n].see; const b = n > 4 ? maxS() : toS(at(y)); moved = true; still ? sc.scrollTop = b : glide = { t0: performance.now(), a: sc.scrollTop, b, d: clamp(Math.abs(b - sc.scrollTop) * .9, 900, 3200) }; };
  const setS = v => { aon = v; $('.sd').textContent = v ? 'Sound on' : 'Sound off'; $('.sd').setAttribute('aria-pressed', v); if (v && !au) au = ambience(); if (au) au.on(v); };
  /* ---- hands ---- */
  let dn = null; sc.addEventListener('scroll', () => { if (sc.scrollTop > 60) moved = true; }, { passive: true }); const stop = () => glide = null; sc.addEventListener('wheel', stop, { passive: true }); sc.addEventListener('touchstart', stop, { passive: true });
  sc.addEventListener('pointerdown', e => dn = [e.clientX, e.clientY]); sc.addEventListener('click', e => { if (mode !== 'walk' || dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 9) return; const o = W.pick(e.clientX, e.clientY); if (o) { let r = W.rect(o); if (!o._p.c || !isFinite(r.w) || r.w > innerWidth * 3) r = null; show(PH.indexOf(o._p), r, true); } });
  sc.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; py = -(e.clientX / innerWidth - .5) * .22; pp = -(e.clientY / innerHeight - .5) * .09; if (mode === 'walk') sc.style.cursor = W.pick(e.clientX, e.clientY) ? 'zoom-in' : ''; });
  let tx = 0; vw.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true }); vw.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); }); vw.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) show(cur + +b.dataset.p); else if (e.target === vw || e.target.closest('.x')) hide(); });
  ls.addEventListener('click', e => { if (e.target.closest('.go')) return goIn(); const b = e.target.closest('[data-i]'); if (b) { from = b; const r = b.firstChild.getBoundingClientRect(); show(+b.dataset.i, { x: r.x, y: r.y, w: r.width, h: r.height }, true); } });
  $('.bk').addEventListener('click', () => ls.classList.contains('on') ? hideList() : exit()); $('.end button').addEventListener('click', exit); $('.all').addEventListener('click', () => showList(false)); $('.sd').addEventListener('click', () => setS(!aon)); $('.rooms').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) jump(+b.dataset.r); });
  const key = e => { if (e.altKey || e.ctrlKey || e.metaKey) return; const v = cur >= 0, l = ls.classList.contains('on'), k = e.key; let hit = true; if (k === 'Escape') v ? hide() : l ? hideList() : exit(); else if (k === 'ArrowRight' || k === 'ArrowLeft') { const d = k === 'ArrowRight' ? 1 : -1; v ? show(cur + d) : l ? hit = false : mode === 'walk' && jump(d); } else hit = false; if (hit) e.preventDefault(); e.stopImmediatePropagation();
    if (k === 'Tab') { const f = [...(v ? vw : l ? H : H).querySelectorAll('button')].filter(b => b.offsetWidth && getComputedStyle(b).visibility !== 'hidden' && (!v || vw.contains(b)) && (v || !vw.contains(b)) && (!l || v || ls.contains(b) || b.classList.contains('bk'))), a = root.activeElement, i = f.indexOf(a); if (f.length) { e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } } };
  addEventListener('keydown', key, true); const rs = () => { if (W) W.resize(); let k = (t - KEYS[0][0]) / (TEND - KEYS[0][0]); const y = along(KEYS, t)[1], was = TALL; route(); if (was !== TALL) { t = tg = at(y); k = (t - KEYS[0][0]) / (TEND - KEYS[0][0]); } size(); if (mode === 'walk') sc.scrollTop = k * maxS(); if (cur >= 0) put(fit(PH[cur])); }; addEventListener('resize', rs);
  if (sound) setS(true); if (self.gaEv) gaEv('museum_open', { from: home });
  open = { leave, host, toList, goIn, get walking() { return mode !== 'list'; }, _: { set: x => { sc.scrollTop = toS(x); t = tg = x; }, at, W: () => W, mode: () => mode, draw: (x, tm) => { const v = x < 0 ? along(OUT, OE + x) : along(KEYS, x); W.draw(v, tm); return v; } } }; host._ = open._;
  if (list && start) { mode = 'list'; H.style.background = '#DCE8F1'; $('.wh').style.cssText = 'opacity:1;visibility:visible'; ls._only = true; goIn(true); } else list ? showList(true) : enter(); return open;
}
