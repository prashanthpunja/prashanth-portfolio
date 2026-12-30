/* "Looking out": the photography museum above the clouds. One module, used by the flight (through its window) and by the minimal site.
   The light in the rooms was calculated beforehand (museum/lm); here we only add what moves: reflections, water, fire, clouds.
   openMuseum({door, home, sound, close}) walks someone in; door says how the page underneath gives way to the sky.
   openMuseum({list: true, home, walk, close}) opens the plain page with all photos first; walk(true or false) tells when someone goes in or comes back. */
import * as D from './data.js';
import { makeSuit } from './suit.js';
const { PH, ROOMS, FLOOR } = D;
/* upright screens get their own walk, square in front of each photo */
let KEYS, OUT, TEND, TALL; const route = () => { TALL = innerWidth / innerHeight < .9; KEYS = TALL ? D.KEYS_TALL : D.KEYS; OUT = TALL ? D.OUT_TALL : D.OUT; TEND = KEYS.at(-1)[0]; }; route();
/* the 3D library is only fetched when someone walks in; the plain page of photos does without it */
let T = null, HOME = true; const lib = async () => { if (!T) T = await import('../journey/three.module.min.js'); };
/* the jump from the seat: over the clouds, a dive, arms up to slow down, feet on the steps, then on foot to the door */
export const FLY = [[0, -27, -66, 21, 1, 2, 3, 44, 1], [1.5, -26.3, -63.4, 19.8, 1, 1, 2.6, 46, 1], [2.4, -23.2, -54.5, 14.2, 0, -8, -2, 58, 1], [3.3, -15.5, -41, 7.6, .3, -4, .6, 66, 1], [4.1, -7.2, -28, 4.3, .3, 0, 2.2, 66, 1], [4.85, -1.9, -17.6, 4.1, .1, 6, 4.4, 62, 1.02], [5.45, -.25, -11.6, 2.5, 0, 2, 1.9, 58, 1.04], [5.85, 0, -9.35, 1.40, 0, 0, 1.45, 57, 1.05], [6.2, 0, -8.9, 1.68, 0, 0, 1.8, 57, 1.06], [6.7, 0, -8.8, 1.66, 0, 0, 1.85, 56, 1.08]];
const SHORT = [[0, -19, -31, 8.2, 1.5, 8, 2.4, 46, 1], [1.2, -15.5, -28, 6.9, 1.2, 6, 2.3, 50, 1], [2.9, -3.2, -17.5, 3.2, .2, 2, 2, 54, 1.02], [4.1, 0, -8.8, 1.66, 0, 0, 1.85, 56, 1.08]];
const BASE = new URL('./', import.meta.url).href, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ss = k => k * k * (3 - 2 * k), io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* a smooth path through keyed points: [seconds, x, forward, height, look x, look forward, look height, field of view, exposure] */
export function along(K, t) {
  let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const P = j => K[clamp(j, 0, K.length - 1)], a = P(i), b = P(i + 1), d = b[0] - a[0], k = clamp((t - a[0]) / d), k2 = k * k, k3 = k2 * k, o = [];
  /* where two points share a value the path stands still there, so a photo stays centred while someone looks at it */
  const slope = (j, c) => { const p = P(j - 1), q = P(j), n = P(j + 1); return q[c] === n[c] || q[c] === p[c] ? 0 : (n[c] - p[c]) / Math.max(1e-6, n[0] - p[0]) * d; };
  for (let c = 1; c < 9; c++) o.push((2 * k3 - 3 * k2 + 1) * a[c] + (k3 - 2 * k2 + k) * slope(i, c) + (-2 * k3 + 3 * k2) * b[c] + (k3 - k2) * slope(i + 1, c));
  return o;
}

const VS = `varying vec2 a,b;varying vec3 w;attribute vec2 lmuv;void main(){a=uv;b=lmuv;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
/* the torch: a warm beam with a soft edge */
const BEAM = 'vec3 Q=w;if(mir>.5)Q.y=-Q.y;vec3 dd=Q-cameraPosition;float di=length(dd),an=acos(clamp(dot(dd/di,td),-1.,1.)),L=(smoothstep(.225,.135,an)*(.86+.14*smoothstep(.05,0.,abs(an-.12)))+smoothstep(.62,.14,an)*.10)*to*3.3/(1.+.032*di*di);const vec3 WARM=vec3(1.,.92,.78);';
/* the small lamp over the door, at night */
const LAMP = 'vec3 ld=Q-vec3(0.,3.02,4.05);vec3 lamp=vec3(1.,.60,.27)*lp*1.25/(1.+.62*dot(ld,ld));';
const upright = K => K.map(k => k.map((v, i) => i === 7 ? Math.min(88, Math.min(80, v * 1.36) * (Math.abs(k[2] + 9) < .6 ? Math.max(1, Math.min(1.14, .5625 * innerHeight / innerWidth)) : 1)) : v)); /* at the door a narrow phone sees wider, so the name over it fits */
const BODY = {
  base: 'c=l;', tex: 'c=l/.8*un(texture2D(tx,(a-.5)*cr+.5).rgb);',
  title: 'vec4 p=texture2D(tx,a);c=l/.8*mix(vec3(.80,.77,.71),un(p.rgb),p.a);',
  emit: 'c=un(texture2D(tx,(a-.5)*cr+.5).rgb)*g;if(w.z<-8.05&&w.z>-19.1)c*=mix(1.,fl,.5);',
  floor: 'float f=.05+.62*pow(1.-max(V.y,0.),4.);vec2 o=(vec2(fb(w.xz*3.),fb(w.zx*3.+7.))-.5)*.006;c=l+rf(o,2.2+1.6*fb(w.xz*1.4),.0035)*f/ex;',
  water: 'vec2 q=w.xz*vec2(1.1,2.6);float d=.18;vec2 r=vec2(fb(q+vec2(d,0)+t*.10)-fb(q-vec2(d,0)+t*.10),fb(q+vec2(0,d)-t*.13)-fb(q-vec2(0,d)-t*.13));float f=.06+.94*pow(1.-max(V.y,0.),3.2);c=vec3(.004,.010,.018)+rf(r*vec2(.018,.05),.6,.0012)*clamp(f*1.25,0.,.92)/ex;',
  glass: 'float f=.045+.9*pow(1.-max(V.y,0.),5.);c=rf(vec2(0),.4,.0008)/ex;A=clamp(f,0.,1.);',
  sea: 'c=un(texture2D(tx,(a-.5)*3.+.5).rgb)*.95;',
  haze: BEAM + 'float q=fb(w.xz*.16+vec2(t*.05,t*.09));A=smoothstep(.55,.85,q)*.32;c=vec3(.93,.96,1.)*.95*mix(1.,.004+clamp(L*.5,0.,1.),dk);',
  sky: `float y=-V.y;c=mix(vec3(.62,.77,.90),vec3(.075,.235,.52),smoothstep(-.02,.50,y));c=mix(c,vec3(.80,.89,.96),smoothstep(-.02,-.35,y));
  if(nt>.001||dw>.001){vec3 d=-V,nc=mix(vec3(.022,.037,.105),vec3(.003,.005,.022),smoothstep(-.05,.55,y));nc=mix(nc,vec3(.026,.042,.112),smoothstep(-.02,-.3,y));
   vec2 sp=vec2(atan(d.x,-d.z)*58.,asin(clamp(d.y,-1.,1.))*58.),id=floor(sp),fp=fract(sp)-.5;float r=h(id);vec2 so=vec2(h(id+3.1),h(id+7.7))-.5;nc+=vec3(.85,.90,1.)*step(.78,r)*smoothstep(.085+.05*fract(r*31.),0.,length(fp-so*.7))*(.35+.9*fract(r*57.))*(.75+.25*sin(t*2.+r*90.))*smoothstep(-.02,.12,y);
   vec3 md=normalize(vec3(.50,.34,-1.));float ma=acos(clamp(dot(d,md),-1.,1.));nc+=vec3(1.,.95,.84)*smoothstep(.050,.0465,ma)*(.80+.20*n(d.xy*55.))+vec3(.24,.32,.52)*.30*exp(-ma*5.5);
   vec3 sd=normalize(vec3(-.86,su,-1.));float sa=acos(clamp(dot(d,sd),-1.,1.));c=mix(c,nc,nt)+dw*(vec3(1.,.40,.13)*exp(-abs(y)*5.5)*(.30+.85*exp(-sa*1.7))+vec3(1.,.80,.52)*smoothstep(.075,.066,sa)*1.6);}c/=ex;`,
  puff: 'vec4 p=texture2D(tx,a);vec3 pc=un(p.rgb);c=(mix(pc*.95,pc*vec3(.036,.056,.148),nt)+pc*vec3(.80,.32,.14)*dw)/ex;A=p.a*g*smoothstep(1.2,7.,length(cameraPosition-w));',
  prop: BEAM + LAMP + 'vec3 al=un(texture2D(tx,a).rgb);c=al*(mix(vec3(.72),vec3(.030,.044,.105),nt)+lamp*2.2+L*WARM*.42+vec3(1.,.42,.17)*dw*.4)/ex;',
  streak: 'c=vec3(1.)/ex*mix(1.,.45,nt);float qq=1.-abs(a.y*2.-1.);A=g*qq*qq*(1.-abs(a.x*2.-1.))*smoothstep(.8,3.,length(cameraPosition-w));',
  shade: 'vec4 p=texture2D(tx,a);c=mix(vec3(.10,.14,.24),vec3(.004,.006,.02),nt);A=p.a*g;',
  ink: BEAM + 'vec4 p=texture2D(tx,a);c=vec3(.010,.017,.045)*mix(1.,clamp(L*.8,0.,1.),dk);A=p.a;', amb: 'c=vec3(.94,.50,.13)*g;',
};
const TONE = `vec3 tone(vec3 c){c*=ex;c=max(c,0.);float m=max(c.r,max(c.g,c.b)),s=.72;if(m>s){float q=1.-(1.-s)*(1.-s)/(m-s+1.-s);c*=q/m;c=mix(c,vec3(q),.18*(1.-1./(1.+(m-q))));}return pow(c,vec3(1./2.2));}`;
const DARK = { base: 'float lu=max(l.r,max(l.g,l.b));vec3 al=mix(l/max(lu,.0015),vec3(.55),.5)*vec3(.23,.17,.145);if(ou>.5)al=mix(l/max(lu,.02),vec3(.95),.6)*vec3(.42,.41,.38);', title: 'float lu=max(l.r,max(l.g,l.b));vec3 al=mix(vec3(.30,.27,.23),un(p.rgb),p.a);', tex: 'vec3 al=un(texture2D(tx,(a-.5)*cr+.5).rgb)*.95;', emit: 'vec3 al=un(texture2D(tx,(a-.5)*cr+.5).rgb)*1.15;', floor: 'vec3 al=vec3(.13,.125,.12);', sea: 'vec3 al=c*.9;' };
const NIGHT = k => DARK[k] ? BEAM + LAMP + DARK[k] + `if(ou<.5&&dk>.001){vec3 z2=al*L*WARM+al*.0035;${k === 'floor' ? 'z2+=rf(o,2.2,.0035)*(f*1.4);' : ''}c=mix(c,z2/ex,dk);}` + (k === 'base' ? 'if(ou>.5){vec3 z3=l*vec3(.030,.044,.105)+al*lamp+al*L*WARM;c=mix(c,z3/ex,nt)+l*vec3(1.,.42,.17)*dw*.55;}' : '') : '';
const FS = k => `precision highp float;varying vec2 a,b;varying vec3 w;uniform sampler2D lm,tx,rt;uniform float t,g,ml,ex,mir,fl,to,dk,nt,dw,ou,lp,su;uniform vec2 res,cr;uniform vec3 td;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.52+n(p*2.1)*.30+n(p*4.3)*.18;}
 ${TONE}
 vec3 un(vec3 c){return pow(c,vec3(2.2));}
 vec3 rf(vec2 o,float lod,float r){vec2 u=gl_FragCoord.xy/res+o;vec3 c=un(texture2D(rt,u,lod).rgb)*.4;c+=un(texture2D(rt,u+vec2(0.,r*2.),lod).rgb)*.18+un(texture2D(rt,u-vec2(0.,r*2.),lod).rgb)*.18+un(texture2D(rt,u+vec2(r,0.),lod).rgb)*.12+un(texture2D(rt,u-vec2(r,0.),lod).rgb)*.12;return c;}
 void main(){if(mir>.5&&w.y>-.002)discard;${k === 'base' || k === 'tex' || k === 'floor' ? 'if(cameraPosition.z>.6&&w.y>.1&&length(vec2(w.x/4.95,max(w.y-1.55,0.)/3.62))>1.02)discard;' : ''}vec3 V=normalize(cameraPosition-w),c;float A=1.;vec3 l=texture2D(lm,b).rgb;l=l*l*ml;if(w.z<-8.05&&w.z>-19.1)l*=fl;
 ${BODY[k]}
 ${NIGHT(k)}
 vec3 z=tone(c)+(h(gl_FragCoord.xy+fract(t))-.5)/255.;gl_FragColor=vec4(z,A);}`;

const CSS = `:host{all:initial}*{box-sizing:border-box}
.h{position:fixed;inset:0;z-index:9500;font:400 16px/1.5 Inter,system-ui,sans-serif;color:#FBF7EC;-webkit-font-smoothing:antialiased;overflow:hidden}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;visibility:hidden}canvas.on{visibility:visible}
.sc{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;outline:0;display:none;scrollbar-width:none}.sc::-webkit-scrollbar{display:none}.in .sc{display:block}
button{font:500 14px/38px Inter,system-ui,sans-serif;height:38px;padding:0 17px;border:0;border-radius:99px;background:#FFFBF0;color:#16213E;cursor:pointer;box-shadow:0 6px 18px rgba(10,16,40,.22);white-space:nowrap}
button:focus-visible{outline:2px solid #FFFBF0;outline-offset:3px}@media (hover:hover){button:hover{background:#fff}}
.bar{position:absolute;left:clamp(14px,2.4vw,40px);right:clamp(14px,2.4vw,40px);top:18px;display:flex;justify-content:space-between;align-items:center;gap:10px;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .4s}.bar>*{pointer-events:auto}.in .bar{opacity:1;visibility:visible}
.rt{position:absolute;left:50%;transform:translateX(-50%);height:38px;line-height:38px;padding:0 17px;border-radius:8px;background:rgba(22,33,62,.72);color:#FFFBF0;font-size:14px;white-space:nowrap;pointer-events:none!important}.rt:empty{display:none}
.pn{display:flex}.pn button{border-radius:0;padding:0 15px}.pn button:first-child{border-radius:99px 0 0 99px;border-right:1px solid #ddd3bd}.pn button:last-child{border-radius:0 99px 99px 0}.pn button:disabled{color:#8b8778;cursor:default}
.lo{position:absolute;left:clamp(14px,2.4vw,40px);right:clamp(14px,2.4vw,40px);bottom:max(20px,env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:center;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .4s}.lo>*{pointer-events:auto}.r2{margin-left:auto;white-space:nowrap}.in .lo{opacity:1;visibility:visible}
.hint{position:absolute;left:50%;bottom:0;transform:translateX(-50%);display:flex;align-items:center;gap:10px;height:46px;padding:0 20px;border-radius:8px;background:rgba(22,33,62,.88);color:#FFFBF0;font-weight:500;font-size:16px;white-space:nowrap;transition:opacity .5s;pointer-events:none!important}.hint.off{opacity:0}.hint svg{width:20px;height:20px;flex:none;animation:hop 1.5s ease-in-out infinite}.hint.tap svg{display:none}.hint.dn svg{rotate:180deg}@keyframes hop{0%,100%{translate:0 3px}50%{translate:0 -4px}}
.fin .bk{opacity:0;visibility:hidden}.end{position:absolute;left:0;right:0;bottom:clamp(80px,17vh,170px);text-align:center;opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .5s,transform .5s,visibility .5s}.end.on{opacity:1;visibility:visible;transform:none}.end button{height:56px;line-height:56px;padding:0 34px;font-size:18px}
.wh{position:absolute;inset:0;background:#EAF2F8;opacity:0;visibility:hidden;pointer-events:none}
.ask{position:absolute;left:0;right:0;bottom:clamp(26px,6vh,64px);display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .45s,transform .45s,visibility .45s}.ask.on{opacity:1;visibility:visible;transform:none}.ask p{margin:0;font:400 clamp(25px,2.5vw,38px)/1.15 'Cormorant Garamond',Georgia,serif;color:#FFFBF0;text-shadow:0 2px 16px rgba(6,9,22,.7)}.ask div{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:0 16px}.ask button{height:54px;line-height:54px;padding:0 28px;font-size:17px}.ask button+button{background:rgba(12,18,42,.72);color:#FFFBF0;box-shadow:inset 0 0 0 1.5px rgba(255,251,240,.75)}@media (hover:hover){.ask button+button:hover{background:#16213E}}
.sk{position:absolute;right:clamp(14px,2.4vw,40px);top:max(16px,env(safe-area-inset-top));opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}.sk.on{opacity:1;visibility:visible}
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
/* a strip of film for each room: it runs off both sides of the page, every frame keeps its own shape, and nothing moves */
.gr{--pd:clamp(18px,5.6vw,92px);display:flex;align-items:flex-start;margin:0 calc(-1*var(--pd))}
.gr button{all:unset;box-sizing:border-box;cursor:pointer;flex:var(--r) 1 12px;min-width:0}.gr button:first-child,.gr button:last-child{flex-basis:calc(6px + var(--pd))}.gr button:first-child .fm{padding-left:var(--pd)}.gr button:last-child .fm{padding-right:var(--pd)}.gr button:first-child>:is(b,b+span){padding-left:var(--pd)}.gr button:focus-visible .fm{outline:2px solid #EFA744;outline-offset:-2px}
.fm{position:relative;display:block;padding:40px 6px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='16'%3E%3Crect x='6' y='1' width='10' height='14' rx='3' fill='%23FBF7EC'/%3E%3C/svg%3E") 0 8px/22px 16px round no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='16'%3E%3Crect x='6' y='1' width='10' height='14' rx='3' fill='%23FBF7EC'/%3E%3C/svg%3E") 0 calc(100% - 8px)/22px 16px round no-repeat,#1b1612}
.fm::before,.fm::after{position:absolute;left:12px;font:600 10px/1 Inter,sans-serif;letter-spacing:.04em;color:#E9A23B}.gr button:first-child .fm::before,.gr button:first-child .fm::after{left:var(--pd)}.fm::before{content:attr(data-n);top:27px}.fm::after{content:'PP AIR 400';bottom:27px}
.gr img{display:block;width:100%;aspect-ratio:var(--r);object-fit:cover;background:#2b241d;border-radius:2px}.gr b,.gr .fm+b+span{padding:0 10px 0 6px}.gr b{display:block;margin-top:12px;font:500 16px/1.35 Inter,sans-serif}.gr span{display:block;font-size:15px;color:#4A5571}
.bar.dk{opacity:1;visibility:visible;z-index:2}.vw{z-index:3}.wh{z-index:4}.wait{z-index:5}
@media (max-width:760px){.rt{position:absolute;top:50px;height:34px;line-height:34px;font-size:13.5px}.bar button{padding:0 14px}.hint{bottom:58px}.cp{flex-direction:column;align-items:flex-start;gap:14px}.gr{flex-direction:column;margin:0 -6px}.gr button,.gr button:first-child,.gr button:last-child{flex:none;width:100%}.gr{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='22'%3E%3Crect x='1' y='6' width='14' height='10' rx='3' fill='%23FBF7EC'/%3E%3C/svg%3E") 8px 0/16px 22px no-repeat round,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='22'%3E%3Crect x='1' y='6' width='14' height='10' rx='3' fill='%23FBF7EC'/%3E%3C/svg%3E") calc(100% - 8px) 0/16px 22px no-repeat round,#1b1612;padding:8px 0}.gr .fm,.gr button:first-child .fm,.gr button:last-child .fm{padding:7px 32px;background:none}.gr button:first-child .fm{box-shadow:none}.fm::before,.fm::after{display:none}.gr b,.gr .fm+b+span{padding:0 32px!important;color:#FBF7EC;margin:0}.gr b{padding-top:8px!important}.gr .fm+b+span{padding-bottom:14px!important;color:#D9D2C3!important}.x{top:14px}.bar{top:14px}}
@media (max-width:400px){.lo button{padding:0 12px;font-size:13.5px}}@media (max-height:480px) and (orientation:landscape){.cp{flex-direction:row;align-items:flex-end}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`;

/* ---------- sound: soft, made here, only when asked for ---------- */
function ambience() {
  const C = self.AudioContext || self.webkitAudioContext; if (!C) return null;
  const ac = new C(), out = ac.createGain(), R = ac.sampleRate, buf = ac.createBuffer(2, R * 4, R); out.gain.value = 0; out.connect(ac.destination);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const noise = (f, q, type = 'bandpass') => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b); b.connect(g); g.connect(out); s.start(0, Math.random() * 4); return g; };
  const L = { fire: noise(210, .6), water: noise(720, .5), high: noise(460, .5), wind: noise(420, .45) }, pad = ac.createGain(); pad.gain.value = 0; pad.connect(out);
  [[146.8, .30], [220, .24], [293.7, .16], [440, .08]].forEach(([f, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(pad); o.start(); });
  const set = (p, v, s = .5) => p.setTargetAtTime(v, ac.currentTime, s), hit = (f, d, v, type = 'sine', to) => { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(1e-4, n + d); o.connect(g); g.connect(out); o.start(); o.stop(n + d); };
  const crack = v => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), n = ac.currentTime; s.buffer = buf; b.type = 'bandpass'; b.frequency.value = 900 + Math.random() * 3800; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(1e-4, n + .012 + Math.random() * .05); s.connect(b); b.connect(g); g.connect(out); s.start(n, Math.random() * 3.8, .08); };
  let step = 0, py = null, drip = 0, beat = 0, n8 = 0;
  return { on(v) { if (v) ac.resume(); set(out.gain, v ? .9 : 0, .25); if (!v) setTimeout(() => out.gain.value < .02 && ac.suspend(), 1500); }, end() { set(out.gain, 0, .2); setTimeout(() => ac.close(), 1200); },
        /* feet on the steps: a soft thud, then one low note in a big quiet hall */
    land() { hit(74, .34, .5, 'sine', 42); hit(130, .10, .10, 'triangle', 70); [[110, .16], [164.8, .09], [220, .06], [329.6, .025]].forEach(([f, v], i) => setTimeout(() => hit(f, 4.6, v), 420 + i * 60)); },
    click() { hit(2300, .03, .10, 'square', 900); setTimeout(() => hit(1500, .025, .07, 'square', 700), 60); },
    creak() { hit(150, .9, .035, 'sawtooth', 210); hit(233, .7, .018, 'sawtooth', 300); setTimeout(() => hit(62, .3, .22, 'sine', 44), 900); },
    morning() { [[196, 0], [293.7, .35], [392, .8], [587.3, 1.3]].forEach(([f, a]) => setTimeout(() => hit(f, 3.4, .055), a * 1000)); },
    tick(y, t, speed = 0) { const w = (a, b, s = 1.6) => 1 / (1 + Math.exp(-(y - a) / s * 3)) / (1 + Math.exp((y - b) / s * 3)), wv = .6 + .4 * Math.sin(t * 1.05 + Math.sin(t * .31) * 2), F = w(6, 20), Q = w(29, 43);
      set(L.fire.gain, F * (.16 + .06 * Math.sin(t * 1.9))); set(L.water.gain, Q * .06 * wv); set(L.wind.gain, speed * .85, .12); /* wind only while flying */ set(L.high.gain, w(42, 55) * .05 * wv + speed * speed * .34, .12); set(pad.gain, Math.max(w(54, 66, 2.4) * .09, w(-6, 5, 2) * .05)); /* a light tone at the entrance */
      const V = w(20, 29); if (V > .5 && t > beat) { hit(104, .42, .08 * V, 'sine', 70); if (n8 % 4 === 2) setTimeout(() => hit(156, .26, .04, 'sine', 118), 330); n8++; beat = t + 1.25; } /* a soft hand drum for Movement */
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
  const U = { t: { value: 0 }, rt: { value: rt.texture }, res: { value: new T.Vector2() }, ex: { value: 1 }, mir: { value: 0 }, fl: { value: 1 }, td: { value: new T.Vector3(0, 0, -1) }, to: { value: 0 }, dk: { value: 0 }, nt: { value: 0 }, dw: { value: 0 }, lp: { value: 0 }, su: { value: 0 } }, G = {}, noMir = [], cache = {};
  const il = new T.ImageBitmapLoader(); il.setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  /* pictures are unpacked off the main thread where the browser does that reliably, the usual way everywhere else */
  const bm = /Chrome\//.test(navigator.userAgent), plain = new T.TextureLoader(), set = t => { t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; R.initTexture(t); return t; };
  const tex = u => cache[u] || (cache[u] = new Promise((ok, no) => bm ? il.load(BASE + u, b => { const t = new T.Texture(b); t.flipY = false; ok(set(t)); }, 0, no) : plain.load(BASE + u, t => ok(set(t)), 0, no)));
  const M = (k, o = {}) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS(k), transparent: !!o.tr, depthWrite: !o.tr, side: T.DoubleSide, uniforms: { ...U, lm: { value: o.lm || dummy }, tx: { value: o.tx || dummy }, g: { value: o.g || 1 }, ml: { value: o.ml || 1 }, ou: { value: o.ou || 0 }, cr: { value: new T.Vector2(...(o.cr || [1, 1])) } } });
  /* three photos changed places on 26 Dec 2026, after the rooms were baked: which picture and which label go into which frame. On the wall the first two are cut to the shape of the frame, opened they are whole */
  const SW = { 'ph/64.webp': 'ph/253q.webp', 'ph/253.webp': 'ph/51.7w.webp', 'ph/51.7c.webp': 'ph/64.webp', 'tx/tag-253.webp': 'tx/tag-51.7c.webp', 'tx/tag-51.7c.webp': 'tx/tag-64.webp' };
  async function group(g) {
    const [lm, b, j] = await Promise.all([tex(`lm/${size}/${g}.webp`), fetch(`${BASE}geo/${g}.bin`).then(r => r.arrayBuffer()), fetch(`${BASE}geo/${g}.json`).then(r => r.json())]);
    const ib = new T.InterleavedBuffer(new Int16Array(b), 8), iu = new T.InterleavedBuffer(new Uint16Array(b), 8), geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.InterleavedBufferAttribute(ib, 3, 0, true)); geo.setAttribute('uv', new T.InterleavedBufferAttribute(iu, 2, 4, true)); geo.setAttribute('lmuv', new T.InterleavedBufferAttribute(iu, 2, 6, true));
    const ms = await Promise.all(j.parts.map(async ([k, s, c, file, gain], i) => { geo.addGroup(s, c, i); const p = SW[file] ? 0 : PH.find(p => file === `ph/${p.k}.webp`), q = p && p.w ? p.w / p.h / p.r : 1; return M(k, { lm, tx: file ? await tex(SW[file] || (HOME ? file : file.replace('sign-6', 'sign-7'))) : null, g: gain, ou: g === 'ext' ? 1 : 0, ml: j.max, cr: q < 1 ? [q, 1] : [1, 1 / q] }); }));
    const m = new T.Mesh(geo, ms); m.scale.set(...j.half); m.position.set(...j.mid); m.frustumCulled = false; m.visible = false; S.add(m); G[g] = m;
  }
  const plane = (w, h, k, o, p, r) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), M(k, o)); m.geometry.setAttribute('lmuv', m.geometry.getAttribute('uv')); m.position.set(...p); m.rotation.set(...r); m.frustumCulled = false; S.add(m); noMir.push(m); return m; };
  const X = {}, near = [], far = [], deep = [];
  const sky = async () => {
    const s = new T.Mesh(new T.SphereGeometry(380, 24, 16), M('sky')); s.geometry.setAttribute('lmuv', s.geometry.getAttribute('uv')); s.frustumCulled = false; s.renderOrder = -10; s.material.depthWrite = false; S.add(s); X.sky = s;
    const c = X.cl = await Promise.all([1, 2, 3].map(i => tex(`tx/cl${i}.webp`))); let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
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
  /* what the arrival needs: two doors, a sign for the night, a lamp, the flyer's shadow, cloud to brush past, and the suit */
  const art = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t; };
  const st = { nt: 0, dw: 0, dk: 0, to: 0, door: 1, roll: 0, pose: 2, speed: 0, lamp: 1, su: 0, fly: 0, ax: 0, ay: 0 }, wis = []; let suit = null;
  const arrive = () => {
    const box = (w, h, d, t, p, par, k = 'prop', g = 1) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(k, { tx: t, g })); m.geometry.setAttribute('lmuv', m.geometry.getAttribute('uv')); m.position.set(...p); m.frustumCulled = false; par.add(m); return m; };
    const wood = art(256, 700, (x, w, h) => { x.fillStyle = '#22315A'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 6; x.strokeRect(26, 30, w - 52, h * .40); x.strokeRect(26, h * .50, w - 52, h * .44); x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 2; x.strokeRect(31, 35, w - 62, h * .40 - 10); x.strokeRect(31, h * .50 + 5, w - 62, h * .44 - 10); }), brass = art(8, 8, (x, w, h) => { x.fillStyle = '#EFA744'; x.fillRect(0, 0, w, h); });
    X.doors = [-1, 1].map(s => { const h = new T.Group(); h.position.set(s * .985, 1.375, 3.50); S.add(h); box(.98, 2.73, .06, wood, [-s * .49, 0, 0], h); box(.035, .62, .05, brass, [-s * .86, -.05, .065], h); return h; });
    const sg = new T.Group(); sg.position.set(-.48, .42, .07); X.doors[0].parent && X.doors[0].add(sg); X.sign = sg; sg.position.x = .49;
    box(.66, .40, .02, art(660, 400, (x, w, h) => { x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, w, h); x.strokeStyle = '#EFA744'; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#16213E'; x.textAlign = 'center'; x.font = '400 150px "Cormorant Garamond",Georgia,serif'; x.fillText('Closed', w / 2, 200); x.font = '500 54px Inter,Arial'; x.fillText('Opens at sunrise', w / 2, 306); }), [0, 0, 0], sg);
    X.lamp = box(.95, .055, .10, null, [0, 3.0, 3.74], S, 'amb', 0);
    X.shadow = plane(3.2, 2.4, 'shade', { tr: 1, tx: art(512, 384, (x, w, h) => { x.shadowColor = '#000'; x.shadowBlur = 16; x.fillStyle = '#000'; x.beginPath(); x.ellipse(w / 2, h * .22, 20, 26, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(w / 2, h * .22); x.lineTo(46, h * .40); x.quadraticCurveTo(w * .30, h * .56, w * .44, h * .66); x.lineTo(w * .36, h * .92); x.quadraticCurveTo(w / 2, h * .84, w * .64, h * .92); x.lineTo(w * .56, h * .66); x.quadraticCurveTo(w * .70, h * .56, w - 46, h * .40); x.fill(); }) }, [0, .012, 9], [-Math.PI / 2, 0, 0]);
    let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, c = [1, 2, 3];
    for (let i = 0; i < 15; i++) { const u = .44 + i / 15 * .38, p = along(FLY, u * 5), sd = i % 2 ? 1 : -1, w = 9 + rnd() * 9; const m = plane(w, w * .42, 'puff', { tr: 1, tx: X.cl[i % 3], g: .92 }, [p[0] + sd * (9 + rnd() * 7), p[2] - 4 - rnd() * 4, -(p[1] + 6)], [0, 0, 0]); m._x = m.position.x; m._v = 0; wis.push(m); }
    { const P = [], uv = [], ix = [], A = new T.Vector3(), B = new T.Vector3(), W1 = new T.Vector3(); for (let i = 0; i < 90; i++) { const u = 1.5 + rnd() * 3.4, p = along(FLY, u), q = along(FLY, u + .06), an = rnd() * 6.28, rr = 1.6 + rnd() * 5, L = 1.2 + rnd() * 3.2; A.set(q[0] - p[0], q[2] - p[2], -(q[1] - p[1])).normalize(); B.set(p[0] + Math.cos(an) * rr, p[2] + Math.sin(an) * rr * .8, -p[1]); W1.set(-Math.sin(an), Math.cos(an), 0).multiplyScalar(.006 + rnd() * .008); const b = P.length / 3; for (const [e, f] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { P.push(B.x + W1.x * e + A.x * L * f, B.y + W1.y * e + A.y * L * f, B.z + W1.z * e + A.z * L * f); uv.push((e + 1) / 2, f); } ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(P, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setAttribute('lmuv', ge.getAttribute('uv')); ge.setIndex(ix); X.streak = new T.Mesh(ge, M('streak', { tr: 1, g: .55 })); X.streak.frustumCulled = false; X.streak.renderOrder = 40; S.add(X.streak); noMir.push(X.streak); }
    suit = makeSuit(T, S, U, TONE);
  };
  const SEE = { ext: [-99, -.6], ent: [-99, 12.5], r1: [-3, 23], r2: [8, 34], r3: [15, 46], r4: [26, 58], r5: [38, 75], bay: [50, 80] };
  let dpr = 1, asp = 1, slow = 0, lastN = 0;
  function resize(q) { if (q) dpr = q; const w = innerWidth, h = innerHeight; asp = w / h; R.setPixelRatio(dpr); R.setSize(w, h, false); rt.setSize(Math.round(w * dpr / 2), Math.round(h * dpr / 2)); U.res.value.set(w * dpr, h * dpr); cam.aspect = asp; }
  resize(Math.min(devicePixelRatio || 1, mob ? 1.5 : 1.75));
  const FIT = new T.Matrix4(), pos = new T.Vector3(), look = new T.Vector3();
  let want = 0;
  function draw(v, time, yaw = 0, pitch = 0, win = null) {
    if (want) { resize(want); want = 0; }
    pos.set(v[0], v[2], -v[1]); look.set(v[3], v[5], -v[4]); cam.position.copy(pos); cam.up.set(0, 1, 0); cam.lookAt(look); cam.rotateY(yaw); cam.rotateX(pitch); if (st.roll) cam.rotateZ(st.roll);
    cam.fov = TALL ? v[6] : asp >= 1.2 ? v[6] : mix(v[6], Math.min(88, v[6] * 1.42), clamp((1.2 - asp) / .7)); cam.updateProjectionMatrix(); if (win) cam.projectionMatrix.premultiply(FIT.makeScale(win[0], win[0], 1).setPosition(win[1], win[2], 0)); cam.updateMatrixWorld();
    if (st.to > 0) U.td.value.set(st.ax, st.ay, .5).unproject(cam).sub(cam.position).normalize();
    const y = v[1], out = y < -.6, N = x => Math.sin(x * 7.1) * .5 + Math.sin(x * 12.7 + 1) * .3 + Math.sin(x * 23.3 + 2) * .2;
    U.t.value = time; U.ex.value = v[7]; U.fl.value = still ? 1 : 1 + .13 * N(time);
    U.nt.value = st.nt; U.dw.value = st.dw; U.dk.value = st.dk; U.to.value = st.to; U.su.value = st.su; U.lp.value = st.nt * st.lamp * (still ? 1 : 1 + .05 * N(time * .6));
    if (X.doors) { X.doors.forEach((d, i) => { d.rotation.y = (i ? 1 : -1) * 1.92 * st.door; d.visible = y < 3; }); X.sign.visible = st.nt > .4; X.lamp.visible = y < -.6; X.lamp.material.uniforms.g.value = .25 + st.nt * st.lamp * 3.2; const on = y > -19 && y < -7 && st.pose < 1.9; X.shadow.visible = on; if (on) { const hh = Math.max(0, v[2] - 1.55); X.shadow.position.set(v[0] - hh * .55, .012, -Math.min(y + 1.4, -4.3) - hh * .5); X.shadow.scale.setScalar(.8 + hh * .16); X.shadow.material.uniforms.g.value = clamp(1 - hh / 3.6) * clamp((y + 12) / 2.4) * mix(.55, .8, st.nt); } }
    for (const g in SEE) if (G[g]) G[g].visible = y > SEE[g][0] && y < SEE[g][1];
    if (X.sky) { X.sky.visible = y < 12 || y > 50; X.sky.position.copy(cam.position); }
    const bb = (L, on) => L.forEach(m => { m.visible = on; if (on) { m.quaternion.copy(cam.quaternion); m.position.x = m._x + (still ? 0 : Math.sin(time * .05 * m._v) * 5); } });
    bb(near, y < 4); bb(wis, st.fly && y < -9); if (X.streak) X.streak.visible = !!st.fly && y < -9 && !still; bb(far, y > 50); deep.forEach(m => m.visible = y > 26 && y < 58); if (X.intro) X.intro.visible = y < 9; if (X.front) X.front.visible = out;
    if (!out) { const s = noMir.map(m => m.visible), sk = X.sky && X.sky.visible; noMir.forEach(m => m.visible = false); if (X.sky) X.sky.visible = false; U.mir.value = 1; U.rt.value = dummy; S.scale.y = -1; S.updateMatrixWorld(true); R.setRenderTarget(rt); R.setClearColor(y > 60 ? 0xbcd6ea : 0x05070c, 1); R.clear(); R.render(S, cam); S.scale.y = 1; S.updateMatrixWorld(true); U.mir.value = 0; U.rt.value = rt.texture; noMir.forEach((m, i) => m.visible = s[i]); if (X.sky) X.sky.visible = sk; }
    if (suit) suit.frame(cam, time, out ? st.pose : 2, still ? 0 : st.speed, (v[2] - 1.62) * 3.28, asp, st.roll);
    R.setRenderTarget(null); R.clear(); R.render(S, cam);
    const n = performance.now(), d = n - lastN; lastN = n; if (d < 400) { slow = slow * .95 + (d > 34 ? 1 : 0) * .05; if (slow > .8 && dpr > .8) { slow = 0; want = Math.max(.8, dpr * .78); } }
  }
  /* the parts of the walls that can be tapped */
  const two = new T.MeshBasicMaterial({ side: T.DoubleSide }), hits = PH.filter(p => p.c).map(p => { const m = new T.Mesh(new T.PlaneGeometry(p.w, p.h), two), u = new T.Vector3(p.u[0], 0, -p.u[1]), z = new T.Vector3().crossVectors(u, new T.Vector3(0, 1, 0)); m.position.set(p.c[0], p.c[2], -p.c[1]).addScaledVector(z, .07); m.matrixAutoUpdate = true; m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u, new T.Vector3(0, 1, 0), z)); m.updateMatrixWorld(true); m._p = p; return m; });
  { const m = new T.Mesh(new T.PlaneGeometry(FLOOR.w, FLOOR.h), two); m.rotation.x = -Math.PI / 2; m.position.set(0, .01, -FLOOR.y); m.updateMatrixWorld(true); m._p = PH.find(p => p.k === FLOOR.k); hits.push(m); }
  const ray = new T.Raycaster(), q = new T.Vector2();
  function pick(x, y) { q.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(q, cam); const f = pos.z, h = ray.intersectObjects(hits, false).filter(i => i.object._p.m - 1 === ROOMS.findIndex(r => -f < r.to))[0]; return h ? h.object : null; }
  const vv = new T.Vector3(); function ahead(y) { const r = ROOMS.findIndex(r => y < r.to); let best = null, bd = TALL ? 2 : 1.15; const lim = TALL ? 1.8 : 1.05; for (const h of hits) { if (h._p.m - 1 !== r) continue; vv.setFromMatrixPosition(h.matrixWorld).project(cam); if (vv.z > 1 || Math.abs(vv.x) > lim || Math.abs(vv.y) > 1) continue; const d = Math.hypot(vv.x, vv.y * .8); if (d < bd) { bd = d; best = [Math.max(-.8, Math.min(.8, vv.x)), vv.y]; } } return best || [0, -.04]; }
  function rect(o) { const g = o.geometry.getAttribute('position'), v = new T.Vector3(); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < 4; i++) { v.fromBufferAttribute(g, i).applyMatrix4(o.matrixWorld).project(cam); const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); } return { x: a, y: b, w: c - a, h: d - b }; }
  /* first what is seen from the window, then room after room */
  const ready = {}, mark = g => { ready[g] = 1; };
  const first = (async () => { await Promise.all([sky(), group('ext'), group('ent').then(() => mark('ent'))]); const it = await tex('tx/intro.webp'); X.intro = plane(3.5, 1.318, 'ink', { tr: 1, tx: it }, [-1.35, 1.9, -7.98], [0, 0, 0]); X.front = plane(5, 1.4, 'ink', { tr: 1, tx: await tex('tx/front.webp') }, [0, 3.75, 3.335], [0, 0, 0]); await Promise.race([Promise.all(['400 40px "Cormorant Garamond"', '500 40px "Cormorant Garamond"', '500 20px Inter', '600 20px Inter'].map(q => document.fonts.load(q))), new Promise(r => setTimeout(r, 1500))]).catch(() => {}); arrive(); await group('r1'); mark('r1'); for (const m of Object.values(G)) m.visible = true; try { await R.compileAsync(S, cam); } catch (e) {} })();
  let lost = 0; const rest = first.then(async () => { for (const g of ['r2', 'r3', 'r4', 'r5', 'bay']) { if (g === 'r4') await under(); try { await group(g); } catch (e) { await new Promise(r => setTimeout(r, 1500)); await group(g); } mark(g); } }).catch(() => { lost = 1; });
  /* how far someone can walk with what has arrived */
  const limit = () => { const o = ['r1', 'r2', 'r3', 'r4', 'r5', 'bay'], i = o.findIndex(g => !ready[g]); return i < 0 ? 1e9 : (i ? ROOMS[i - 1].to : ROOMS[0].from) - 1.2; };
  return world = { U, cam, st, T, cv, R, draw, resize, pick, rect, ahead, first, rest, limit, lost: () => lost, mob, drop() { world = null; R.dispose(); R.forceContextLoss(); } };
}

/* ---------- the visit ---------- */
let open = null;
/* fetch what is needed first, quietly, a moment before it may be asked for */
export function warm() { lib().catch(() => {}); const s = innerWidth < 760 || matchMedia('(pointer:coarse)').matches ? 1024 : 2048; ['ext', 'ent', 'r1'].forEach(g => [`lm/${s}/${g}.webp`, `geo/${g}.bin`, `geo/${g}.json`].forEach(u => fetch(BASE + u).catch(() => {}))); ['cl1', 'cl2', 'cl3', 'front', 'title', 'intro'].forEach(n => new Image().src = `${BASE}tx/${n}.webp`); }
export function openMuseum({ door = null, home = 'Back', sound = null, close = null, list = false, start = false, walk = null, night = null } = {}) {
  const hr = new Date().getHours(), qs = location.search; let dark = night ?? (/[?&]night\b/.test(qs) ? true : /[?&]day\b/.test(qs) ? false : hr >= 19 || hr < 6), seen = false, quick = false; const NIGHT = dark; try { quick = sessionStorage.getItem('ppQuick') === '1'; } catch (e) {} /* the full jump plays every time; ppQuick is only set by the checks, to save time */
  if (open) return open;
  route(); if (!world) HOME = !!door;
  const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }); host.id = 'museum';
  const touch = matchMedia('(hover:none)').matches;
  root.innerHTML = `<style>${CSS}</style><div class="h" role="dialog" aria-modal="true" aria-label="Looking out: photographs by Prashanth Punja"><div class="sc" tabindex="0" aria-label="Scroll to walk through the museum"><div class="len"></div></div>
  <div class="bar"><button type="button" class="bk">← ${esc(home)}</button><span class="rt" aria-live="polite"></span><span class="pn rooms"><button type="button" data-r="-1" aria-label="Previous room">← Prev</button><button type="button" data-r="1" aria-label="Next room">Next →</button></span></div>
  <div class="lo"><button type="button" class="all">All photos</button><span class="hint${touch ? '' : ' dn'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M5.500 11.500 12 5l6.500 6.500"/></svg><span>${touch ? 'Swipe up to walk' : 'Scroll to walk'}</span></span><span class="r2"><button type="button" class="nl">Try the torch</button> <button type="button" class="sd" aria-pressed="false">Sound off</button></span></div>
  <button type="button" class="sk">Skip</button><div class="ask" role="group" aria-label="The museum is closed"><p>It’s night, and the museum is closed.</p><div><button type="button" data-n="torch">Sneak in with a torch</button><button type="button" data-n="dawn">Wait for morning</button></div></div>
  <div class="end"><button type="button">Leave the museum</button></div><p class="wait">Opening the next room</p>
  <div class="ls" tabindex="-1"></div><div class="vw" role="dialog" aria-label="Photo"><img alt=""><div class="cp"><div><h2 tabindex="-1"></h2><p></p></div><span class="pn"><button type="button" data-p="-1">← Prev</button><button type="button" data-p="1">Next →</button></span></div><button type="button" class="x">Close</button></div><div class="wh"></div></div>`;
  document.body.append(host); const $ = s => root.querySelector(s), H = $('.h'), sc = $('.sc'), len = $('.len'), vw = $('.vw'), im = $('.vw img'), ls = $('.ls');
  const back = document.activeElement, ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; const inert = []; for (const n of document.body.children) if (n !== host && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE' && !n.inert) { n.inert = true; inert.push(n); }
  let W = null, t = KEYS[0][0], tg = t, raf = 0, mode = 'door', T0 = performance.now(), last = T0, yaw = 0, pit = 0, py = 0, pp = 0, room = -1, au = null, aon = false, done = false, tin = 0, glide = null, mounted = false;
  const view = v => { let k = -1; const y = v[1]; for (let i = 0; i < ROOMS.length; i++) if (y >= ROOMS[i].from && y < ROOMS[i].to) k = i; const n = y < ROOMS[0].from ? 'Entrance' : k < 0 ? '' : `Room ${k + 1} of 5 · ${ROOMS[k].n}`; if (n !== $('.rt').textContent) { $('.rt').textContent = n; const b = root.querySelectorAll('[data-r]'); b[0].disabled = y < ROOMS[0].from; b[1].disabled = y > ROOMS[4].to; if (k >= 0 && self.gaEv && k !== room) gaEv('museum_room', { room: ROOMS[k].n }); room = k; } };
  const size = () => { len.style.height = Math.round((TEND - KEYS[0][0]) * (TALL ? 135 : innerWidth < 760 ? 190 : 235) + innerHeight) + 'px'; }, maxS = () => sc.scrollHeight - sc.clientHeight, toT = s => KEYS[0][0] + s / Math.max(1, maxS()) * (TEND - KEYS[0][0]), toS = x => (x - KEYS[0][0]) / (TEND - KEYS[0][0]) * maxS();
  const at = y => { for (let x = KEYS[0][0]; x < TEND; x += .05) if (along(KEYS, x)[1] >= y) return x; return TEND; };
  /* first how to walk, until the first room; then how to open a photo, until one is opened or the room is over */
  let ht = 0; const say = n => { ht = n; const h = $('.hint'); h.classList.toggle('off', n > 1); if (n > 1) return; h.classList.toggle('tap', n === 1); h.lastElementChild.textContent = n ? (touch ? 'Tap a photo to see it big' : 'Click a photo to see it big') : touch ? 'Swipe up to walk' : 'Scroll to walk'; };
  const tip = y => { if (!ht && y >= ROOMS[0].from) say(1); else if (ht === 1 && y >= ROOMS[0].to) say(2); };
  function frame(now) {
    raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now; tin += dt;
    if (mode === 'walk') {
      if (vw.classList.contains('lit') || ls.classList.contains('on')) return;
      if (glide) { const k = clamp((now - glide.t0) / glide.d); sc.scrollTop = mix(glide.a, glide.b, ss(k)); if (k >= 1) glide = null; }
      tg = toT(sc.scrollTop); const lim = W.limit(); let hold = false; if (along(KEYS, tg)[1] > lim) { const m = at(lim); if (tg > m) { tg = m; hold = true; } } $('.wait').classList.toggle('on', hold && t > tg - .15); if (hold && W.lost()) $('.wait').textContent = 'The next room did not load. “All photos” has every picture';
      t = still ? tg : t + (tg - t) * (1 - Math.exp(-dt * 5.5)); yaw += (py - yaw) * (1 - Math.exp(-dt * 4)); pit += (pp - pit) * (1 - Math.exp(-dt * 4)); const v = along(KEYS, t), st = W.st; if (lk) { lk.t += dt; const q = clamp(lk.t / .45); st.dk = mix(lk.a, lk.b, ss(q)); st.to = st.dk; st.nt = st.dk; if (q >= 1) lk = null; } if (st.to > 0) { if (fin && now - fin > 900) { auto = true; fin = 0; } const k = 1 - Math.exp(-dt * (auto ? 5 : 9)), a = auto ? W.ahead(v[1]) : [tx_, ty_]; st.ax += (a[0] - st.ax) * k; st.ay += (a[1] - st.ay) * k; } W.draw(v, tin, yaw, pit); view(v); if (au) au.tick(v[1], tin);
      { const e = v[1] > 65.15; if (e !== H.classList.contains('fin')) { H.classList.toggle('fin', e); $('.end').classList.toggle('on', e); } } tip(v[1]);
    } else if (door && door.step) door.step(dt, now);
  }
  /* ---- in through the door: the page underneath says where its window is ---- */
  let PATH, WALK; const paths = () => { PATH = seen ? SHORT : FLY; const k0 = KEYS[0], e = FLY.at(-1); WALK = [[0, ...e.slice(1)], [1.1, 0, -5.7, 1.66, 0, 3, 1.8, 58, 1.14], [2, .05, -3.4, 1.7, -.5, 4.4, 1.85, 60, 1.2], [3, ...k0.slice(1)]]; if (TALL) { PATH = upright(PATH); WALK = upright(WALK).map((k, i) => i === 3 ? [3, ...k0.slice(1)] : k); } };
  /* how the body moves in the air: arms wide, arms up, arms down; it leans into every turn */
  const fly = s => { const st = W.st, P = PATH, a = along(P, s); if (seen) { st.pose = 2; st.fly = 0; st.speed = 0; st.roll = 0; return a; } const b = along(P, Math.max(0, s - .12)), c = along(P, s + .12), d0 = along(P, Math.max(0, s - .35)), d1 = along(P, s + .35), sp = Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]) / .24, h0 = Math.atan2(a[0] - d0[0], a[1] - d0[1]), h2 = Math.atan2(d1[0] - a[0], d1[1] - a[1]); st.fly = s < 6 ? 1 : 0; st.speed = clamp(sp / 18); st.pose = s < 4.2 ? 0 : s < 5.75 ? ss(clamp((s - 4.2) / .75)) : 1 + ss(clamp((s - 5.75) / .6)); st.roll = s < 5.4 ? clamp((h0 - h2) * 1.1, -.3, .3) * ss(clamp((5.4 - s) / .7)) + Math.sin(s * 2.3) * .02 * st.speed : 0; return a; };
  function clip(pts) { W.cv.style.clipPath = pts ? 'polygon(' + pts.map(p => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')' : ''; }
  let k0 = 1; const inWin = (pts, f) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of pts) { a = Math.min(a, p[0]); c = Math.max(c, p[0]); b = Math.min(b, p[1]); d = Math.max(d, p[1]); } const w = innerWidth, h = innerHeight, tall = clamp((1.2 - w / h) / .7), fov = mix(46, 65, tall); if (!f) k0 = Math.min(1, (c - a) * .78 / ((seen ? .70 : .36) * h * Math.tan(.4014) / Math.tan(fov * Math.PI / 360))); const k = mix(k0, 1, ss(clamp(f / .85))), e = 1 - ss(clamp((f - .3) / .7)); return [k, ((a + c) / w - 1) * e, (1 - (b + d) / h) * e]; };
  /* the doors are shut: resolves to 'torch' or 'dawn', or to nothing if the visitor leaves */
  const question = draw => new Promise(res => { const ask = $('.ask'); let p = null; ask.classList.add('on'); ask.onclick = ev => { const b = ev.target.closest('[data-n]'); if (b) p = b.dataset.n; }; ask.querySelector('button').focus({ preventScroll: true }); const run = () => { const out = done || mode === 'list'; if (out || p) { ask.classList.remove('on'); if (!out && self.gaEv) gaEv('museum_night', { choice: p }); return res(out ? null : p); } draw(); requestAnimationFrame(run); }; requestAnimationFrame(run); });
  async function enter() {
    try { await lib(); W = build(); } catch (e) { console.error(e); return noGo(); }
    if (done) return;
    seen = quick; let failed = false; if (door) await door.shut(); const slowT = setTimeout(() => { const c = door ? door.centre() : [innerWidth / 2, innerHeight / 2], w = $('.wait'); w.textContent = 'Opening the museum'; w.style.left = c[0] + 'px'; w.style.top = c[1] + 'px'; w.classList.add('on'); }, 700); try { await W.first; } catch (e) { failed = true; console.error(e); } clearTimeout(slowT); { const w = $('.wait'); w.classList.remove('on'); setTimeout(() => { w.style.left = w.style.top = ''; w.textContent = 'Opening the next room'; }, 400); }
    if (done || mode === 'list') return; if (failed) { if (door) door.restore(); return noGo(); }
    W.cv.addEventListener('webglcontextlost', lost); W.resize(); size(); paths(); Object.assign(W.st, { nt: dark ? 1 : 0, dk: dark ? 1 : 0, dw: 0, to: 0, door: dark ? 0 : 1, lamp: 1, su: 0 }); const OE = PATH.at(-1)[0]; W.draw(fly(0), tin, 0, 0, door && inWin(door.outline(), 0));
    if (still || !door) { H.prepend(W.cv); W.cv.classList.add('on'); clip(null); if (list) clear(); if (still) { const st = W.st, end = FLY.at(-1).slice(1); st.fly = 0; st.pose = 2; st.roll = 0; if (TALL) end[6] = upright([FLY.at(-1)])[0][7]; W.draw(end, tin); if (dark) { const p = await question(() => W.draw(end, tin)); if (!p) return; if (p === 'dawn') { dark = false; st.dk = 0; if (au) au.morning(); /* less motion asked for: nobody walks, but the morning still takes its time. Only the light changes, then the doors are open */
        await new Promise(res => { let k = 0, l = performance.now(); const run = now => { k += Math.max(0, Math.min(.1, (now - l) / 1000)); l = now; if (done || mode === 'list') return res(); const q = clamp((k - .3) / 4.4); st.nt = 1 - ss(clamp((q - .06) / .74)); st.dw = Math.pow(Math.sin(Math.PI * clamp(q * .94 + .02)), 1.2); st.su = mix(-.10, .30, q); st.lamp = 1 - clamp(q * 2); if (k > 4.7 && !st.door) { if (au) au.creak(); st.door = 1; } W.draw(end, tin); k > 5.9 ? res() : requestAnimationFrame(run); }; requestAnimationFrame(run); });
        if (done || mode === 'list') return; st.nt = st.dw = 0; } else st.to = 1; } st.door = 1; return inside(); } } else { clip(door.outline()); door.mount(W.cv); mounted = true; }
    raf || (raf = requestAnimationFrame(frame)); let z = 0; const go = !door;
    const gone = () => done || mode === 'list', loop = f => new Promise(res => { let p = performance.now(); const run = now => { const dt = Math.max(0, Math.min(.1, (now - p) / 1000)); p = now; if (gone() || f(dt)) return res(); requestAnimationFrame(run); }; requestAnimationFrame(run); });
    mode = 'door'; let e = -1, land = false; if (go) e = 0; const sk = $('.sk'); sk.onclick = () => { if (e >= 0) e = Math.max(e, OE - .55); };
    /* out of the window and through the air */
    await loop(dt => {
      if (e < 0) { const p = door.outline(); W.draw(fly(0), tin, 0, 0, inWin(p, 0)); clip(p); if (door.opened()) e = 0; return false; }
      e += dt; let wn = null; if (door) { const q = clamp(e / 1.7), f = io(q); if (q < 1) { const p = door.zoom(f); wn = inWin(p, f || 1e-6); clip(p); } else if (!z) { z = 1; clip(null); H.prepend(W.cv); W.cv.classList.add('on'); door.gone(); } }
      sk.classList.toggle('on', !seen && e > (door ? 1.75 : .3) && e < OE - 1.4); const v = fly(Math.min(OE, e)); W.draw(v, tin, 0, 0, wn); if (au) { au.tick(v[1], tin, W.st.speed); if (!land && !seen && e > OE - .85) { land = true; au.land(); } } return e >= OE;
    }); sk.classList.remove('on'); if (gone()) return; seen = true;
    const st = W.st, end = PATH.at(-1).slice(1), aim = dt => { const k = 1 - Math.exp(-dt * 9), a = auto ? [0, .02] : [tx_, ty_]; st.ax += (a[0] - st.ax) * k; st.ay += (a[1] - st.ay) * k; };
    /* at night the doors are shut: a torch, or the morning */
    if (dark) {
      const pick = await question(() => { W.draw(end, tin, -tx_ * .05, ty_ * .03); if (au) au.tick(end[1], tin, 0); }); if (!pick) return; let k = 0;
      if (pick === 'torch') { if (au) au.click(); await loop(dt => { k += dt; aim(dt); st.to = k < .09 ? .7 : k < .17 ? .1 : clamp((k - .17) / .15); if (k > .7) { if (!st.door && au) au.creak(); st.door = Math.max(.001, ss(clamp((k - .7) / 1.3))); } W.draw(end, tin, -tx_ * .05, ty_ * .03); return k > 2.05; }); }
      else { dark = false; if (au) au.morning(); /* sit down on the steps, watch the sun come up beside the museum, walk back to the doors as they open. The sun is 41 degrees to the left: a phone is too narrow to see it, so the head turns to it */
        const sit = TALL ? [0, -15.5, .95, -8.6, 0, 3.6, 80, 1.05] : [0, -13.4, .95, 0, 0, 3.5, 66, 1.05], go2 = (a, b, q) => a.map((v, i) => mix(v, b[i], q));
        await loop(dt => { k += dt; const q = clamp((k - .5) / 4), up = ss(clamp((k - 4.7) / 1.5)); st.nt = 1 - ss(clamp((q - .06) / .74)); st.dw = Math.pow(Math.sin(Math.PI * clamp(q * .94 + .02)), 1.2); st.su = mix(-.10, .30, q); st.lamp = 1 - clamp(q * 2); st.dk = 0; if (k > 4.5) { if (!st.door && au) au.creak(); st.door = Math.max(.001, ss(clamp((k - 4.5) / 1.4))); } W.draw(go2(go2(end, sit, ss(clamp(k / 1.2))), end, up), tin); if (au) au.tick(-8, tin, 0); return k >= 6.2; }); st.nt = st.dw = 0; }
      if (gone()) return;
    }
    /* on foot, in at the door */
    let k = 0; await loop(dt => { k += dt; aim(dt); const v = along(WALK, k); W.draw(v, tin, dark ? -tx_ * .10 * Math.min(1, k) : 0); if (au) au.tick(v[1], tin, 0); return k >= 3; });
    if (!done && mode !== 'list') inside();
  }
  let tx_ = 0, ty_ = 0, auto = matchMedia('(hover:none)').matches, fin = 0; const finger = e => { const q = e.touches[0]; if (!q) { fin = performance.now(); return; } auto = false; fin = 0; tx_ = q.clientX / innerWidth * 2 - 1; ty_ = 1 - q.clientY / innerHeight * 2; }; ['touchstart', 'touchmove', 'touchend'].forEach(n => H.addEventListener(n, finger, { passive: true }));
  const lit = () => $('.nl').textContent = dark ? 'Lights on' : 'Try the torch';
  H.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; auto = false; tx_ = e.clientX / innerWidth * 2 - 1; ty_ = 1 - e.clientY / innerHeight * 2; });
  let lk = null; $('.nl').addEventListener('click', () => { if (mode !== 'walk') return; dark = !dark; if (au) au.click(); lk = { t: 0, a: W.st.dk, b: dark ? 1 : 0 }; lit(); });
  function inside() { lit(); say(0); mode = 'walk'; H.classList.add('in'); if (door) door.gone(); sc.scrollTop = 0; t = tg = KEYS[0][0]; last = performance.now(); raf || (raf = requestAnimationFrame(frame)); sc.focus({ preventScroll: true }); if (self.gaEv) gaEv('museum_in'); }
  /* ---- from the plain page into the rooms, and back to it ---- */
  const cloud = (a, b, d) => { const w = $('.wh'); w.style.visibility = 'visible'; return still ? (w.style.opacity = b, Promise.resolve()) : w.animate([{ opacity: a }, { opacity: b }], { duration: d, fill: 'forwards' }).finished; };
  const clear = () => cloud(1, 0, 500).then(() => { $('.wh').style.visibility = 'hidden'; });
  const noGo = () => { showList(true); if (list) { $('.wh').style.visibility = 'hidden'; const g = $('.go'); if (g) g.outerHTML = '<p class="ld">The museum could not open in this browser, but every photo is here.</p>'; } };
  async function goIn(quiet) { if (mode !== 'list') return; mode = 'door'; dark = NIGHT; /* it asks again at every visit after dark */ lsY = ls.scrollTop; if (walk && !quiet) walk(true); await cloud(ls.classList.contains('on') ? 0 : 1, 1, 300); ls.classList.remove('on'); H.classList.remove('in'); $('.bar').classList.remove('dk'); $('.lo').style.display = ''; $('.all').style.visibility = 'hidden'; $('.rt').style.visibility = $('.rooms').style.visibility = ''; $('.bk').textContent = '← All photos'; if (aon && au) au.on(true); enter(); }
  let lsY = 0; async function toList(quiet) { if (mode === 'list' || done) return; mode = 'list'; if (cur >= 0) hide(); if (walk && !quiet) walk(false); if (au) au.on(false); await cloud(0, 1, 320); cancelAnimationFrame(raf); raf = 0; if (W) W.cv.remove(); if (W && W.mob) { W.cv.removeEventListener('webglcontextlost', lost); W.drop(); W = null; } glide = null; $('.wait').classList.remove('on'); showList(true); ls.scrollTop = lsY; const g = $('.go'); if (g) g.focus({ preventScroll: true }); clear(); }
  const exit = () => list && mode !== 'list' ? toList() : leave();
  /* ---- back: a white cloud, then the window again ---- */
  async function leave() {
    if (done) return; done = true; if (list) { if (au) au.end(); if (!still) await H.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished; return bye(); } H.classList.remove('in'); if (au) au.end(); const wh = $('.wh'); wh.style.visibility = 'visible'; if (!still) await wh.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, fill: 'forwards' }).finished; ls.classList.remove('on'); vw.classList.remove('on', 'lit'); cancelAnimationFrame(raf);
    if (mounted) { mode = 'door'; W.st.pose = 2; W.st.fly = 0; W.st.roll = 0; W.st.to = 0; seen = true; const RT = TALL ? upright(SHORT) : SHORT; W.draw(along(RT, .9), tin); await door.back(); clip(door.zoom(1)); wh.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' }); const t0 = performance.now(); await new Promise(res => { const run = n => { const k = clamp((n - t0) / 1150), f = 1 - io(k); const p = door.zoom(f); W.draw(along(RT, .9 * f), tin += .016, 0, 0, inWin(p, f || 1e-6)); clip(p); k < 1 ? requestAnimationFrame(run) : res(); }; requestAnimationFrame(run); }); }
    if (door) await door.end(() => { if (W) { W.cv.classList.remove('on'); clip(null); } });
    if (!door && !still) await H.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished; bye();
  }
  function bye() {
    cancelAnimationFrame(raf); if (W) { W.cv.remove(); W.cv.removeEventListener('webglcontextlost', lost); if (W.mob || W.dead) W.drop(); } inert.forEach(n => n.inert = false); document.documentElement.style.overflow = ov; host.remove(); removeEventListener('keydown', key, true); removeEventListener('resize', rs); open = null; if (back && back.isConnected) back.focus({ preventScroll: true }); if (close) close();
  }
  /* ---- one photo ---- */
  const lost = e => { e.preventDefault(); W.dead = true; mounted = false; cancelAnimationFrame(raf); if (!done) { if (door) door.restore(); mode = 'list'; noGo(); } };
  let cur = -1, from = null; const fit = p => { const w = innerWidth, h = innerHeight, low = h < 480 && w > h, m = w < 760 ? 14 : 56, top = low ? 12 : w < 760 ? 64 : 34, bot = low ? 90 : w < 760 ? 190 : 130, k = Math.min((w - m * 2) / p.r, h - top - bot), W_ = k * p.r; return { x: (w - W_) / 2, y: top + (h - top - bot - k) / 2, w: W_, h: k }; };
  const put = r => Object.assign(im.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
  function show(i, r, first) { if (mode === 'walk' && ht === 1) say(2); cur = (i + PH.length) % PH.length; const p = PH[cur], f = fit(p); im.src = `${BASE}ph/${p.k}.webp`; im.alt = p.t + (p.p ? ', ' + p.p : ''); $('.cp h2').textContent = p.t; $('.cp p').textContent = [p.p, p.a].filter(Boolean).join('. '); put(f); vw.classList.add('on'); if (r && !still) im.animate([{ transform: `translate(${r.x - f.x}px,${r.y - f.y}px) scale(${r.w / f.w},${r.h / f.h})` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.75,.2,1)' }); else if (!first && !still) im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); requestAnimationFrame(() => cur >= 0 && (vw.classList.add('lit'), H.classList.add('pv'))); if (first) $('.cp h2').focus({ preventScroll: true }); if (self.gaEv) gaEv('museum_photo', { photo: p.t }); }
  function hide() { if (cur < 0) return; const el = from; cur = -1; vw.classList.remove('lit'); H.classList.remove('pv'); const end = () => { vw.classList.remove('on'); im.removeAttribute('src'); }; still ? end() : setTimeout(end, 260); (el || sc).focus({ preventScroll: true }); from = null; last = performance.now(); }
  /* ---- all photos ---- */
  function showList(only) { if (only) mode = 'list'; if (!ls.innerHTML) ls.innerHTML = (list ? '<p class="kk">Photography</p>' : '') + `<h1>Looking <i>out</i></h1><p class="ld">${list ? '25 photos in five rooms. See them all here, or walk through the museum they hang in.' : 'Every photo in the museum, room by room.'}</p>${list ? '<button type="button" class="go">Walk through the museum →</button>' : ''}` + ROOMS.map((r, i) => `<h2>${esc(r.n)}</h2><p>${esc(r.d)}</p><div class="gr">${PH.map((p, j) => p.m === i + 1 ? `<button type="button" data-i="${j}" style="--r:${p.r.toFixed(3)}"><span class="fm" data-n="${j + 1}"><img src="${BASE}ph/${p.k}.webp" alt="" loading="lazy"></span><b>${esc(p.t)}</b><span>${esc([p.p, p.a].filter(Boolean).join('. '))}</span></button>` : '').join('')}</div>`).join(''); ls._only = only; ls.classList.add('on'); ls.scrollTop = 0; ls.focus({ preventScroll: true }); $('.bar').classList.add('dk'); $('.rt').style.visibility = $('.rooms').style.visibility = 'hidden'; $('.bk').textContent = only ? '← ' + home : '← Back to the museum'; if (only) { H.classList.add('in'); $('.lo').style.display = 'none'; } }
  function hideList() { if (ls._only) return leave(); ls.classList.remove('on'); $('.bar').classList.remove('dk'); $('.rt').style.visibility = $('.rooms').style.visibility = ''; $('.bk').textContent = '← ' + home; last = performance.now(); sc.focus({ preventScroll: true }); }
  const jump = d => { const v = along(KEYS, tg)[1], i = ROOMS.findIndex(r => v < r.to), a = i < 0 ? 5 : v < ROOMS[0].from ? -1 : i, n = clamp(a + d, -1, 5), y = n < 0 ? 0 : n > 4 ? 0 : TALL ? ROOMS[n].seeT : ROOMS[n].see; const b = n > 4 ? maxS() : toS(at(y)); still ? sc.scrollTop = b : glide = { t0: performance.now(), a: sc.scrollTop, b, d: clamp(Math.abs(b - sc.scrollTop) * .9, 900, 3200) }; };
  const setS = v => { aon = v; $('.sd').textContent = v ? 'Sound on' : 'Sound off'; $('.sd').setAttribute('aria-pressed', v); if (v && !au) au = ambience(); if (au) au.on(v); };
  /* ---- hands ---- */
  let dn = null; const stop = () => glide = null; sc.addEventListener('wheel', stop, { passive: true }); sc.addEventListener('touchstart', stop, { passive: true });
  sc.addEventListener('pointerdown', e => dn = [e.clientX, e.clientY]); sc.addEventListener('click', e => { if (mode !== 'walk' || dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 9) return; const o = W.pick(e.clientX, e.clientY); if (o) { let r = W.rect(o); if (!o._p.c || !isFinite(r.w) || r.w > innerWidth * 3) r = null; show(PH.indexOf(o._p), r, true); } });
  sc.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; py = -(e.clientX / innerWidth - .5) * (dark ? .95 : .22); /* with a torch the head turns with the hand */ pp = -(e.clientY / innerHeight - .5) * .09; if (mode === 'walk') sc.style.cursor = W.pick(e.clientX, e.clientY) ? 'zoom-in' : ''; });
  let tx = 0; vw.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true }); vw.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); }); vw.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) show(cur + +b.dataset.p); else if (e.target === vw || e.target.closest('.x')) hide(); });
  ls.addEventListener('click', e => { if (e.target.closest('.go')) return goIn(); const b = e.target.closest('[data-i]'); if (b) { from = b; const r = b.firstChild.getBoundingClientRect(); show(+b.dataset.i, { x: r.x, y: r.y, w: r.width, h: r.height }, true); } });
  $('.bk').addEventListener('click', () => ls.classList.contains('on') ? hideList() : exit()); $('.end button').addEventListener('click', exit); $('.all').addEventListener('click', () => showList(false)); $('.sd').addEventListener('click', () => setS(!aon)); $('.rooms').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) jump(+b.dataset.r); });
  const key = e => { if (e.altKey || e.ctrlKey || e.metaKey) return; const v = cur >= 0, l = ls.classList.contains('on'), k = e.key; let hit = true; if (k === 'Escape') v ? hide() : l ? hideList() : exit(); else if (k === 'ArrowRight' || k === 'ArrowLeft') { const d = k === 'ArrowRight' ? 1 : -1; v ? show(cur + d) : l ? hit = false : mode === 'walk' && jump(d); } else hit = false; if (hit) e.preventDefault(); e.stopImmediatePropagation();
    if (k === 'Tab') { const f = [...(v ? vw : l ? H : H).querySelectorAll('button')].filter(b => b.offsetWidth && getComputedStyle(b).visibility !== 'hidden' && (!v || vw.contains(b)) && (v || !vw.contains(b)) && (!l || v || ls.contains(b) || b.classList.contains('bk'))), a = root.activeElement, i = f.indexOf(a); if (f.length) { e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } } };
  addEventListener('keydown', key, true); const rs = () => { if (W) W.resize(); let k = (t - KEYS[0][0]) / (TEND - KEYS[0][0]); const y = along(KEYS, t)[1], was = TALL; route(); if (was !== TALL) { t = tg = at(y); k = (t - KEYS[0][0]) / (TEND - KEYS[0][0]); } size(); if (mode === 'walk') sc.scrollTop = k * maxS(); if (cur >= 0) put(fit(PH[cur])); }; addEventListener('resize', rs);
  if (sound) setS(true); if (self.gaEv) gaEv('museum_open', { from: home });
  open = { leave, host, toList, goIn, get walking() { return mode !== 'list'; }, _: { set: x => { sc.scrollTop = toS(x); t = tg = x; }, at, W: () => W, mode: () => mode, fly: s => fly(s), ready: () => !!PATH, draw: (x, tm) => { const v = x < 0 ? along(OUT, OE + x) : along(KEYS, x); W.draw(v, tm); return v; } } }; host._ = open._;
  if (list && start) { mode = 'list'; H.style.background = '#DCE8F1'; $('.wh').style.cssText = 'opacity:1;visibility:visible'; ls._only = true; goIn(true); } else list ? showList(true) : enter(); return open;
}
