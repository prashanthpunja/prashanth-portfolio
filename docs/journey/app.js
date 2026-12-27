/* One continuous shot on flat colour. Scroll position T (in screens) drives everything; each object hands over to the next. */
import * as THREE from './three.module.min.js';
import {makeObjects} from './objects.js';
import {makeTouch} from './touch.js';
import {CASES as CS,EXIT} from './data.js';
const ROWS=CS.length,LAST=ROWS+EXIT.length-1,SEAT=1.65/LAST,atSeat=t=>L(11.35,13.0,t)*LAST; /* ten rows, then the three seats of the exit row */
import {makeSound} from './sound.js';
import {makeBelt} from './belt.js';
import {makeDetails} from './details.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=v=>{v=clamp(v);return v*v*(3-2*v);},R=(a,b,t)=>sm((t-a)/(b-a)),L=(a,b,t)=>clamp((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t,D2=Math.PI/180;
const back=v=>{v=clamp(v);const c=1.4;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2);};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOTAL=36.1;
/* scroll distance to story time: going into the cockpit and leaving through the cabin get more room, so nothing jumps. [scroll, time] */
/* two clocks. The story clock s runs from the runway to the belt in the order a visitor sees it; each scene keeps its own time t. clk(s) says which scene time is showing.
   Order since 27 Dec 2026: hello, route, career towers, cockpit, cabin, magazine, meal, window, night. Between scenes t rests where nothing but the plane is on show */
const clk=s=>s<4.35?s:s<6.15?s+9.15:s<6.9?13.49:s<16.05?s-2.55:s<16.5?15.4:s-1.1,inv=t=>t<4.35?t:t<13.5?t+2.55:t<15.35?t-9.15:t+1.1;
let SS=0;const PACE=[[0,0],[2.55,2.6],[4.5,4.35],[5.3,5.1],[6.65,5.95],[6.88,6.15],[7.45,6.9],[9.45,8.21],[10.0,8.53],[13.15,11.85],[14.35,12.35],[14.95,12.58],[16.55,12.95],[17.4,13.21],[18.05,13.5],[18.45,13.9],[20.65,15.55],[21.2,16.05],[21.7,16.5],[24.8,19.6],[25.05,21.12],[30.83,26.9],[35.03,28.7],[42.43,36.1]],LEN=PACE[PACE.length-1][0];
const pw=(v,a,b)=>{for(let i=1;i<PACE.length;i++){const p=PACE[i-1],q=PACE[i];if(v<=q[a]||i===PACE.length-1)return p[b]+(q[b]-p[b])*(v-p[a])/(q[a]-p[a]);}};
$('#track').style.height=(LEN*100+100)+'vh';

/* ================= colour: flat painted backdrop, recoloured by a tide of dots ================= */
const C={sky:'#1C6DB7',deep:'#1848B8',cream:'#F0E6D3',amber:'#EFA744',night:'#0F1836',clay:'#B04430'};
const BG=[['sky',0,0,0,0],['amber',4.27,4.95,0,0],['sky',6.12,6.78,0,0],['clay',16.62,17.2,0,0],['cream',21.12,21.6,1,1],['night',26.15,26.7,1,3],['cream',30.84,31.0,0,0],['sky',33.8,34.4,0,0]];
const dark=c=>c==='cream'||c==='amber';
const bgc=$('#bg'),gb=bgc.getContext('webgl',{antialias:false});let BU={};
{const sh=(k,s)=>{const o=gb.createShader(k);gb.shaderSource(o,s);gb.compileShader(o);if(!gb.getShaderParameter(o,gb.COMPILE_STATUS))console.error(gb.getShaderInfoLog(o));return o;},p=gb.createProgram();
 gb.attachShader(p,sh(gb.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
 gb.attachShader(p,sh(gb.FRAGMENT_SHADER,`precision highp float;uniform vec2 R,O;uniform vec3 A,B;uniform float t,m,d;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){return n(p)*.5+n(p*2.1)*.26+n(p*4.4)*.15+n(p*9.1)*.09;}
 void main(){vec2 q=gl_FragCoord.xy,u=q/R.y;float f=m<.5?u.y:m<1.5?distance(u,O)/1.5:1.-q.x/R.x;f+= (fb(u*3.)-.5)*.22;
  float w=clamp((t*1.5-f-.12)*3.2,0.,1.);vec2 g=mat2(.866,.5,-.5,.866)*q/d;float k=length(fract(g)-.5);float s=t<=0.?0.:t>=1.?1.:(1.-smoothstep(w*.76-.05,w*.76+.05,k))*smoothstep(0.,.07,w);
  vec3 c=mix(A,B,s);float br=fb(vec2(u.x*2.2+u.y*.9,u.y*5.)*3.)-.5;c*=1.+br*.10;c+=(h(q)-.5)*.022;vec2 v=q/R-.5;c*=1.04-.16*dot(v,v);gl_FragColor=vec4(c,1.);}`));
 gb.linkProgram(p);gb.useProgram(p);gb.bindBuffer(gb.ARRAY_BUFFER,gb.createBuffer());gb.bufferData(gb.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gb.STATIC_DRAW);const l=gb.getAttribLocation(p,'p');gb.enableVertexAttribArray(l);gb.vertexAttribPointer(l,2,gb.FLOAT,false,0,0);
 for(const k of ['R','O','A','B','t','m','d'])BU[k]=gb.getUniformLocation(p,k);}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);

/* ================= stage ================= */
const gl=new THREE.WebGLRenderer({canvas:$('#gl'),alpha:true,antialias:true,powerPreference:'high-performance'});
gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;gl.localClippingEnabled=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,.5,700);
{const e=new THREE.Scene(),bx=(c,i,x,y,z,w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);e.add(m);};
 e.background=new THREE.Color(.42,.46,.54);bx(0xfff1da,7,-7,8,6,6,.2,6);bx(0xffffff,3.2,9,3,5,.2,8,5);bx(0x9fc4ff,1.6,0,-8,0,14,.2,14);bx(0xffffff,2.2,0,2,-10,12,3,.2);bx(0xe8d9bd,.95,0,1.5,12,9,7,.2);bx(0x1c2540,1,0,-5,12,14,3,.2);
 scene.environment=new THREE.PMREMGenerator(gl).fromScene(e,.03).texture;}
const key=new THREE.DirectionalLight(0xfff0d8,2.75);key.position.set(-38,52,64);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:1,far:240});key.shadow.bias=-.0006;key.shadow.normalBias=.09;scene.add(key,new THREE.HemisphereLight(0xdfeaff,0xb58a55,.35));
const U={H:{value:900},cell:{value:7}};

/* every cut-out can dissolve into dots (r) and can be grey halftone waiting to be painted (p).
   f: a fine cross-fade instead of dots. 1 goes out, 2 comes in, and the two are exact opposites pixel by pixel, so one thing turns into another with no gap, no double and no flicker. Its shadow fades the same way */
const FINE='float fn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));';
function dots(root,u={r:{value:1},p:{value:1}}){u.f=u.f||{value:0};const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});dm.onBeforeCompile=s=>{s.uniforms.uR=u.r;s.uniforms.uF=u.f;s.fragmentShader='uniform float uR,uF;\n'+s.fragmentShader.replace('void main() {','void main() {\n if(uF>.5&&uR<.999){'+FINE+'if(uF<1.5?fn>uR:fn<1.-uR)discard;}');};root.traverse(o=>{if(o.isMesh&&!o.userData.dot&&!o.customDepthMaterial)o.customDepthMaterial=dm;});const seen=new Set();root.traverse(o=>{if(!o.isMesh||o.userData.dot)return;o.userData.dot=1;for(const m of [].concat(o.material)){if(seen.has(m)||m.isShaderMaterial)continue;seen.add(m);if(m.userData.dot){continue;}m.userData.dot=1;m.envMapIntensity=m.metalness>.5?1.05:(m.map&&m.roughness>.65?.5:.62);
  m.onBeforeCompile=s=>{s.uniforms.uR=u.r;s.uniforms.uF=u.f;s.uniforms.uP=u.p;s.uniforms.uC=U.cell;s.uniforms.uH=U.H;
   s.fragmentShader='uniform float uR,uF,uP,uC,uH;\n'+s.fragmentShader.replace('void main() {','void main() {\n vec2 dq=mat2(.866,.5,-.5,.866)*gl_FragCoord.xy/uC;float dk=length(fract(dq)-.5);float dy=gl_FragCoord.y/uH;\n if(uR<.999){if(uF>.5){'+FINE+'if(uF<1.5?fn>uR:fn<1.-uR)discard;}else{float w=clamp(uR*2.-dy,0.,1.);if(dk>w*.76)discard;}}')
    .replace('#include <dithering_fragment>','#include <dithering_fragment>\n if(uP<.999){float l=dot(gl_FragColor.rgb,vec3(.3,.59,.11));float e=dy+.05*sin(gl_FragCoord.x*.021)+.03*sin(gl_FragCoord.x*.057+2.);float q=smoothstep(uP*1.3-.16,uP*1.3-.13,e);float s=1.-smoothstep(l*.80-.06,l*.80+.06,dk);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(.40,.46,.56),vec3(.97,.98,1.),s),q);}');};}});return u;}

/* halftone clouds */
const clouds=[];function makeClouds(){const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uC:U.cell},vertexShader:'attribute float a;varying vec2 v;uniform float k;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:''});
 const F=`varying vec2 v;uniform float uC,k,sd,fr;float h(float n){return fract(sin(n*91.7+sd*13.3)*4375.5);}float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 p=(v-.5)*vec2(2.,1.1);float d=0.,lt=0.;for(int i=0;i<9;i++){float f=float(i);vec2 c=vec2((f-4.)*.16+(h(f)-.5)*.10,-.16+(h(f+20.))*.26*(1.-abs(f-4.)/4.6));float r=.13+.15*(1.-abs(f-4.)/5.)*(.6+.5*h(f+40.));vec2 q=p-c;float e=1.-length(q)/r;if(e>d){d=e;lt=.5+.5*dot(normalize(vec3(q/r,sqrt(max(0.,1.-dot(q,q)/(r*r))))),normalize(vec3(-.5,.75,.6)));}}
  float w=n(p*9.+sd)*.6+n(p*21.)*.4;d=d<.02?0.:d+(w-.5)*.42;d*=smoothstep(-.42,-.16,p.y+.06*w);vec2 g=mat2(.866,.5,-.5,.866)*gl_FragCoord.xy/(uC*mix(1.,.72,fr));float q=length(fract(g)-.5);float a=smoothstep(.0,.34,d)*k;if(q>a*.8)discard;
  float s=smoothstep(.25,.85,lt+(w-.5)*.35);float dd=1.-smoothstep(s*.85-.06,s*.85+.06,length(fract(g*1.0+.5)-.5));gl_FragColor=vec4(mix(mix(vec3(.72,.85,.97),vec3(1.),max(dd,s*s)),vec3(.42,.66,.90),fr*.5),1.);}`;
 const B=[[-34,14,-60,34],[30,20,-90,40],[-28,1,-70,22],[-51,-3,-30,34],[53,2,-40,30],[-14,-22,10,24],[26,-28,22,24],[-40,24,-10,22],[38,30,-20,26],[-6,34,-80,34],[14,52,-50,34],[-30,50,14,22]];
 B.forEach((b,i)=>{const mt=m.clone();mt.uniforms={uC:U.cell,k:{value:1},sd:{value:i*1.7+1},fr:{value:b[2]<=-70?1:0}}; /* far clouds: paler and finer dots, the way distance looks in print */mt.fragmentShader=F;const o=new THREE.Mesh(new THREE.PlaneGeometry(b[3],b[3]*.55),mt);o.renderOrder=b[2]>0?5:-5;o.userData={b,mt};scene.add(o);clouds.push(o);});}

/* ================= layout ================= */
let O,u={},W=1,H=1,dist=100,mob=false,A={};
function size(){const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,sharp?2:quality);gl.setPixelRatio(r);gl.setSize(w,h,false);W=Math.round(w*r);H=Math.round(h*r);const k=Math.min(sharp?1.5:1,r);bgc.width=Math.round(w*k);bgc.height=Math.round(h*k);gb.viewport(0,0,bgc.width,bgc.height);
 const a=w/h;mob=a<.9;dist=Math.max(100,(mob?Math.max(48,84*a):86)/(.4987*a)); /* upright: 48 wide on a phone; on a tablet, step back until there is a phone's height to work with */cam.aspect=a;cam.position.set(0,0,dist);cam.updateProjectionMatrix();U.H.value=H;U.cell.value=Math.max(4,6.2*r*Math.min(1.2,Math.max(.8,h/900)));A.bgk=k;}
let quality=2,sharp=true; /* quality: how fine the picture is while it moves; at rest it is always drawn at the screen's own sharpness (up to 2x) */
const an=(x,y,s,mx=0,my=20,ms=s)=>mob?{x:mx,y:my,s:ms}:{x,y,s};
const put=(o,p,x=0,y=0,z=0)=>{o.position.set(p.x+x*p.s,p.y+y*p.s,z*p.s);o.scale.setScalar(p.s);};
const show=(o,a,b,t)=>{const v=t>a&&t<b;o.visible=v;return v;};
const nd=new THREE.Vector3();
function pin(el,o,v,k){el.style.pointerEvents=k>.5?'auto':'none';el.style.visibility=k>.001?'visible':'hidden';if(k<=.001){el.style.opacity=0;return;}nd.copy(v);o.localToWorld(nd).project(cam);el.style.opacity=k;el.style.transform=`translate(-50%,-100%) translate(${((nd.x*.5+.5)*innerWidth).toFixed(1)}px,${((.5-nd.y*.5)*innerHeight+(1-k)*22).toFixed(1)}px)`;}

/* the last stretch on to the magazine is one straight line: along the way the nose points in the printed picture, and down the line of sight, so on screen it never bends */
function landing(mg,cov){const V=(x,y,z)=>new THREE.Vector3(x,y,z),rot=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12,-.16,.05)),C=new THREE.Matrix4().compose(V(mg.x,mg.y,0),rot,V(mg.s,mg.s,mg.s)),end=V(...cov).applyMatrix4(C.clone().invert());end.z=end.z*.025+.06;end.applyMatrix4(C);
 const inv=rot.clone().invert(),nose=V(0,0,-1).applyQuaternion(Q([0,0,0,0,0,29,34,-448])).applyQuaternion(inv);nose.z=0;nose.normalize().applyQuaternion(rot);const eye=V(0,0,dist).sub(end).normalize();return {end,from:end.clone().addScaledVector(nose,-(mob?15:19)).addScaledVector(eye,mob?6:8)};}
/* ================= the plane's flight path: time, x, y, z, outer tilt, roll, pitch, turn, size ================= */
const Q=k=>{const X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(0,0,1),q=new THREE.Quaternion().setFromAxisAngle(X,k[4]*D2);return q.multiply(new THREE.Quaternion().setFromAxisAngle(Z,k[5]*D2)).multiply(new THREE.Quaternion().setFromAxisAngle(X,k[6]*D2)).multiply(new THREE.Quaternion().setFromAxisAngle(Y,k[7]*D2));};
let KEYS=[];
function flight(){const EX=dist*.4987*cam.aspect,d=A.dial,sE=1.7,r=7.35*d.s,ze=dist-1.2*sE*dist/r,fx=d.x*(dist-ze)/dist,fy=d.y*(dist-ze)/dist;
 const eng=[fx-5.75*sE,fy+2.02*sE,ze-6.49*sE],sf=mob?.7:1,mg=A.mag,cov=[mg.x+7.7*mg.s,mg.y-1.9*mg.s,7.6],tw=A.tow,rowX=(r,s)=>(-8.9+1.92*r)*s,cs=mob?2.9:3.5,cy=mob?18:9,ln=landing(mg,cov),LT=.2;
 const tp=(i,dx,dy)=>[tw.x+(i-1)*17*tw.s+dx,tw.y+([15,22,30][i]-17+13.6)*tw.s+dy];
 const t0=tp(0,-1,0),t1=tp(1,-1,0),t2=tp(2,-1,-1);
 /* take-off to cruise: up from the runway, a banked turn to the right, then level flight seen from the side, tail and all */
  KEYS=[[0,0,mob?-6:-9,0,0,0,9,0,1.32*sf],[.8,0,mob?-5:-7,1,0,0,13,0,1.36*sf],[1.35,mob?0:9.5,mob?3:-3.4,1,0,-13,15,-20,1.27*sf],[1.9,mob?0:17.5,mob?11:-.6,1,0,-12,15,-41,1.24*sf],[2.6,mob?0:20.2,mob?16:1.4,1,0,-1,13,-63,1.23*sf],[3.3,mob?-.4:20.8,mob?17.6:2.8,.5,0,7,10,-77,1.17*sf],[4.1,mob?-1:18.6,mob?19:5,0,0,10,13,-82,.98*sf],

  /* the view pulls back: the same plane, now small, passes the three towers; then the view closes in on it again and we go inside */
  [5.02,...t0,0,0,12,20,-88,.42],[5.32,...t1,0,0,12,20,-90,.42],[5.62,...t2,0,0,9,18,-90,.42],/* no standing still on the way in (he asked, 27 Dec 2026): the plane is still arriving when the window starts to open */[6.1,EX+12,t2[1]+(mob?3:4),0,0,9,16,-88,.44],
  /* always nose first (he asked, 27 Dec 2026): it leaves on the right, and comes in again from the left, so the cockpit flies into the middle of the view */
  [6.2,-EX-(mob?20:27),mob?15:-1,0,0,8,9,-80,1.25*sf],[7.25,mob?-9:-9,mob?18:2.8,0,0,8,9,-80,1.25*sf],[7.6,mob?-9:-9,mob?18:2.8,0,0,8,9,-80,1.25*sf],[8,mob?-9:-9,mob?18:2.8,0,0,8,9,-80,1.25*sf],
  [13.15,rowX(0,cs),cy,0,-10,-90,82,0,cs],[13.5,rowX(0,cs),cy,0,-10,-90,82,0,cs],[13.9,rowX(0,cs),cy,0,-10,-90,82,0,cs],...[[1,1],[ROWS-1,ROWS-1],[ROWS,10.03],[LAST,10.03]].map(k=>[13.9+k[0]*SEAT,rowX(k[1],cs),cy,0,-10,-90,82,0,cs]),[16.05,mob?0:8,mob?18:4,0,-6,-60,60,-20,1.1*sf],

  /* the roof is on again: away from the cabin, round, and on to the cover of the magazine */
  /* no circle (he asked, 27 Dec 2026): a level glide, nose towards the seat that comes in from the right, then one slide on to the cover. The turn on the way is the few degrees the cover needs */
  [16.36,mob?0:4.5,mob?21:8.5,12,0,-6,24,-84,.76*sf],[16.75,mob?-3:1,mob?20:7,18,0,-3,20,-84,.6*sf],[17.1,mob?-4:0,mob?13:2,20,0,-5,20,-85,.5*sf],
  [17.6-LT,...ln.from.toArray(),0,29,34,-88,.32*mg.s],[17.6,...ln.end.toArray(),0,29,34,-88,.29*mg.s],[17.7,...ln.end.toArray(),0,29,34,-88,.29*mg.s],
  [28.5,mob?6:22,46,46,0,-10,4,20,.95*sf],[29.2,mob?1:5,12,10,0,-4,9,8,.95*sf],[29.8,0,-7.6,0,0,0,7,0,.95*sf],[30.1,0,-8.2,-6,0,0,2,0,.95*sf],[30.6,0,-1.5,0,0,0,0,0,.95*big0()/7.4],[30.85,0,-1.5,0,0,0,0,0,.95*big0()/7.4],
  [34.8,A.bag.x+4,A.bag.y+4,-16,0,20,20,-70,.3],[35.3,mob?16:34,mob?40:15,-6,0,18,24,-100,.32],[35.75,mob?0:EX*.29,mob?45:18.6,-20,0,10,20,-250,.3],[36.3,mob?-14:EX*.26,mob?42:17.6,-10,0,-8,18,-268,.32]].map(k=>({k,q:Q(k)}));
 {const j=KEYS.findIndex(x=>x.k[0]===17.6),a=KEYS[j-1],b=KEYS[j];a.m=[0,1,2,3].map(i=>i?(b.k[i]-a.k[i])*1.55/LT:0);}}
const big0=()=>Math.max(mob?6.4:7.4,dist*.4987*cam.aspect*1.1/16); /* the passport starts so large that its cover is the whole night */
const OUT=t=>R(9.32,10.06,t)*205; /* how far back through the door and down the aisle */
const CABS=1.92*3.5/34,rowMid=()=>(-8.9+1.92*(CS.length-1)/2)*(mob?2.9:3.5);
const HOLD=13; /* how high the tray is held above the table before it is put down */
const GAPS=[[6.1,6.2],[7.63,12.57],[17.7,28.5],[30.85,34.8]];
/* where the cabin set is at a moment of the rise (w: how wide it is drawn) */
const cabAt=(t,w,m)=>{const q=E.cq||(E.cq={q:new THREE.Quaternion(),a:new THREE.Quaternion(),X:new THREE.Vector3(1,0,0),Z:new THREE.Vector3(0,0,1),v:new THREE.Vector3(),p:new THREE.Vector3(),s:new THREE.Vector3(),m:new THREE.Matrix4(),e:new THREE.Matrix4(),f:new THREE.Matrix4()}),ri=R(9.86,10.62,t),yw=R(9.94,10.62,t),k=mix(1,CABS*(mob?2.9/3.5:1),sm(ri)),piv=31;
 q.q.setFromAxisAngle(q.Z,-Math.PI/2*yw).multiply(q.a.setFromAxisAngle(q.X,ri*1.43));q.v.set(0,-30,piv).multiplyScalar(k).applyQuaternion(q.q);
 q.p.set(mix(0,rowMid(),ri)-q.v.x,mix(-30,mob?18:9,ri)-q.v.y,mix(130+piv-OUT(t),0,ri)-q.v.z);q.s.set(k*w,k,k);return m.compose(q.p,q.q,q.s);};
const NARROW=.4226;
/* the rise out of the cabin has two slow hand-overs: the walls and the cockpit into the aircraft's skin, then the floor and seats into the aircraft's own, once they lie exactly on each other */
const SHELL=t=>R(10.03,10.36,t),SEATS=t=>R(10.37,10.58,t);
function flyPlane(t,tm){const P=O.plane;if(GAPS.some(g=>t>g[0]&&t<g[1])){P.g.visible=false;return;}P.g.visible=true;let i=0;while(i<KEYS.length-2&&t>KEYS[i+1].k[0])i++;const a=KEYS[i],b=KEYS[i+1],h=b.k[0]-a.k[0],f=clamp((t-a.k[0])/h),pa=KEYS[i-1]||a,nb=KEYS[i+2]||b;
 const rest=x=>KEYS.some(y=>y!==x&&y.k[0]>x.k[0]&&y.k[0]-x.k[0]<.45&&[1,2,3,8].every(n=>y.k[n]===x.k[n]));const ra=rest(a),rb=rest(b),rp=pa!==a&&rest(pa); /* a hold is a hold: it is entered and left at a standstill, never drifted through */
 const v=j=>{const gap=(x,y)=>GAPS.some(g=>g[0]===x.k[0]&&g[1]===y.k[0]);if(ra)return a.k[j];const m0=a.m&&a.m[j]!==undefined?a.m[j]*h:rp?0:pa===a||gap(pa,a)?b.k[j]-a.k[j]:(b.k[j]-pa.k[j])/(b.k[0]-pa.k[0])*h,m1=b.m&&b.m[j]!==undefined?b.m[j]*h:rb?0:nb===b||gap(b,nb)?b.k[j]-a.k[j]:(nb.k[j]-a.k[j])/(nb.k[0]-a.k[0])*h,f2=f*f,f3=f2*f;return (2*f3-3*f2+1)*a.k[j]+(f3-2*f2+f)*m0+(-2*f3+3*f2)*b.k[j]+(f3-f2)*m1;};
 P.g.position.set(v(1),v(2),v(3));P.g.scale.setScalar(Math.max(.05,v(8)));if(b.k[0]<5.5)P.g.quaternion.copy(Q([0,0,0,0,v(4),v(5),v(6),v(7)]));else P.g.quaternion.slerpQuaternions(a.q,b.q,mix(f,sm(f),.5));
 /* the rise out of the cabin: the same aircraft around the same seats, so nothing is added at the end */
 if(tm>10&&tm<10.62){const q=(cabAt(10.62,NARROW,E.mEnd||(E.mEnd=new THREE.Matrix4())),E.cq),K=KEYS.find(k=>k.k[0]===13.15);cabAt(tm,NARROW,q.m);q.e.copy(E.mEnd).invert();q.f.compose(q.v.set(K.k[1],K.k[2],K.k[3]),K.q,q.s.setScalar(K.k[8]));q.m.multiply(q.e).multiply(q.f).decompose(P.g.position,P.g.quaternion,P.g.scale);}
 /* then we close in on the cockpit window until the glass is all there is, and pass through it */
 if(SS>6.9&&tm<5.45){const z0_=(tm-4.35)/.52,z=clamp(z0_),zz=z0_>1?1+(z0_-1)*1.65:z*z*(1.35-.35*z),s1=P.g.scale.x,s=s1*Math.pow(mob?120:125,zz),c=E.cp||(E.cp=new THREE.Vector3()),k=sm(L(4.35,4.8,tm));c.copy(COCK()).applyQuaternion(P.g.quaternion);const p=P.g.position,x0=p.x+c.x*s1,y0=p.y+c.y*s1,z0=p.z+c.z*s1;P.g.scale.setScalar(s);p.set(mix(x0,0,k)-c.x*s,mix(y0,0,k)-c.y*s,mix(z0,dist*(mob?.5:.25),k)-c.z*s);}}
let cockP=null;const COCK=()=>{if(!cockP){const P=O.plane;P.g.updateWorldMatrix(true,true);const pl=P.glass;cockP=P.g.worldToLocal(pl.o.localToWorld(new THREE.Vector3(...pl.p)));}return cockP;};

/* ================= the show ================= */
let T0=performance.now(),intro=0,caseI=-1,T=null,SND=null,DT=null,EN=null;const E={kick:[],man:0,manA:0,shade:0,shadeA:0,hov:null,row:null,rowC:null};const hv=(k,i)=>E.hov&&E.hov.k===k&&E.hov.i===i?1:0,ez=(o,k,v)=>{o[k]=(o[k]||0)+(v-(o[k]||0))*.18;return o[k];};
function show3d(t,time){const bob=still?0:1,P=O.plane;
 flyPlane(SS,t);P.g.matrixAutoUpdate=true;if(P.g.visible){const amp=bob*(t<1.1?mix(.4,.12,t/1.1):.12);const calm=t>9&&t<11.2?R(10.9,11.2,t):t>15.5&&t<16.7?1-R(15.9,16.2,t):1;P.g.position.y+=Math.sin(time*.9)*amp*calm;P.inner.rotation.z=Math.sin(time*.7)*.006*bob*calm;{const cs=(t<4.8||t>6)&&(t<29.3||t>31);if(P.cs!==cs){P.cs=cs;P.g.traverse(m=>{if(m.isMesh)m.castShadow=cs;});}}P.fans.forEach(f=>f.rotation.z=time*7+t*30);
  const gear=t<1.6?0:t<27?1:t<33?0:1,gu=R(1.5,2.1,t)*(1-R(27.6,28.1,t))+R(33,33.2,t);P.gears.forEach(g=>{const[x,v]=g.userData;g.rotation[x]=v*gu;g.visible=gu<.98;});
  u.plane.p.value=intro<1?.1+intro*.55:1;u.plane.r.value=Math.min(1-R(4.83,5.02,t)+(t>6?SHELL(t):0),1-R(16.52,16.6,t)+(t>20?1:0),1-R(29.52,29.74,t)+(t>31?1:0));
  const op=R(10.0,10.02,t)*(1-R(13.02,13.45,t));P.roof.visible=op<.99;P.roof.position.set(0,op*7,0);u.roof.p.value=intro<1?.1+intro*.55:1;u.roof.r.value=Math.min(u.plane.r.value,1-R(.35,1,op));{const rise=t>9.9&&t<10.7;u.plane.f.value=u.ins.f.value=rise?2:0;u.ins.r.value=rise?SEATS(t):u.plane.r.value;}P.inside.visible=op>0&&!(t<10.37);P.fairing.visible=!(op>0);
  const c=E.rowC??E.row??atSeat(t);{const there=op*clamp((c-ROWS+.75)*2);P.exit.forEach((g,j)=>{const k=op*clamp(1-Math.abs(c-ROWS-j)*1.15),d=g.userData;g.position.y=k*.8;g.scale.setScalar(1.18+.1*k);d.b.color.copy(d.own).lerp(d.dim,there*(1-k));});}P.rows.forEach((g,i)=>{if(i>=ROWS){g.position.y=-.12;return;}const k=op*clamp(1-Math.abs(c-i)*1.15)*(t<14?R(10.56,10.74,t):1);g.position.y=-.12+k*.75;g.userData.m.forEach((m,j)=>{if(j<2)m.color.setRGB(mix(.88,1,k),mix(.80,.60,k),mix(.68,.22,k));});});}
 // the cockpit: one room. Gauges on the panel, the autopilot on the hood above them, the sky outside
 {const o=O.ck,a=A.dial,on=t>4.82&&t<10.37;for(const k of [o,O.dials,O.auto])k.g.visible=on;
  if(on){const up=R(7.65,8.6,t),inn=1,rt=R(9.32,10.02,t),D=OUT(t),sc=a.s*mix(.5,1,inn),lift=mix(0,37.5,up),lean=still?0:Math.sin(time*.5)*.12;
   const cx=mix(mix(2,a.x,inn),0,rt),cy=mix(-2,a.y,inn)+lean*(1-rt)-lift*sc+rt*10-(mob?up*(37-rt*12):0);
   if(t<5.74){ /* the way in, told as a camera in the room: from above and behind the seats, down between them, up to the gauges */
     const u0=L(4.83,5.74,t),k=(u0*u0*u0-2*u0*u0+u0)*.55+u0*u0*(3-2*u0),q=E.kq||(E.kq={v:new THREE.Vector3(),X:new THREE.Vector3(1,0,0),Y:new THREE.Vector3(0,1,0),y2:new THREE.Quaternion()});
     /* one curve, already moving as the glass clears: in from the side, past the back of the captain's seat at an angle, on to the gauges. It never stops and never turns a corner */
     const ex=-cx/sc,ey=(-cy*Math.cos(.05)-dist*Math.sin(.05))/sc,ez0=(dist*Math.cos(.05)-cy*Math.sin(.05))/sc,A0=mob?[40,66,268]:[84,60,222],B0=mob?[-12,58,262]:[-14,50,206],bz=(a,b,c)=>(1-k)*(1-k)*a+2*k*(1-k)*b+k*k*c;
     q.v.set(bz(A0[0],B0[0],ex),bz(A0[1],B0[1],ey),bz(A0[2],B0[2],ez0));const lx=mix(mob?-16:-14,ex,k),ly=mix(mob?-8:-12,ey,k),yw=Math.atan2(q.v.x-lx,q.v.z),ph=Math.atan2(q.v.y-ly,q.v.z)-.05*k;o.g.scale.setScalar(sc);o.g.quaternion.setFromAxisAngle(q.X,ph).multiply(q.y2.setFromAxisAngle(q.Y,-yw));q.v.multiplyScalar(sc).applyQuaternion(o.g.quaternion);o.g.position.set(-q.v.x,-q.v.y,dist-q.v.z);}
   else{o.g.position.set(cx,cy,-D);o.g.scale.setScalar(sc);o.g.rotation.set(mix(-.05,.05,up),0,(still?0:Math.sin(time*.37)*.004)*R(5.72,6.2,t));}o.g.updateMatrixWorld();
   for(const k of [O.dials,O.auto]){k.g.position.copy(o.g.position);k.g.quaternion.copy(o.g.quaternion);k.g.scale.copy(o.g.scale);}
   O.auto.g.position.set(0,37.4,.6).applyMatrix4(o.g.matrixWorld);
   const vis=R(4.81,4.82,t)*(1-SHELL(t));u.ck.f.value=u.dials.f.value=u.auto.f.value=t>9.5?1:0;u.ck.r.value=u.dials.r.value=u.auto.r.value=vis;
   O.dials.items.forEach((it,i)=>{it.a.position.set((i%4-1.5)*11.6,i<4?5.9:-5.9,-.9);it.a.scale.setScalar(.74);it.a.rotation.set(0,0,0);it.a.visible=true;const lit=R(5.95+i*.19,6.2+i*.19,t);it.nd.rotation.z=mix(2.35,-1.3,back(lit))+(still?0:Math.sin(time*3+i*2)*.012);it.a.scale.multiplyScalar(1+.05*ez(it,'hz',hv('dial',i)));if(E.kick[i]){const k=(performance.now()-E.kick[i])/1000;if(k<2)it.nd.rotation.z+=Math.sin(k*7)*Math.exp(-k*2.4)*1.1;}o.lamps[i].material.emissiveIntensity=2.3*lit;});
   o.top.visible=!mob;o.seats.position.z=(mob?230:95)*R(5.24,mob?5.72:5.66,t)*(1-R(9.34,9.6,t));for(const [m,x] of o.g.userData.side)m.position.x=x*(mob?22.5:36); /* on a phone the two seats sit closer, so the captain is in the picture */
  o.cap.rotation.set(still?0:Math.sin(time*.38)*.025,still?0:Math.sin(time*.31)*.16+.06,0);for(const y of o.yks)y.rotation.z=(still?0:Math.sin(time*.45)*.05)+Math.sin(L(7.6,8.7,t)*Math.PI)*.1;
   {const q=O.auto,f=back(L(8.75,9.05,t))*(1-E.manA);q.lever.rotation.x=mix(.62,-.62,f);q.lamp.emissiveIntensity=2.6*R(8.95,9.02,t)*(1-E.manA);q.knobs[0].rotation.z=-R(8.4,9.2,t)*.5;q.knobs[1].rotation.z=-R(8.9,9.5,t)*3.6;}}
  // the cabin: we back out through the cockpit door, down the aisle; the roof lifts off and the view rises until it looks straight down on the ten rows
  {const c=O.cab;c.g.visible=t>9.3&&t<10.59;if(c.g.visible){const ri=R(9.86,10.62,t),w=mix(1,NARROW,R(9.94,10.3,t)),q=(cabAt(t,w,c.g.matrix),E.cq),k=q.s.y;c.g.matrix.decompose(c.g.position,c.g.quaternion,c.g.scale);
    const up=R(9.84,10.16,t);c.lid.position.y=up*46;c.lid.visible=up<.98;u.cabl.f.value=u.cabx.f.value=u.cab.f.value=1;u.cabl.r.value=1-R(9.86,10.12,t);u.cabx.r.value=1-SHELL(t);u.cab.r.value=1-SEATS(t);c.box.visible=t<10.37;{const W=E.cW||(E.cW=new THREE.Matrix4());if(E.cKs!==KEYS){E.cKs=KEYS;const f=KEYS.find(k=>k.k[0]===13.15),n=cabAt(10.62,NARROW,new THREE.Matrix4());W.compose(new THREE.Vector3(f.k[1],f.k[2],f.k[3]),f.q,new THREE.Vector3().setScalar(f.k[8])).premultiply(n.invert());cabAt(t,w,c.g.matrix);}const mk=sm(L(9.9,10.36,t)),dy=c.morph(mk,W);E.cV=(E.cV||new THREE.Vector3()).set(0,-dy*mk*c.g.scale.y,0).applyQuaternion(c.g.quaternion);c.g.position.add(E.cV);}
    if(ri>0){const m=O.ck.g;m.position.set(0,-28.5,-130).multiplyScalar(k).applyQuaternion(q.q).add(c.g.position);m.quaternion.copy(q.q);m.scale.set(k*w,k,k);m.updateMatrixWorld();for(const z of [O.dials,O.auto]){z.g.position.copy(m.position);z.g.quaternion.copy(m.quaternion);z.g.scale.copy(m.scale);}O.auto.g.position.set(0,37.4,.6).applyMatrix4(m.matrixWorld);}}}
  const l=E.line;l.visible=false;if(l.visible){l.geometry.setDrawRange(0,Math.floor(l.geometry.index.count*L(9.0,9.75,t)/6)*6);l.position.set(a.x,a.y+R(9.6,10.05,t)*44,0);l.scale.setScalar(a.s);}
  const l2=E.line2;l2.visible=false;if(l2.visible){l2.scale.x=Math.max(.001,L(9.65,10.2,t));l2.position.set(-60,mob?16*R(9.95,10.65,t):0,-6);l2.material.opacity=1-R(10.7,11.1,t);}}
 // towers
 {const o=O.towers,a=A.tow,t=SS<7.1?SS+9.15:0;if(show(o.g,13.5,16.2,t)){put(o.g,a);const out=Math.pow(L(15.35,16.05,t),1.8);o.g.position.x-=out*34;o.items.forEach((it,i)=>{const k=back(L(13.7+i*.12,14.25+i*.18,t));it.a.position.y=-17-(1-k)*48-out*(46+i*5);it.a.rotation.y=t*.5+i;it.a.scale.setScalar(1+.05*ez(it,'hz',hv('tower',i)));});}}
 /* one seat for two scenes. It comes in facing us with the magazine in its pocket; the magazine goes back in, and the head goes down as the table folds out for the meal */
 const face=1-R(20.06,20.62,t),SP=E.sp||(E.sp={p:new THREE.Vector3(),q:new THREE.Quaternion(),e:new THREE.Euler(),s:1,m:new THREE.Matrix4(),v:new THREE.Vector3(),mq:new THREE.Quaternion(),me:new THREE.Euler(),mp:new THREE.Vector3()});
 {const a=A.meal,m=A.mag,sA=mob?.98:.93,inn=1-Math.pow(1-L(15.6,16.16,t),2.6);SP.s=mix(a.s,sA,face);SP.q.setFromEuler(SP.e.set(mix(.74,.07,face),-.1*face+(1-inn)*-.5,0));SP.p.set(mix(a.x,m.x+(mob?0:2.6),face)+(1-inn)*(mob?64:58),mix(a.y,mob?17.5:-1.5,face),-4*face);SP.m.compose(SP.p,SP.q,SP.v.setScalar(SP.s));}
 /* the captain's clipboard */
 {const o=O.pad;if(show(o.g,5.42,7.98,t)){if(!PD||PD.W!==innerWidth||PD.H!==innerHeight||!PD.h)padFit();const z=mob?146:17,k=2*(dist-z)*.2494/innerHeight,L0=mob?16:30,R0=mob?14:34,T0=mob?40:50,B0=mob?18:26;E.padY=padOff(t)*innerHeight*(mob?.7:1.05)+ez(E,'padS',document.body.classList.contains('sh')?1:0)*innerHeight*1.05;o.fit((PD.w+L0+R0)*k,(PD.h+T0+B0)*k);o.g.position.set((PD.x+(R0-L0)/2-innerWidth/2)*k,(innerHeight/2-PD.y-E.padY+(T0-B0)/2)*k,z);o.g.rotation.set(0,0,mob?.008:.018);u.pad.r.value=1;}}
 // magazine
 {const o=O.mag,a=A.mag;if(show(o.g,15.6,20.7,t)){const op=R(16.7,17.3,t)*(1-R(17.86,18.2,t));o.turn(op);
  /* in the pocket, and in the hand: k carries it from one to the other and back */
  const k=R(15.98,16.32,t)*(1-R(18.14,18.37,t)),ps=.74,LEAN=.2,sl=2.65+8*R(15.84,16.05,t)*(1-R(18.33,18.5,t))-2.2*R(20.02,20.2,t); /* it leans out over the pocket's edge and slides up along that lean, so it passes in front of the stowed table; only then is it lifted into the hand */
  SP.mp.set(-o.W/2*ps*1.18,-12.85+sl*Math.cos(LEAN),-16.1+sl*Math.sin(LEAN)).applyMatrix4(SP.m);SP.pq=(SP.pq||new THREE.Quaternion()).setFromAxisAngle(SP.v.set(1,0,0),LEAN).premultiply(SP.q);SP.mq.setFromEuler(SP.me.set(-.12,mix(-.16,-.05,op),mix(.05,-.02,op)));
  o.g.position.set(mix(SP.mp.x,a.x,k),mix(SP.mp.y,a.y,Math.pow(k,.6)),mix(SP.mp.z,0,Math.pow(k,.7)));o.g.quaternion.copy(SP.pq).slerp(SP.mq,k);o.g.scale.setScalar(mix(SP.s*ps*1.18,a.s,k));o.sun(true);o.print.visible=t>16.52;
  /* a hand reaches in, takes it by the edge, lifts it out, and lets go before the page turns; it comes back to put it away */
  {const a1=1-R(15.62,15.83,t),a2=R(16.54,16.74,t)*(1-R(17.98,18.14,t)),a3=R(18.46,18.62,t),q=Math.max(a1,a2,a3);o.hand.g.visible=q<.995&&t<18.7;o.hand.mv(q*36,-q*4*clamp(q*4-.8),6*clamp(q*3-.7));}
  /* the aircraft comes down on the cover, is pressed flat, and is the picture printed there: one plane, one shadow that closes up under it */
  const P=O.plane;if(t>16.3&&t<16.62&&P.g.visible){const q=E.pq||(E.pq={r:new THREE.Matrix4(),i:new THREE.Matrix4(),s:new THREE.Matrix4(),p:new THREE.Vector3()});P.g.updateMatrix();q.p.copy(P.g.position);q.r.makeRotationFromQuaternion(o.g.quaternion);q.i.copy(q.r).invert();q.s.makeScale(1,1,mix(1,.025,R(16.34,16.5,t)));P.g.matrix.setPosition(0,0,0).premultiply(q.i).premultiply(q.s).premultiply(q.r).setPosition(q.p);P.g.matrixAutoUpdate=false;}u.mag.r.value=1;}}
 /* one cabin, one head. Food on the table that folds out of the seat in front; the window is in the side wall, at a right angle, on the left.
    Crew hands put the tray down and take the lid; then the head comes up and turns left to the glass. Set coordinates: y up, seat in front at -z, wall at -x */
 const pan=R(22.72,23.7,t),SET=E.set||(E.set={q:new THREE.Quaternion(),e:new THREE.Euler(),w:new THREE.Vector3(),p:new THREE.Vector3(),r:new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI/2)}),zz=Math.pow(R(24.85,25.65,t),1.7);
 {const a=A.meal,b=A.win,W0=[-31,25,7],st=1-R(24.6,25.1,t),qs=(rx,ry)=>SET.q.setFromEuler(SET.e.set(rx,ry,0,'XYZ')),k=mix(1,9.5,zz),yw=-Math.PI/2+.2*st,up=.07*st;
  SET.s=mix(a.s,b.s,pan)*k;qs(up,yw);SET.w.set(...W0).multiplyScalar(b.s*k).applyQuaternion(SET.q);const cx=mix(b.x,0,R(24.75,25.3,t)),cy=mix(b.y,0,R(24.75,25.3,t)),ex=cx-SET.w.x,ey=cy-SET.w.y,ez=-SET.w.z;
  qs(mix(.74,up,R(22.72,23.45,t)),yw*pan);SET.p.set(mix(a.x,ex,pan),mix(a.y,ey,pan),mix(0,ez,pan));SET.w.set(...W0).multiplyScalar(SET.s).applyQuaternion(SET.q).add(SET.p);}
 {const T=O.table.g,tb=t>15.6&&t<25.2;T.visible=tb;if(tb){const w=t<20.7;T.position.copy(w?SP.p:SET.p);T.scale.setScalar(w?SP.s:SET.s);T.quaternion.copy(w?SP.q:SET.q);const f=1-R(20.12,20.54,t),F=T.userData.fold;F.rotation.x=-Math.PI/2*f;F.position.z=-18.4+2.5*f;F.scale.z=mix(1,.42,f);T.userData.line(t<19?0:1);u.tbl.r.value=R(15.6,15.66,t)*(1-(mob?R(23.35,23.62,t):R(24.35,24.6,t)));}}
 {const o=O.meal,on=show(o.g,20.45,25.2,t);if(on){o.g.position.copy(SET.p);o.g.scale.setScalar(SET.s);o.g.quaternion.copy(SET.q);
   u.meal.r.value=R(20.5,20.74,t)*(1-(mob?R(23.35,23.62,t):R(24.35,24.6,t)));o.tray.position.y=HOLD*(1-R(20.68,21.08,t));const l=R(21.15,21.8,t),i1=1-R(20.48,20.78,t),i2=R(21.06,21.4,t);
   o.cl.position.set(-6.5+l*70,.6+Math.sin(l*1.5708)*22,2.2+l*4);o.cl.rotation.z=-l*.22;o.cl.visible=l<.99;o.hl.position.x=i1*46;o.hl.position.y=8.1+i1*9;
   const v=i1*44+i2*50;o.ht.rotation.y=-1.02;o.ht.position.set(.5+v*.6,i2*5,9.3+v*.8);o.ht.visible=v<49;}}
 {const o=O.window;if(show(o.g,22.6,25.75,t)){o.g.position.copy(SET.w);o.g.scale.setScalar(SET.s);o.g.quaternion.copy(SET.q).multiply(SET.r);const wr=R(22.62,23.0,t);u.win.r.value=wr;o.shade.scale.y=Math.max(.05,1-R(23.45,23.95,t)*.95,E.shadeA);const v=o.view.uniforms;v.uT.value=t*.5+(still?0:time*.012);v.uD.value=R(24.9,25.3,t);v.uR.value=Math.min(wr,1-R(25.35,25.6,t));}}
 // night
 {const o=O.city;if(show(o.g,25.2,30,t)){o.m.uniforms.k.value=R(25.3,25.9,t)*(1-R(29.74,30.0,t));o.m.uniforms.q.value=L(28.8,29.6,t);o.g.position.set(0,mix(-34,-15,R(25.2,28.5,t)),mix(-70,6,L(25.2,28.7,t))+L(28.7,29.8,t)*46);o.g.rotation.z=mix(-.10,0,R(26.8,28.2,t));o.g.rotation.x=mix(.16,.03,R(26,28.6,t));}}
 // passport: the plane rolls away into the emblem, and the night around it is the cover
 {const o=O.pass,a=A.pas,b=A.bag;if(show(o.g,28.75,33.55,t)){const z=R(29.75,30.45,t),op=R(30.42,30.98,t)*(1-R(32.45,32.8,t)),mv=R(31.55,31.95,t),go=R(32.75,33.3,t),big=big0(),s=mix(big*Math.pow(mix(a.s,mob?a.s:1.2,mv)/big,z),.3*b.s/.74,go),cx=mix(0,mix(a.x,mob?0:-18,mv),z),cy=mix(0,mix(a.y,mob?a.up??26:-3,mv),z);
   o.g.position.set(mix(cx,b.x,go)-(o.W/2)*(1-op)*s,mix(cy,b.y,go),mix(0,-6,go));o.g.scale.setScalar(s*(mob?mix(1,.86,mv*(1-go)):1));o.g.rotation.set(-.1*z,mix(0,.1,z)*(1-op*.6),mix(0,-.04,z));o.lid.rotation.y=-op*Math.PI*.985;
   const st=t-31.2,dn=R(31.0,31.2,t),up=R(31.28,31.5,t);o.st.visible=t>30.85&&t<31.6;o.st.position.set(o.W/2+2.6+up*12,-5.6+up*8,.4+(1-dn)*46+up*46);o.st.rotation.y=(1-dn)*.3+up*.5;o.ink.visible=t>31.21;
   if(st>0&&st<.12)o.g.position.y-=Math.sin(st/.12*Math.PI)*.8;o.cvm.material.color.setScalar(mix(.42,1,R(29.72,30.25,t)));const cs=t>29.8;if(o.cs!==cs){o.cs=cs;o.g.traverse(m=>{if(m.isMesh&&m!==o.ink)m.castShadow=cs;});}
   u.pas.r.value=R(29.5,29.73,t)*(1-R(33.15,33.4,t));if(t<30.1){o.g.updateMatrixWorld(true);O.city.m.uniforms.uP.value.copy(o.lid.matrixWorld);O.city.m.uniforms.uS.value=.13*s;}}}
 // suitcase
 {const o=O.bag,a=A.bag;if(show(o.g,32.6,99,t)){const k=R(32.7,33.35,t),v=Math.sin(clamp((t-33.3)/.4)*Math.PI*2)*.05*(1-L(33.3,33.7,t));put(o.g,a);o.g.position.x+=(1-k)*70;o.g.rotation.set(.06,-.42+(1-k)*.5+(still?0:Math.sin(time*.4)*.03),-(1-k)*.13+v);o.loop.rotation.z=(1-k)*.5+Math.sin(t*14)*.2*Math.exp(-Math.max(0,t-33.2)*3)*(t>32.8?1:0)+(still?0:Math.sin(time*1.1)*.018);o.loop.scale.setScalar(mob?1.22:1);o.lock.position.x=mob?5.2:4.6;o.lock.position.y=mob?-8.6:-1.5;o.pt.set(o.lock.position.x,o.lock.position.y+2.1,7);o.lock.position.z=5.9+(E.hov&&E.hov.k==='bag'&&!still?.35+Math.sin(time*6)*.12:0);}}
 // clouds
 const inck=t>5.05&&t<14,cl0=t<5?.95*(1-R(4.3,4.55,t)):t<14?(1-R(13.2,13.7,t))*.95*(t>9.3?R(10.1,10.27,t):1):(mob?0:R(33,33.6,t)),cl=cl0*(SS<4.36?1-R(3.95,4.33,SS):SS<7.3?0:SS<17?1-R(15.5,15.95,SS):1);const climb=t<6?R(.7,3.2,t)*50+t*3:t*9,side=t<6?(d=>d*d/(d+.7)*21)(Math.max(0,t-1.3)):0; /* once we turn, the clouds go by from right to left */
 clouds.forEach((o,i)=>{o.visible=cl>.02&&!(inck&&o.userData.b[2]>-34)&&!(t>9.3&&t<9.9)&&!(t>4.8&&t<7.5);if(!o.visible)return;const b=o.userData.b,sp=1+(b[2]+90)/90,half=(dist-b[2])*.2494+18;let y=b[1]+(t<1?0:0)-climb*sp*.8;const span=half*2+30;y=((y+half+15)%span+span)%span-half-15;let x=b[0]*(mob?.55:1)+(still?0:Math.sin(time*.05+i)*3)+(t>9&&t<14?-L(9.6,13.5,t)*30*sp:-side*sp);const xs=(dist-b[2])*.2494*cam.aspect+24;x=((x+xs)%(2*xs)+2*xs)%(2*xs)-xs;o.position.set(x,y,b[2]);{const vh=(dist-b[2])*.2494,nx=x/(vh*cam.aspect),ny=y/vh,hw=b[3]*.42/(vh*cam.aspect),hh=b[3]*.2/vh,rect=(x0,x1,y0,y1)=>{const dx=Math.max(x0-(nx+hw),(nx-hw)-x1),dy=Math.max(y0-(ny+hh),(ny-hh)-y1);return sm(Math.max(dx,dy)/.09+.35);};let f=1;if(t<1.25)f=Math.min(mob?rect(-1,1,.2,.78):rect(-.9,.9,.36,.86),rect(-1,mob?1:-.42,-.96,-.5));else if(t<9)f=mob?rect(-1,1,-1,-.12):rect(-1,-.12,-.62,.62);else if(t<14)f=rect(-1,1,-1,-.3);else f=mob?rect(-1,1,-1,-.12):rect(-1,-.05,-.7,.66);f=Math.min(f,rect(-1,1,mob?.86:.9,1.3));if(!mob)f=Math.min(f,rect(-1,-.66,-1.3,-.87)); /* and never behind the height reading in the corner */o.userData.mt.uniforms.k.value=cl*f;if(f<.02)o.visible=false;}if(b[2]>0&&t>9&&t<14)o.visible=false;});
}

/* ================= words ================= */
const CASES=CS.map(c=>[c.n,c.c+' · '+c.tag,c.num[0],c.s]);
setTimeout(()=>[...CS,...EXIT].forEach(c=>{new Image().src=`${new URL('.',import.meta.url).href}c/th-${c.k}.webp`;}),6000);
EXIT.forEach(p=>CASES.push([p.n,'Side project · Made with '+p.by,[p.d,''],p.k]));
const cards=$$('[data-in]').map(e=>({e,a:+e.dataset.in,b:+e.dataset.out,w:$$('.w',e),f:+e.dataset.f||.3}));
function splitWords(){$$('[data-split]').forEach(h=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(s=>{if(!s)return;if(/^\s+$/.test(s))f.append(' ');else{const w=document.createElement('span');w.className='w';w.textContent=s;f.append(w);}});c.replaceWith(f);}else if(c.classList&&c.classList.contains('sc')){c.classList.add('w','write');}else walk(c);});};walk(h);});}
function words(t){for(const c of cards){const on=t>c.a-.02&&t<c.b+c.f+.02;c.e.style.visibility=on?'visible':'hidden';if(!on)continue;const n=c.w.length||1,out=R(c.b,c.b+c.f,t);if(!c.w.length){const k=R(c.a,c.a+c.f,t)*(1-out);c.e.style.opacity=k;c.e.style.setProperty('--y',((1-k)*22-out*22)+'px');}
  else{c.e.style.opacity=1-out;c.e.style.setProperty('--y',(-out*46)+'px');c.w.forEach((w,i)=>{const s=c.a+.42*i/n,k=c.a<0?1:R(s,s+.2,t);if(w.classList.contains('write')){w.style.clipPath=`inset(-40% ${(100-k*130).toFixed(1)}% -40% -20%)`;w.style.opacity=k>0?1:0;}else{w.style.opacity=k;w.style.filter=k<.99?`blur(${((1-k)*7).toFixed(1)}px)`:'';w.style.transform=`translateY(${((1-k)*.35).toFixed(3)}em)`;}});}}}
const mem=$$('#mem i').map(e=>({e,a:+e.dataset.a,b:+e.dataset.b,o:+e.dataset.o,p:new URL('./c/'+e.dataset.p+'.webp',import.meta.url).href,l:0}));
function photos(t){for(const m of mem){if(!m.l&&t>m.a-2.5&&t<m.b+1){m.l=1;m.e.style.backgroundImage=`url(${m.p})`;}const k=T&&T.busy()?0:R(m.a,m.a+.45,t)*(1-R(m.b,m.b+.3,t))*m.o;m.e.style.display=k>.004?'block':'none';if(k>.004){m.e.style.opacity=k.toFixed(3);m.e.style.transform=`translateY(${((t-m.a)*-1.1).toFixed(2)}%)`;}}}
const HB=$$('#hud>*');
function hud(){const g=O.table&&O.table.g,on=g&&g.visible&&u.tbl.r.value>.5,P=E.qp||(E.qp=[...Array(8)].map(()=>new THREE.Vector3()));/* the seat, and the amber headrest on it: white words on the blue, dark ones on the amber */if(on)[[-26,-33],[26,-33],[26,45],[-26,45],[-24,34.2],[24,34.2],[24,47],[-24,47]].forEach((c,i)=>{P[i].set(c[0],c[1],-19);g.localToWorld(P[i]).project(cam);});
 HB.forEach(e=>{let k=0;if(on){const b=e.getBoundingClientRect(),x=(b.left+b.width/2)/innerWidth*2-1,y=1-(b.top+b.height/2)/innerHeight*2;const inq=o=>{let s=0;for(let i=0;i<4;i++){const a=P[o+i],c=P[o+(i+1)%4];s+=Math.sign((c.x-a.x)*(y-a.y)-(c.y-a.y)*(x-a.x));}return Math.abs(s)===4;};k=inq(0)&&!inq(4);}if(e._k!==k){e._k=k;e.classList.toggle('onseat',!!k);}});}
const chk=$('.chk'),chkW=[];let PD=null;
/* the clipboard and the words printed on it move as one: up from the captain's knee, and back down when the list is done or a card is open */
const padOff=t=>1-R(5.42,5.86,t)*(1-R(7.55,7.98,t));
function padFit(){const st=chk.style,v=st.visibility;st.setProperty('--y','0px');const r=chk.getBoundingClientRect();PD={w:chk.offsetWidth,h:chk.offsetHeight,x:r.left+r.width/2,y:r.top+r.height/2,W:innerWidth,H:innerHeight};}
const steps=$$('.steps li'),stops=$$('.stop'),dish=$$('.dish'),pins=$$('.pinw'),bagl=$('.bagl'),cc=$('#case');
function dom(t){hud();{const m=t>9.52&&t<10.23;if(E.cbn!==m){E.cbn=m;document.body.classList.toggle('cabin',m);}}/* no paper, no words: outside the clipboard's own moment the list is always hidden */if(t<=5.3||t>=8.3)chk.style.visibility='hidden';else{const on=O.pad.g.visible&&!document.body.classList.contains('sh');chk.style.visibility=on?'visible':'hidden';chk.style.opacity=1;chk.style.setProperty('--y',(E.padY||0)+'px');$('#alt').style.opacity=on&&(E.padY||0)>innerHeight*.03&&(E.padY||0)<innerHeight*.97&&!mob?0:'';if(!chkW.length)chkW.push(...$$('.w',chk));chkW.forEach(w=>{w.style.opacity=1;w.style.filter=w.style.transform='';w.style.clipPath='';});}
 steps.forEach((s,i)=>{const k=1,tk=L(6.0+i*.19,6.06+i*.19,t);s.style.opacity=(.6+.4*tk).toFixed(3);s.style.setProperty('--k',tk.toFixed(3));s.style.setProperty('--d',L(6.03+i*.19,6.13+i*.19,t).toFixed(3));s.style.transform=`translateX(${(1-k)*-16}px)`;s.style.pointerEvents=k>.5&&t<7.7?'auto':'none';});
 {cc.style.pointerEvents=t>10.95&&t<13.1?'auto':'none';cc.classList.toggle('on',E.row!=null);const i=E.rowC??E.row??clamp(Math.round(atSeat(t)),0,LAST);if(i!==caseI){caseI=i;const c=CASES[i];const rw=document.getElementById('rowno');const x=i>=ROWS,tk=rw.parentElement,h=tk.firstElementChild;if(tk.classList.contains('exit')!==x){tk.classList.toggle('exit',x);h._h=h._h||h.innerHTML;h.innerHTML=x?'Exit row. Room to <span class="sc">experiment</span>':h._h;if(!still&&h.animate)h.animate([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'});}rw.firstElementChild.textContent=x?`Seat ${i-ROWS+1} of ${EXIT.length}`:`Row ${i+1} of ${ROWS}`;rw.lastElementChild.innerHTML=x?EXIT.map((p,j)=>`<i class="dot${j===i-ROWS?' on':''}" style="--c:${p.c}"></i>`).join(''):CS.map((_,j)=>`<i${j===i?' class="on"':''}></i>`).join('');cc.href='/'+(x?'ai/':'work/')+c[3];cc.innerHTML=`<span class="tx"><span class="k">${c[1]}</span><b>${c[0]}</b><span class="go">${c[2][0]} ${c[2][1]}</span><span class="op"><span class="ol">${x?'Open project':'Open case study'}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span></span><span class="shot"><img src="${new URL('.',import.meta.url).href}c/th-${x?EXIT[i-ROWS].k:CS[i].k}.webp" alt="" width="560" height="450"></span>`;if(!still&&cc.animate)cc.animate([{transform:'translateY(14px)',opacity:.2},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'});}}
 {const t=SS<7.1?SS+9.15:0,f=1-R(15.22,15.4,t);stops.forEach((s,i)=>pin(s,O.towers.items[i].a,O.towers.items[i].tip,O.towers.g.visible?R(14.27+i*.31,14.43+i*.31,t)*f:0));}
 const mk=Object.values(O.meal.pts);dish.forEach((s,i)=>pin(s,O.meal.g,mk[i],O.meal.g.visible?R(21.6+i*.1,21.8+i*.1,t)*(1-R(22.6,22.75,t)):0));
 pins.forEach((s,i)=>pin(s,O.window.g,O.window.pts[i],O.window.g.visible?R(23.9+i*.07,24.04+i*.07,t)*(1-R(24.65,24.8,t)):0));
 {const O_=O.window;O_.mus.y=mob?-17.6:-20.2;pin(mub,O_.g,O_.mus,O_.g.visible?R(24.1,24.26,t)*(1-R(24.65,24.8,t)):0);mub.tabIndex=t>23.75&&t<24.66?0:-1;}
 pin(bagl,O.bag.g,O.bag.pt,O.bag.g.visible&&!document.body.classList.contains('sh')?R(33.4,33.65,t):0);
 const ac=$('#acard'),ak=R(31.75,32.05,t)*(1-R(32.4,32.6,t));ac.style.opacity=ak;ac.style.visibility=ak>.01?'visible':'hidden';ac.style.pointerEvents=ak>.6?'auto':'none';ac.style.setProperty('--x',((1-ak)*50)+'px');}
const AL=[[0,0],[1,0],[4.2,34000],[5.6,37000],[24.1,37000],[26.6,18000],[29.7,0],[99,0]],PH=[[0,'Lined up'],[.8,'Take-off'],[2.8,'Climbing'],[4.7,'Career route'],[7.65,'Flight deck'],[10.55,'Autopilot'],[12.55,'Cabin'],[13.9+(ROWS-.5)*SEAT,'Exit row'],[17,'Seat pocket'],[21.5,'Meal service'],[24.1,'Window seat'],[26.5,'Night descent'],[29.7,'Touchdown'],[30.6,'Immigration'],[33.9,'Baggage claim']];

/* ================= loop ================= */
let cur=-1,theme=null;
function paint(t,time){const ov=T&&T.paint();if(ov){tide(ov.a,ov.b,ov.k,0,.5,.5);return;}let i=0;while(i<BG.length-1&&t>=BG[i+1][1])i++;const b=BG[i],p=BG[Math.max(0,i-1)],k=i?L(b[1],b[2],t):1;
 const o=[null,()=>[A.mag.x,A.mag.y],()=>[A.meal.x-6.5*A.meal.s,A.meal.y],()=>[mix(A.win.x,0,.6),mix(A.win.y,0,.6)]][b[4]],xy=o?o():[0,0],vh=dist*.4987;
 tide(p[0],b[0],k,b[3],bgc.width/bgc.height/2+xy[0]/vh,.5+xy[1]/vh);
 const cn=(k>.5?b:p)[0];if(document.body.dataset.sky!==cn)document.body.dataset.sky=cn;const th=dark(cn)&&!(t>30.5&&t<31.1);if(th!==theme){theme=th;document.body.classList.toggle('ink',th);}}
function tide(a,b,k,m,ox,oy){gb.uniform2f(BU.R,bgc.width,bgc.height);gb.uniform2f(BU.O,ox,oy);gb.uniform3fv(BU.A,rgb(C[a]));gb.uniform3fv(BU.B,rgb(C[b]));gb.uniform1f(BU.t,k);gb.uniform1f(BU.m,m);gb.uniform1f(BU.d,U.cell.value/gl.getPixelRatio()*A.bgk*1.5);gb.drawArrays(gb.TRIANGLES,0,3);}
function draw(s,time){SS=s;const t=clk(s);paint(s,time);if(!T||!T.busy()||!E.blank){show3d(t,time);if(T)T.show();scene.updateMatrixWorld();if(EN)EN.frame(E.dt||0,t);gl.render(scene,cam);E.blank=!!T&&T.busy();}if(T&&!T.busy())E.blank=false;words(t);dom(t);photos(t);
 let a=0;for(let i=0;i<AL.length-1;i++)if(s>=AL[i][0])a=mix(AL[i][1],AL[i+1][1],L(AL[i][0],AL[i+1][0],s));$('#altv').textContent=(Math.round(a/100)*100).toLocaleString('en-US')+' ft';let ph='';for(const x of PH)if(s>=x[0])ph=x[1];if($('#phase').textContent!==ph)$('#phase').textContent=ph;
 $('#prog').style.transform=`scaleX(${s/TOTAL})`;$('#cue').style.opacity=(1-R(.1,.4,t))*(intro>.9?1:0);
 const n=$('#name');n.style.opacity=1-R(.75,1.25,t);n.style.transform=`translateY(${-R(.3,1.3,t)*34}vh)`;n.style.visibility=t>1.3?'hidden':'visible';}
const fl={on:false};addEventListener('wheel',()=>fl.on=false,{passive:true});addEventListener('touchstart',()=>fl.on=false,{passive:true});
/* fast-forward to a stop; the scenes in between fly past */
function fly(to){const m=Math.max(1,document.documentElement.scrollHeight-innerHeight),a=scrollY,b=pw(inv(to),1,0)/LEN*m,d=still?1:Math.min(3400,900+Math.abs(b-a)/m*LEN*95),t0=performance.now();fl.on=true;const f=n=>{if(!fl.on)return;const k=clamp((n-t0)/d);scrollTo(0,mix(a,b,sm(k)));if(k<1)requestAnimationFrame(f);else fl.on=false;};requestAnimationFrame(f);}
/* header: down hides it, back up shows it at once, stopping shows it after a second. Always there at the start, at the end and for the keyboard */
{let y0=0,run=0,tm=0;const B=document.body.classList,show=()=>{B.remove('away');run=0;},edge=()=>scrollY<innerHeight*.5||scrollY>document.documentElement.scrollHeight-innerHeight*1.35;
 addEventListener('scroll',()=>{const d=scrollY-y0;y0=scrollY;if(!d)return;run=Math.sign(d)===Math.sign(run)?run+d:d;clearTimeout(tm);if(edge()||run<-14)show();else if(run>26)B.add('away');tm=setTimeout(show,1000);},{passive:true});
 document.addEventListener('focusin',e=>{if(e.target.closest('#hud')||e.target.matches(':focus-visible'))show();});addEventListener('keydown',e=>{if(e.key==='Tab')show();});}
const target=()=>pw(clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))*LEN,0,1);
function layout(){A.dial=an(18,-1,1,0,24,1.02);A.auto=an(19,1,1.18,0,24,1.28);A.tow=an(17,-2.5,.78,0,11,.83);A.mag=an(20.6,0,1.3,0,20,1.3);A.meal=an(17.5,-5.5,1.02,0,16,.95);A.win=an(17,0,1,0,18,1.18);A.pas=an(17,0,1.42,0,20,1.42);if(mob&&innerWidth>760)A.pas.up=20;A.bag=an(16,-4,.8,0,20,1.05);flight();}
try{history.scrollRestoration='manual';}catch(e){} /* every visit starts at the gate, so the browser must not bring back an old place */
let running=false,slow=0,seen=0,lastT=0,calm=0,ups=0,skip=0;const FULL=()=>Math.min(devicePixelRatio||1,2);
/* never leave a soft picture behind: only a moving picture may drop, only as far as 1x, and it comes back as soon as the scroll rests */
function pace(dt,moving){
 if(dt<.09)slow=slow*.95+dt*.05;seen++;
 if(moving){calm=0;if(sharp&&quality<FULL()){sharp=false;size();slow=.017;seen=60;}
  if(done&&seen>100){if(slow>.028&&quality>1){quality=Math.max(1,Math.min(quality,FULL())*.8);sharp=false;size();seen=30;slow=.017;}else if(slow<.0175&&seen>300&&quality<FULL()&&ups<2){ups++;quality=Math.min(FULL(),quality*1.25);size();seen=30;}}}
 else{calm+=dt;if(!sharp&&calm>.18){sharp=true;size();slow=.017;}}}
function loop(now){if(!running)return;requestAnimationFrame(loop);if(document.hidden||window.__hold)return;const dt=clamp((now-lastT)/1000,0,.1);lastT=now; /* the first frame can carry a time from before the set-up ended: never negative */const tg=target();cur=cur<0||still?tg:cur+(tg-cur)*(1-Math.exp(-dt*7));if(done&&intro<1)intro=still?1:Math.min(1,intro+dt/2.1);
 const mv=Math.abs(tg-cur)>.004;pace(dt,mv);if(!mv&&slow>.03&&++skip%3)return; /* a slow machine at rest: fewer frames, not a softer picture */
 if(E.ai&&now-E.ai>1100){SND.tick(clk(cur),dt,{reading:true,row:caseI});return;} /* a project page covers everything: the flight waits */
 E.dt=dt;const tc=clk(cur);T.frame(dt,tc);if(DT)DT.frame(dt,tc,tc+tg-cur);SND.tick(tc,dt,{reading:T.busy()||!!E.ai,row:caseI});draw(cur,still?1:(now-T0)/1000);}
addEventListener('resize',()=>{if(O){size();layout();if(T){T.resize();E.blank=false;}}});

/* ---------- arrival card: no server behind it, so it opens mail or copies the note ---------- */
const note=()=>'Name: '+$('#an').value+'\nPurpose: '+$('#ap').value+'\n\n'+$('#am').value,setHref=()=>{$('#asend').href='mailto:prashanthpunjadesign@gmail.com?subject='+encodeURIComponent($('#ap').value+' · from '+($('#an').value||'a visitor'))+'&body='+encodeURIComponent(note());};
['an','ap','am'].forEach(i=>$('#'+i).addEventListener('input',setHref));setHref();$('#acard').addEventListener('submit',e=>e.preventDefault());
$('#acopy').addEventListener('click',function(){const b=this;try{navigator.clipboard.writeText('To: prashanthpunjadesign@gmail.com\n'+note()).then(()=>b.textContent='Copied ✓',()=>b.textContent='Select and copy');}catch(e){b.textContent='Select and copy';}});
$('#again').addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'auto'});cur=0;});

/* ---------- the greeting changes language while the opening is on screen ---------- */
const HI=[['नमस्ते','hi'],['ನಮಸ್ಕಾರ','kn'],['வணக்கம்','ta'],['నమస్కారం','te'],['നമസ്കാരം','ml']];let hiI=0;
setInterval(()=>{if(!done||document.hidden||window.__hold||cur>1.2)return;const e=$('#hi'),next=()=>{hiI=(hiI+1)%HI.length;e.textContent=HI[hiI][0];e.lang=HI[hiI][1];};if(still||!e.animate)return next();
 const out=e.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-.5em)'}],{duration:260,easing:'ease-in',fill:'forwards'});
 out.onfinish=()=>{const a=e.getBoundingClientRect().width;next();const b=e.getBoundingClientRect().width;out.cancel();e.animate([{opacity:0,transform:'translateY(.5em)',width:a+'px'},{opacity:1,transform:'none',width:b+'px'}],{duration:440,easing:'cubic-bezier(.2,.8,.2,1)'});};},2600);

/* ---------- loader ---------- */
/* the boarding pass is written for whoever opens it. Name: only if the link carries one (?for=Asha). City: from /api/here, which reads it off the connection and keeps nothing.
   If either is missing or slow, the pass simply prints its plain words */
const WHO=(()=>{let n='';try{n=(new URLSearchParams(location.search).get('for')||'').normalize('NFC').replace(/[^\p{L}\p{M} .'’-]/gu,'').replace(/\s+/g,' ').trim().slice(0,22);}catch(e){}return {name:n,city:'',at:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false})};})();
/* nobody is told where they fly from: a guessed city is often wrong. Every flight only says where it goes, Bengaluru */
/* every flight lands in Bengaluru, so someone already there flies in from their desk, not from Bengaluru to Bengaluru */
let loaded=0;const SC={length:10},kick=()=>{};
var LD=$('#ld'),IN=$('#ldIn'),kind='flap';
try{kind=localStorage.getItem('ppLoader')==='flap'?'pass':'flap';localStorage.setItem('ppLoader',kind)}catch(e){kind=Math.random()<.5?'flap':'pass'}
var CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',progress=0,boardTick=null;
if(kind==='flap'){
 var rows=[['FLIGHT','PP2026'],['CAPTAIN','PRASHANTH PUNJA'],['PASSENGER','YOU'],['TO','BENGALURU'],['STATUS','CHECK-IN']],LN=15,flat=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toUpperCase(),ST=rows.length-1;
 if(WHO.name&&/^[\x20-\x7e]+$/.test(flat(WHO.name)))rows[2][1]=flat(WHO.name).slice(0,LN);
 IN.innerHTML='<div class="flap"><div class="ttl"><span class="k">Departures · PP Air</span><span class="k">Gate 17</span></div>'+rows.map(function(r,ri){var h='<div class="row'+(ri===ST?' st':'')+'"><span class="lab">'+r[0]+'</span>';for(var j=0;j<LN;j++)h+='<span class="t">&nbsp;</span>';return h+'</div>'}).join('')+'<div class="bar"><i></i></div></div>';
 var rowsEl=$$('.flap .row',IN),start=performance.now(),status='CHECK-IN',chg=0;
 var cells=rowsEl.map(function(r,ri){return $$('.t',r).map(function(t,j){return {t:t,d:ri*180+j*45}})});
 boardTick=function(){var now=performance.now()-start,st=progress<.4?'CHECK-IN':progress<.85?'BOARDING':'TAKING OFF';
   /* the status is always a whole word: the tiles turn over once, and never sit on random letters while the page is busy */
   if(st!==status||!chg){status=st;chg=1;var word=(st+'               ').slice(0,LN);cells[ST].forEach(function(c,j){if(c.v===word[j])return;c.v=word[j];c.t.innerHTML=word[j]===' '?'&nbsp;':word[j];c.t.style.animation='none';void c.t.offsetWidth;c.t.style.animation='flapT .42s cubic-bezier(.3,.7,.3,1) '+j*28+'ms backwards'})}
  cells.forEach(function(r,ri){if(ri===ST)return;var val=(rows[ri][1]+'               ').slice(0,LN);r.forEach(function(c,j){var d=c.d,ch=val[j],show;
   if(now<d)show=' ';else if(now<d+520)show=ch===' '&&now>d+260?' ':CH[Math.random()*36|0];else show=ch;c.t.innerHTML=show===' '?'&nbsp;':show})});
  $('.flap .bar i',IN).style.width=(progress*100)+'%'};
}else{
 IN.innerHTML='<div class="bp"><div class="slot"></div><div class="clip"><div class="pass"><div class="main"><div><small>Passenger</small><div class="n" id="bpN">You</div></div><div class="rt"><span>To Bengaluru</span> <i></i> ✈</div><div><small>Captain</small> <span style="font:500 14px var(--sans)">Prashanth Punja</span></div></div><div class="stub"><span>GATE<b>17</b></span><span>SEAT<b>1A</b></span><span>BOARDS<b id="bpT"></b></span></div></div></div><p class="msg k">Printing your boarding pass</p></div>';
 $('#bpT').textContent=WHO.at;if(WHO.name)$('#bpN').textContent=WHO.name;
 boardTick=function(){$('.bp .pass',IN).style.transform='translateY('+(-100+Math.floor(progress*10)/10*100)+'%)'};
}
var shownAt=performance.now(),done=false;
function finish(){if(done)return;done=true;boardTick();setTimeout(function(){LD.classList.add('out');document.body.classList.remove('locked');scrollTo(0,0);cur=0;kick();
  setTimeout(function(){LD.remove()},1400)},kind==='flap'?700:400)}
(function tick(){if(!LD.isConnected)return;var real=loaded/SC.length,el=(performance.now()-shownAt)/(kind==='flap'?3400:3000);progress=Math.min(real,el,1);
 $('#ldPct').textContent=Math.round(progress*100);boardTick();if(progress>=1){finish();return}requestAnimationFrame(tick)})();

async function boot(){try{await Promise.race([Promise.all(['300 40px "Cormorant Garamond"','400 40px "Cormorant Garamond"','500 40px "Cormorant Garamond"','italic 400 40px "Cormorant Garamond"','500 20px "Geist Mono"','400 40px "Pinyon Script"','400 20px Inter'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,3500))]);}catch(e){}
 loaded=3;await new Promise(r=>setTimeout(r,30));O=makeObjects(THREE,U);loaded=6;await new Promise(r=>setTimeout(r,30));
 const rm=O.plane.roof.material=O.plane.roof.material.clone();u.roof=dots(O.plane.roof);{const p={value:1};u.ins=dots(O.plane.inside,{r:{value:1},p});u.plane=dots(O.plane.g,{r:{value:1},p});}
 for(const [k,o] of [['ck',O.ck.g],['cabl',O.cab.lid],['cabx',O.cab.box],['cab',O.cab.g],['dials',O.dials.g],['auto',O.auto.g],['tow',O.towers.g],['mag',O.mag.g],['meal',O.meal.g],['tbl',O.table.g],['win',O.window.g],['pas',O.pass.g],['bag',O.bag.g],['pad',O.pad.g]]){o.traverse(m=>{if(m.isMesh&&!m.userData.dot&&!m.material.isShaderMaterial){m.material=m.material.userData.own===k?m.material:Object.assign(m.material.clone(),{});m.material.userData={own:k};}});u[k]=dots(o);}
 // keep live references after cloning
 O.auto.g.traverse(m=>{if(m.isMesh&&m.material.emissiveIntensity===0&&m.material.emissive&&m.material.emissive.getHex()===0xf2b45c)O.auto.lamp=m.material;});
 const pth=new THREE.CatmullRomCurve3([[5.2,5.4,3],[10,12,5],[17,9,6],[15,2,7],[9,5,7],[14,15,4],[34,18,0],[60,14,-6]].map(p=>new THREE.Vector3(...p)));
 E.line=new THREE.Mesh(new THREE.TubeGeometry(pth,220,.17,8),new THREE.MeshBasicMaterial({color:0xd98a1c}));E.line2=new THREE.Mesh(new THREE.BoxGeometry(150,.22,.22).translate(75,0,0),new THREE.MeshBasicMaterial({color:0xf7c877,transparent:true}));
 for(const o of [O.cab.g,O.ck.g,O.plane.g,O.dials.g,O.auto.g,O.towers.g,O.mag.g,O.meal.g,O.table.g,O.window.g,O.city.g,O.pass.g,O.bag.g,O.pad.g,E.line,E.line2])scene.add(o);
 makeClouds();size();layout();T=makeTouch({THREE,E,A,C,clamp,R,mix,still,bg:bgc,scene,cam,u,dots,clouds,O:()=>O,t:()=>clk(cur),s:()=>cur,inv,mob:()=>mob,asp:()=>cam.aspect,viewW:()=>dist*.4987*cam.aspect,fly,caseI:()=>caseI});T.seats();SND=makeSound({E,flip:new URL('./snd/page-flip.mp3',import.meta.url).href});loaded=8;await new Promise(r=>setTimeout(r,30));
 scene.traverse(o=>{o.userData.v=o.visible;});gl.compile(scene,cam);draw(0,0);DT=makeDetails({THREE,cam,O:()=>O,E,still,busy:()=>T.busy()||document.body.classList.contains('sh')||document.body.classList.contains('rd'),snd:n=>E.snd&&E.snd(n),flying:()=>fl.on});E.cam=cam;EN=makeBelt({THREE,scene,O,E,dots,still,mob:()=>mob,viewW:()=>dist*.4987*cam.aspect,secs:()=>Math.round((performance.now()-(window.__born||0))/1000),bagAt:()=>A.bag,snd:(n,i)=>E.snd&&E.snd(n,i),openBag:()=>T.openBag(),busy:()=>T.busy()||document.body.classList.contains('sh')||document.body.classList.contains('rd')});loaded=10;running=true;lastT=performance.now();requestAnimationFrame(loop);}
splitWords();cards.forEach(c=>c.w=$$('.w',c.e));
boot().catch(e=>{console.error(e);location.replace('/minimal/');});
window.__at=(t,time=2,ed=0)=>window.__story(inv(t),time,ed);window.__story=(t,time=2,ed=0)=>{window.__hold=1;E.dt=ed;intro=window.__intro==null?1:window.__intro;cur=t;T.frame(.001,clk(t));E.blank=false;draw(t,time);return true;};window.__T=()=>T;window.__O=()=>O;window.__D=()=>DT;window.__E=()=>EN;window.__px=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).project(cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight];};
window.__ready=()=>running;
