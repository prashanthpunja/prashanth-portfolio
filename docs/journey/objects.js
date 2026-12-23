/* Every cut-out object in the journey, built in code. Each is centred on its own origin and faces +Z. */
import {buildPlane} from './plane.js';
export const NAVY='#16213E',GOLD='#F2B45C',CREAM='#F6F0E3',BLUE='#3557C8',RED='#B0413E';
export function makeObjects(THREE,U){
const G=()=>new THREE.Group(), V=(x,y,z)=>new THREE.Vector3(x,y,z);
const std=o=>new THREE.MeshStandardMaterial({roughness:.5,metalness:0,...o});
const gloss=o=>new THREE.MeshPhysicalMaterial({roughness:.35,clearcoat:.8,clearcoatRoughness:.15,...o});
const M={navy:gloss({color:0x1d2c55}),cream:std({color:0xf4eddd,roughness:.7}),gold:std({color:0xe9ab4e,metalness:1,roughness:.26}),steel:std({color:0xd5d9df,metalness:1,roughness:.2}),
 dark:std({color:0x141a2b,roughness:.6}),white:gloss({color:0xfaf7f0}),blue:gloss({color:0x2f55c4}),red:gloss({color:0xb0413e})};
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o;};
function rr(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s;}
function rbox(w,h,d,r=1,b=.3){const g=new THREE.ExtrudeGeometry(rr(w-2*b,h-2*b,Math.max(.01,r-b)),{depth:Math.max(.01,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:14});g.translate(0,0,-(d-2*b)/2);return g;}
const lathe=(pts,seg=64)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg);
const curve=(pts,n=40)=>new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(p[0],p[1]))).getPoints(n).map(p=>[Math.max(0,p.x),p.y]);
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const SERIF='"Cormorant Garamond",Georgia,serif',MONO='"Geist Mono",Menlo,monospace',SANS='Inter,Arial,sans-serif',SCRIPT='"Pinyon Script",cursive';
const face=(w,h,t,p,x=0,y=0,z=0,o={})=>mesh(new THREE.PlaneGeometry(w,h),std({map:t,roughness:.75,...o}),p,x,y,z);
/* print stays crisp: pages carry their own colour instead of being lit */
const paper=(w,h,t,p,x,y,z)=>mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,color:0xffffff,toneMapped:false}),p,x,y,z);
const O={};

/* ---- the plane, with a roof that lifts off a real cabin ---- */
{ const B=buildPlane(THREE),g=B.plane,h=B.hull,geo=h.geometry,ix=geo.index.array,P=geo.attributes.position,nu=72;
  const top=[],bot=[];for(let q=0;q<ix.length/6;q++){const i=q%nu,z=P.getZ(ix[q*6]),roof=i>=18&&i<54&&z>-10.4&&z<11.6;for(let k=0;k<6;k++)(roof?top:bot).push(ix[q*6+k]);}
  const gt=geo.clone();gt.setIndex(top);geo.setIndex(bot);
  const roof=mesh(gt,h.material,g);
  const inside=G();g.add(inside);
  const floor=mesh(new THREE.BoxGeometry(3.6,.12,22),std({color:0x24345f,roughness:.9}),inside,0,-.62,.6);
  mesh(new THREE.BoxGeometry(.62,.13,22),std({color:0xe2a752,roughness:.9}),inside,0,-.61,.6);
  const rows=11,seat=[rbox(.72,.95,.2,.16,.07),rbox(.72,.66,.24,.14,.08),rbox(.5,.26,.23,.1,.06)];
  seat[1].rotateX(Math.PI/2);
  const mats=[gloss({color:0xf1e9d8}),gloss({color:0xf1e9d8}),gloss({color:0xe2a752})],xs=[-1.42,-.68,.68,1.42];
  const R=[];for(let r=0;r<rows;r++){const rg=G();rg.position.set(0,-.12,-8.9+r*1.92);inside.add(rg);const own=mats.map(m=>m.clone());
    for(const x of xs){mesh(seat[0],own[0],rg,x,.32,.42).rotation.x=.16;mesh(seat[1],own[1],rg,x,-.12,.05);mesh(seat[2],own[2],rg,x,.72,.5).rotation.x=.16;}
    rg.userData.m=own;R.push(rg);}
  const hero=G();hero.add(g);O.plane={g:hero,inner:g,roof,inside,rows:R,fans:B.fans,gears:B.gears};}

/* ---- five instruments: the process ---- */
{ const g=G(),L=['Deep dive','Collect data','Research','Empathise','Prioritise','Worst cases','Improve','User testing'],items=[];
  const bez=lathe(curve([[5.6,-1],[7,-.9],[7.35,-.1],[7.0,.75],[6.4,.95],[6.05,.55],[5.95,.1]]),96).rotateX(Math.PI/2);
  L.forEach((n,i)=>{const a=G();mesh(bez,M.gold,a);mesh(new THREE.CylinderGeometry(6.9,6.4,1.6,64).rotateX(Math.PI/2),M.dark,a,0,0,-1);
   const t=tex(768,768,(c,w)=>{c.fillStyle='#121b36';c.fillRect(0,0,w,w);c.translate(w/2,w/2);c.strokeStyle='#F6F0E3';
     for(let k=0;k<=40;k++){const q=Math.PI*(.75+1.5*k/40),b=k%5===0;c.lineWidth=b?7:3;c.globalAlpha=b?1:.55;c.beginPath();c.moveTo(Math.cos(q)*(b?296:312),Math.sin(q)*(b?296:312));c.lineTo(Math.cos(q)*344,Math.sin(q)*344);c.stroke();}
     c.globalAlpha=1;c.strokeStyle=GOLD;c.lineWidth=16;c.beginPath();c.arc(0,0,270,Math.PI*1.78,Math.PI*2.02);c.stroke();
     c.fillStyle='#F6F0E3';c.textAlign='center';c.font='500 98px '+SERIF;c.fillText(n,0,190,440);c.fillStyle=GOLD;c.font='500 38px '+MONO;c.fillText('0'+(i+1),0,-118);});
   mesh(new THREE.CircleGeometry(6.05,64),std({map:t,roughness:.6}),a,0,0,.02);
   const nd=G();nd.position.z=.5;a.add(nd);const s=new THREE.Shape();s.moveTo(-.22,-1.3);s.lineTo(.22,-1.3);s.lineTo(.07,4.5);s.lineTo(-.07,4.5);
   mesh(new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false}),gloss({color:0xf2b45c}),nd);mesh(new THREE.CylinderGeometry(.62,.7,.5,32).rotateX(Math.PI/2),M.steel,nd,0,0,.1);
   g.add(a);items.push({a,nd});});
  O.dials={g,items};}

/* ---- the autopilot switch ---- */
{ const g=G();mesh(rbox(30,19,3.4,2.4,.7),gloss({color:0x26345c,roughness:.5}),g);
  const t=tex(1024,648,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#F6F0E3';c.font='500 40px '+MONO;c.textAlign='center';c.letterSpacing='10px';c.fillText('AUTOPILOT',w/2,86);c.font='500 28px '+MONO;c.letterSpacing='4px';c.fillText('ENGAGE',w/2,h-52);c.fillText('JUDGEMENT',196,h-120);c.fillText('SPEED',w-196,h-120);
    c.strokeStyle='rgba(246,240,227,.35)';c.lineWidth=3;for(const x of [196,w-196])for(let k=0;k<11;k++){const q=Math.PI*(.8+1.4*k/10);c.beginPath();c.moveTo(x+Math.cos(q)*128,330+Math.sin(q)*128);c.lineTo(x+Math.cos(q)*146,330+Math.sin(q)*146);c.stroke();}});
  const lab=face(29,18.35,t,g,0,0,1.72,{transparent:true});lab.castShadow=false;
  mesh(rbox(5.4,9.6,1,2.6,.3),M.dark,g,0,0,1.7);const lever=G();lever.position.z=2;g.add(lever);
  mesh(lathe(curve([[.95,0],[.8,2.4],[.62,5]])).rotateX(Math.PI/2),M.steel,lever);const ball=mesh(new THREE.SphereGeometry(1.75,40,28),M.gold,lever,0,0,6.1);
  const knobs=[-9.0,9.0].map(x=>{const k=G();k.position.set(x,.05,1.7);g.add(k);mesh(new THREE.CylinderGeometry(2.7,3,2.4,48).rotateX(Math.PI/2),M.steel,k,0,0,1.1);mesh(rbox(.5,2.4,.3,.2,.1),M.dark,k,0,1.2,2.4);return k;});
  const lamp=std({color:0x3a4263,emissive:0xf2b45c,emissiveIntensity:0});mesh(new THREE.SphereGeometry(.95,32,20),lamp,g,5.2,5.4,1.8);mesh(new THREE.TorusGeometry(1.05,.22,16,40),M.gold,g,5.2,5.4,1.8);
  O.auto={g,lever,knobs,lamp};}

/* ---- three control towers: the career ---- */
{ const g=G(),items=[];[[-17,15],[0,22],[17,30]].forEach(([x,h],i)=>{const a=G();a.position.set(x,-17,0);g.add(a);
   mesh(lathe(curve([[3.4,0],[2.5,h*.12],[1.7,h*.45],[1.55,h*.8],[2.3,h*.94],[3.2,h]])),M.white,a);
   for(let k=1;k<6;k++)mesh(new THREE.TorusGeometry(1.66+(k===1?.35:0),.09,8,48).rotateX(Math.PI/2),M.gold,a,0,h*(.2+k*.11),0);
   mesh(lathe([[3.2,h],[4.3,h+3.1],[4.3,h+3.2],[0,h+3.2]],10),gloss({color:0x1f3f8f,roughness:.08,metalness:.3,flatShading:true}),a);
   for(let k=0;k<10;k++){const q=k/10*Math.PI*2,r=mesh(new THREE.CylinderGeometry(.07,.07,3.4,6),M.white,a,Math.cos(q)*3.78,h+1.6,Math.sin(q)*3.78);r.rotation.set(Math.sin(q)*.34,0,-Math.cos(q)*.34);}
   mesh(lathe([[0,h+4.6],[2.4,h+4.3],[4.7,h+3.5],[4.6,h+3.1],[0,h+3.1]],48),i===2?M.gold:M.navy,a);
   mesh(new THREE.CylinderGeometry(.07,.12,4.4,8),M.steel,a,0,h+6.6,0);mesh(new THREE.SphereGeometry(.32,16,12),std({color:0xb0413e,emissive:0xb0413e,emissiveIntensity:.7}),a,0,h+8.8,0);
   items.push({a,h,tip:V(0,h+9.6,0)});});
  O.towers={g,items};}

/* ---- the inflight magazine ---- */
{ const g=G(),W=15,H=20,pg=(d)=>tex(900,1200,(c,w,h)=>{c.fillStyle='#FFFAEC';c.fillRect(0,0,w,h);c.fillStyle='#16213E';c.textAlign='left';d(c,w,h);});
  const wrap=(c,s,x,y,mw,lh)=>{let l='';for(const w of s.split(' ')){if(c.measureText(l+w).width>mw){c.fillText(l,x,y);y+=lh;l='';}l+=w+' ';}c.fillText(l,x,y);return y+lh;};
  const k=(c,s,y)=>{c.font='500 26px '+MONO;c.fillStyle='#A86F1F';c.letterSpacing='5px';c.fillText(s,70,y);c.letterSpacing='0px';c.fillStyle='#16213E';};
  const cover=pg((c,w,h)=>{c.fillStyle='#2D6FD0';c.fillRect(0,0,w,h);c.fillStyle='#F6F0E3';c.font='300 230px '+SERIF;c.fillText('PP Air',62,236);c.font='500 27px '+MONO;c.fillText('THE PARTNERS ISSUE · 2026',74,306);
    c.fillStyle='#F2B45C';c.beginPath();c.arc(w*.62,h*.6,250,0,7);c.fill();c.fillStyle='#F6F0E3';c.save();c.translate(w*.5,h*.62);c.rotate(-.5);c.beginPath();c.ellipse(0,0,330,34,0,0,7);c.fill();c.beginPath();c.moveTo(-20,0);c.lineTo(-150,250);c.lineTo(-90,250);c.lineTo(90,0);c.lineTo(-90,-210);c.lineTo(-140,-210);c.closePath();c.fill();c.beginPath();c.moveTo(-250,0);c.lineTo(-330,-110);c.lineTo(-290,-110);c.lineTo(-190,0);c.fill();c.restore();
    c.font='400 62px '+SERIF;c.fillText('Twelve brands, one designer',70,h-96);});
  const p1=pg((c,w)=>{k(c,'PARTNERS · 12 BRANDS',110);c.font='500 104px '+SERIF;wrap(c,'Who trusted the design',66,226,w-120,98);c.font='500 50px '+SERIF;['Prezent','PharmEasy','Retailio','Sun Mobility','Soliton','Fitness Court','Akshayakalpa','My Dream Garden','Texas Instruments','Pepper Square','Workday','Cisco'].forEach((b,i)=>{const x=70+(i%2)*400,y=500+Math.floor(i/2)*104;c.fillText(b,x,y);c.fillStyle='rgba(22,33,62,.2)';c.fillRect(x,y+26,340,2);c.fillStyle='#16213E';});});
  const p2=pg((c,w)=>{k(c,'IN THE NEWS',110);c.font='500 104px '+SERIF;wrap(c,'Work that made the papers',66,226,w-120,98);c.font='500 36px '+SANS;c.fillStyle='#26324f';let y=wrap(c,'The EV battery-swapping product I designed for Sun Mobility was covered by national business, tech and auto media.',70,500,w-150,52);c.fillStyle='#16213E';c.font='italic 400 62px '+SERIF;y=wrap(c,'“Your designs are out there in all the news articles that came out.”',70,y+70,w-150,66);c.font='500 24px '+MONO;c.fillStyle='#A86F1F';c.fillText('YUVRAJ SARDA · SUN MOBILITY',70,y+20);});
  mesh(rbox(W,H,.5,.15,.08),M.cream,g,W/2,0,-.35);paper(W,H,p2,g,W/2,0,-.02);
  const N=26,geo=new THREE.PlaneGeometry(W,H,N,1).translate(W/2,0,0),fr=new THREE.Mesh(geo,std({map:cover,roughness:.4})),bk=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:p1,color:0xffffff,toneMapped:false,side:THREE.BackSide}));
  p1.wrapS=THREE.RepeatWrapping;p1.repeat.x=-1;p1.offset.x=1;fr.castShadow=bk.castShadow=fr.receiveShadow=bk.receiveShadow=true;g.add(fr,bk);const PA=geo.attributes.position;
  O.mag={g,W,turn(q){const th=q*Math.PI,b=Math.sin(th)*1.05;let x=0,z=.06;for(let i=0;i<=N;i++){const a=th-b*(i/N-.35)*1.3;if(i){x+=Math.cos(a)*W/N;z+=Math.sin(a)*W/N;}for(const r of [0,1])PA.setXYZ(r*(N+1)+i,x,r?-H/2:H/2,Math.max(.05,z));}PA.needsUpdate=true;geo.computeVertexNormals();}};}

/* ---- medals ---- */
{ const g=G(),items=[];[['2nd','of 24 teams','Hackathon'],['Star','client award','Client Star'],['26','categories','Guinness World Records']].forEach((m,i)=>{const a=G();a.position.set((i-1)*15.5,30,0);g.add(a);
   const len=30+(i===1?5:0);const rib=mesh(new THREE.BoxGeometry(3.6,len,.16),i===1?M.gold.clone():M.red,a,0,-len/2,0);if(i===1){rib.material=M.navy;}mesh(new THREE.BoxGeometry(.9,len,.2),M.cream,a,0,-len/2,0);
   mesh(new THREE.TorusGeometry(1,.24,14,32),M.gold,a,0,-len-.6,0);
   const d=G();d.position.y=-len-7;a.add(d);mesh(lathe(curve([[0,-.55],[5.2,-.55],[5.8,-.1],[5.6,.6],[5.0,.62],[4.8,.35],[0,.35]],60),96).rotateX(Math.PI/2),M.gold,d);
   const t=tex(768,768,(c,w)=>{c.clearRect(0,0,w,w);c.textAlign='center';c.fillStyle='#4A2E08';c.font='400 250px '+SERIF;c.fillText(m[0],w/2,410);c.font='500 44px '+MONO;c.fillText(m[1].toUpperCase(),w/2,496,520);});
   face(9.6,9.6,t,d,0,0,.38,{transparent:true}).castShadow=false;items.push({a,d,name:m[2]});});
  O.medals={g,items};}

/* ---- the meal tray ---- */
{ const g=G(),y=o=>o.rotateX(-Math.PI/2);mesh(y(rbox(36,24,1.2,3,.45)),gloss({color:0x23376f}),g,0,-.6,0);mesh(y(rbox(33.6,21.6,.3,2.4,.1)),std({color:0x2f4688}),g,0,.05,0);
  const dish=(r,h,x,z,p=g)=>mesh(lathe(curve([[0,.1],[r*.55,.12],[r*.72,h*.35],[r,h],[r*.97,h+.12],[r*.66,h*.5],[r*.5,.35],[0,.33]],60)),M.white,p,x,.2,z);
  const at={};
  dish(8,1.3,-6.5,2.2);const fish=mesh(new THREE.SphereGeometry(1,48,28).scale(4.3,1.05,2.1),std({color:0xe58a5b,roughness:.45}),g,-6.3,1.25,1.7);fish.rotation.y=.35;for(let i=0;i<5;i++){const s=mesh(new THREE.TorusGeometry(1.5,.1,8,24,Math.PI),std({color:0xf5c09c}),g,-9+i*1.35,1.05,2.6-i*.5);s.rotation.y=1.3;s.scale.set(1,.72,1);}
  for(let i=0;i<7;i++){const s=mesh(new THREE.CapsuleGeometry(.3,5.4,6,12).rotateZ(Math.PI/2),std({color:i%2?0x5d8a35:0x75a344}),g,-6.6+i*.12,.95,4.6+i*.36);s.rotation.y=.35+Math.sin(i*3)*.07;}
  mesh(new THREE.CylinderGeometry(1.25,1.25,.28,40),std({color:0xf7d64a}),g,-1.7,1.35,-.6).rotation.set(.5,0,-.4);
  const cl=G();cl.position.set(-6.5,.6,2.2);g.add(cl);mesh(lathe(curve([[7.3,0],[7.25,1.4],[6.3,4.4],[3.8,6.5],[.01,7.1]],60),96),M.steel,cl);mesh(new THREE.TorusGeometry(7.35,.28,14,96).rotateX(Math.PI/2),M.gold,cl);mesh(new THREE.SphereGeometry(.95,28,20),M.gold,cl,0,8.1,0);mesh(new THREE.CylinderGeometry(.35,.55,.8,20),M.gold,cl,0,7.4,0);
  dish(4.2,2.3,7.2,5);let sd=5;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const q=rn()*6.28,r=Math.sqrt(rn())*2.8,s=mesh(new THREE.IcosahedronGeometry(.5+rn()*.4,1),std({color:[0x4f8a3b,0x7fb24a,0xc8402f,0xf0c04a][i%7<4?i%2:i%7<6?2:3],flatShading:true}),g,7.2+Math.cos(q)*r,1.5+rn()*.9,5+Math.sin(q)*r);s.scale.y=.55;s.rotation.set(rn()*3,rn()*3,0);}
  dish(3.6,1.2,14,-1);for(let i=0;i<4;i++){const q=i*1.6;mesh(new THREE.SphereGeometry(1.02,24,18),std({color:[0xe9b56b,0xd99a4d][i%2],roughness:.7}),g,14+Math.cos(q)*1.25,1.2,-1+Math.sin(q)*1.25);}
  mesh(lathe([[0,0],[1.75,0],[2.1,5.6],[2.0,5.6],[1.68,.25],[0,.25]]),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.32,roughness:.04,clearcoat:1}),g,1.6,.2,-6.6);mesh(new THREE.CylinderGeometry(1.92,1.68,3.9,48),gloss({color:0xf39a1d}),g,1.6,2.4,-6.6);
  const cake=G();cake.position.set(9.4,.3,-6);g.add(cake);dish(3.4,.7,9.4,-6);[[0x5a2f1b,.9],[0xf6e6cb,.45],[0x5a2f1b,.9],[0xf6e6cb,.4]].reduce((h,[c,t])=>{mesh(y(rbox(3.6,2.7,t,.2,.05)),std({color:c,roughness:.8}),cake,0,h+t/2,0);return h+t;},.4);mesh(new THREE.SphereGeometry(.55,24,18),M.red,cake,0,3.4,0);
  mesh(y(rbox(1.0,11,.18,.4,.06)),M.steel,g,-15.6,.45,2.5);mesh(y(rbox(.8,10,.18,.35,.06)),M.steel,g,2.4,.45,4.2).visible=false;
  /* the fold-out table the meal tray stands on; it is fixed to the cabin wall under the window */
  {const tb=gloss({color:0xe6dcc8,roughness:.55,clearcoat:.25}),br=std({color:0xb9ac93,roughness:.6});mesh(y(rbox(43,29,1.3,3.4,.45)),tb,g,0,-1.95,-1.2);for(const x of [-15,15]){mesh(rbox(3.4,1.5,6,.6,.25),br,g,x,-2.3,-17.2);mesh(new THREE.CylinderGeometry(.62,.62,4.4,20).rotateZ(Math.PI/2),M.gold,g,x,-2,-15.4);}}
  O.meal={g,cl,pts:{strategy:V(-6.5,3,2.2),research:V(7.2,3.2,5.4),proto:V(14.4,3,-.6),systems:V(.6,8.4,-6.6),ai:V(10.6,7.4,-6)}};}

/* ---- the window ---- */
{ const g=G(),s=rr(27,38,12.5),h=rr(18.4,28.6,8.8);s.holes.push(h);
  const fr=new THREE.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:true,bevelThickness:1.1,bevelSize:1,bevelSegments:8,curveSegments:32});mesh(fr,gloss({color:0xf3eee2,roughness:.55,clearcoat:.3}),g,0,0,-1.6);
  const h2=rr(18.9,29.1,9);const s2=rr(20.2,30.4,9.6);s2.holes.push(h2);mesh(new THREE.ExtrudeGeometry(s2,{depth:.5,bevelEnabled:false,curveSegments:32}),M.gold,g,0,0,1.9);
  const view=new THREE.ShaderMaterial({uniforms:{uT:{value:0},uD:{value:0},uR:{value:1}},vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 p;uniform float uT,uD,uR;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   float fb(vec2 q){return n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*9.)*.08;}
   void main(){vec2 q=p*.16+vec2(uT*.9,uT*.35);vec2 w=q+.5*(vec2(fb(q*.7),fb(q*.7+7.))-.5);w=mat2(.94,.34,-.34,.94)*w;vec2 c=floor(w*vec2(2.1,2.9));c.x+=0.;vec2 f=fract(w*vec2(2.1,2.9));float r=h(c);
    vec3 g=mix(vec3(.22,.42,.13),vec3(.62,.66,.24),r);g=mix(g,vec3(.86,.70,.33),step(.78,r));g=mix(g,vec3(.50,.36,.2),step(.93,r));float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));g=mix(vec3(.10,.24,.10),g,smoothstep(.015,.05,e));g*=.86+.3*fb(q*7.);
    float rv=abs(q.y-.55*sin(q.x*1.5+.6)-.16*sin(q.x*4.)-.1);g=mix(g,vec3(.12,.24,.12),1.-smoothstep(.10,.16,rv));g=mix(g,vec3(.20,.50,.78),1.-smoothstep(.075,.10,rv));
    float cl=fb(q*1.15+vec2(uT*.35,3.));vec2 d=fract(gl_FragCoord.xy/7.)-.5;float k=smoothstep(.56,.76,cl);g=mix(g,vec3(1.),step(length(d),k*.8));
    g=mix(g,vec3(.055,.085,.20),uD);if(uR<.999&&length(d)>uR*.8)discard;gl_FragColor=vec4(g,1.);}`});
  const vm=new THREE.Mesh(new THREE.ShapeGeometry(rr(19.4,29.6,9.2),32),view);vm.position.z=-1.9;g.add(vm);
  const sh=G();sh.position.set(0,14.6,-1.2);g.add(sh);const pan=mesh(new THREE.ShapeGeometry(rr(19.2,29.4,9.1),24).translate(0,-14.6,0),std({color:0xe9e2d2,roughness:.8,side:THREE.DoubleSide}),sh);mesh(rbox(6,1,.8,.45,.2),M.gold,sh,0,-27,.5);
  /* the wall around it: panel joints only, the painted backdrop is the wall itself */
  {const jm=new THREE.MeshBasicMaterial({color:0xcdbf9f,transparent:true,opacity:.55}),jn=(w,h,x,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),jm);m.position.set(x,y,-2.6);g.add(m);};jn(.28,150,-19.5,20);jn(.28,150,31,20);jn(50.5,.28,5.75,-25.6);}
  O.window={g,view,shade:sh,pts:[V(-6.5,6,-1),V(6.5,-.5,-1),V(-6.5,-9.5,-1)]};}

/* ---- the city at night ---- */
{ const g=G(),n=8200,p=[],c=[],z=[];let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<n;i++){let x=(rn()-.5)*300,y=-rn()*260;if(rn()<.62){if(rn()<.5)x=Math.round(x/11)*11+(rn()-.5)*.8;else y=Math.round(y/13)*13+(rn()-.5)*.8;}if(Math.abs(x)<9&&y>-200)continue;const k=.45+.55*Math.exp(-Math.pow((x-40)/70,2)-Math.pow((y+150)/90,2));p.push(x,0,y);const w=rn();c.push(k*1.7,k*1.7*(w<.8?.66:.86),k*1.7*(w<.8?.30:.72));z.push(.9+rn()*rn()*2.6);}
  for(let i=0;i<34;i++)for(const x of [-7,7]){p.push(x,.2,10-i*7);c.push(1.3,1.1,.78);z.push(2.0);}for(let i=0;i<60;i++){p.push(0,.2,10-i*4);c.push(1.2,1.2,1.2);z.push(.9);}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(p,3));ge.setAttribute('col',new THREE.Float32BufferAttribute(c,3));ge.setAttribute('sz',new THREE.Float32BufferAttribute(z,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{H:U.H,k:{value:0}},vertexShader:'attribute vec3 col;attribute float sz;uniform float H;varying vec3 c;void main(){c=col;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(sz*H*projectionMatrix[1][1]*.42/-v.z,1.5,26.);}',
   fragmentShader:'varying vec3 c;uniform float k;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=(exp(-r*r*7.)+.25*(1.-r))*k;gl_FragColor=vec4(c*a,a*.9);}'});
  const pt=new THREE.Points(ge,m);pt.frustumCulled=false;g.add(pt);O.city={g,m};}

/* ---- passport and stamp ---- */
{ const g=G(),W=16,H=22,page=d=>tex(800,1100,(c,w,h)=>{c.fillStyle='#FDF5E1';c.fillRect(0,0,w,h);c.strokeStyle='rgba(53,87,200,.13)';c.lineWidth=2;for(let i=0;i<26;i++){c.beginPath();for(let x=0;x<=w;x+=20)c.lineTo(x,i*46+Math.sin(x*.012+i*.5)*26);c.stroke();}d(c,w,h);});
  const kv=(c,k,v,x,y)=>{c.font='500 23px '+MONO;c.fillStyle='#A86F1F';c.fillText(k,x,y);c.font='500 54px '+SERIF;c.fillStyle='#101a35';c.fillText(v,x,y+52);};
  const cov=tex(800,1100,(c,w,h)=>{c.fillStyle='#1b2a55';c.fillRect(0,0,w,h);c.textAlign='center';c.fillStyle=GOLD;c.strokeStyle=GOLD;c.font='400 66px '+SERIF;c.letterSpacing='8px';c.fillText('REPUBLIC OF',w/2,200);c.fillText('DESIGN',w/2,278);c.lineWidth=6;c.beginPath();c.arc(w/2,560,150,0,7);c.stroke();c.beginPath();c.moveTo(w/2-110,600);c.lineTo(w/2+120,500);c.lineTo(w/2+30,640);c.lineTo(w/2+6,570);c.closePath();c.fill();c.font='400 66px '+SERIF;c.fillText('PASSPORT',w/2,900);});
  const id=page((c,w,h)=>{c.font='500 23px '+MONO;c.fillStyle='#A86F1F';c.fillText('PASSPORT · REPUBLIC OF DESIGN',56,86);c.fillStyle='#1b2a55';c.fillRect(56,130,250,320);c.fillStyle=GOLD;c.font='400 170px '+SCRIPT;c.textAlign='center';c.fillText('PP',181,350);c.textAlign='left';kv(c,'SURNAME','Punja',346,156);kv(c,'GIVEN NAME','Prashanth',346,268);kv(c,'BORN','Kolar Gold Fields',346,380);kv(c,'PROFESSION','Principal UX Designer',56,530);kv(c,'RESIDENCE','Bengaluru, since 2011',56,650);c.font='400 27px '+MONO;c.fillStyle='#3C4A68';c.fillText('P<DSNPUNJA<<PRASHANTH<<<<<<<<<<<<<',56,970);c.fillText('PPAIR<KGF<BLR<<<<<<<<<<<<<<<<<<<<2',56,1014);});
  const rm=page(c=>{c.font='500 23px '+MONO;c.fillStyle='#A86F1F';c.fillText('REMARKS',56,86);kv(c,'2011–15','BE, Information Science',56,160);c.font='500 31px '+SANS;c.fillStyle='#3C4A68';c.fillText('RNSIT, Bengaluru',56,254);kv(c,'2015–17','PG, Interaction Design',56,330);c.font='500 31px '+SANS;c.fillStyle='#3C4A68';c.fillText('NICC, Bengaluru',56,424);kv(c,'SPEAKS','South Indian languages, Hindi',56,500);});
  mesh(rbox(W,H,.7,.9,.15),M.navy,g,W/2,0,-.5);mesh(rbox(W-.6,H-.6,.5,.6,.05),M.cream,g,W/2,0,-.1);paper(W-.6,H-.6,rm,g,W/2,0,.17);
  const lid=G();lid.position.z=.3;g.add(lid);mesh(rbox(W,H,.36,.9,.12),M.navy,lid,W/2,0,.1);const cvm=face(W-.3,H-.3,cov,lid,W/2,0,.3);const idm=paper(W-.6,H-.6,id,lid,W/2,0,-.1);idm.rotation.y=Math.PI;
  const ink=face(8.4,8.4,tex(512,512,(c,w)=>{c.clearRect(0,0,w,w);c.translate(w/2,w/2);c.rotate(-.24);c.strokeStyle=c.fillStyle='#B0413E';c.lineWidth=12;c.beginPath();c.arc(0,0,226,0,7);c.stroke();c.lineWidth=4;c.beginPath();c.arc(0,0,204,0,7);c.stroke();c.textAlign='center';c.font='600 62px '+MONO;c.fillText('ADMITTED',0,14,360);c.font='500 36px '+MONO;c.fillText('BENGALURU',0,-58);c.fillText('PP AIR · 2026',0,76);}),g,W/2+2.6,-5.6,.22,{transparent:true});ink.castShadow=false;
  const st=G();g.add(st);mesh(new THREE.CylinderGeometry(4.3,4.4,1.5,48).rotateX(Math.PI/2),M.dark,st,0,0,.9);mesh(lathe(curve([[3.6,0],[2.6,.8],[1.2,2.6],[1.1,4.6],[2.1,6.6],[2.1,8.2],[.01,9.4]],60)).rotateX(Math.PI/2),gloss({color:0x8a4a22}),st,0,0,1.6);
  O.pass={g,lid,ink,st,W,cvm};}

/* ---- a row of seat backs, each with its own screen. The screen has the shape of the viewer's window, so it can grow into the page ---- */
O.makeSeats=(asp,draw)=>{const g=G(),port=asp<.9,sw=port?15:23,sh=sw/asp,W=30,H=port?sh+20:44,items=[],top=H/2-6-sh/2-(port?1:3);
  const c1=gloss({color:0xf2eada,roughness:.6,clearcoat:.25}),c2=gloss({color:0xe2a245,roughness:.5,clearcoat:.4}),stitch=std({color:0xcdb98c});
  const back=rbox(W,H,5,6,1.6),head=rbox(W-3,7.5,6.4,3,1.2),bz=rbox(sw+2,sh+2,.9,1.3,.35),pk=rbox(W-5,9.5,1.4,1.6,.5),arm=rbox(3.2,H*.42,8,1.5,.6),lk=rbox(4,1.1,.7,.5,.15),mg=rbox(9,12,.35,.3,.1);
  for(let i=0;i<5;i++){const a=G();g.add(a);const oy=-top;mesh(back,c1,a,0,oy,-4.4);mesh(head,c2,a,0,oy+H/2-2,-4.2);
    const b=mesh(bz,M.dark,a,0,0,-.62);if(!port){mesh(lk,M.gold,a,0,-sh/2-3,-1.4);const m=mesh(mg,M.blue,a,5,-sh/2-8.5,-1.5);m.rotation.z=-.07;mesh(pk,c2,a,0,oy-H/2+7,-1.3);}
    for(const x of [-1,1]){mesh(arm,M.navy,a,x*(W/2+1.6),oy-H*.24,-5);mesh(new THREE.BoxGeometry(.16,H*.7,.1),stitch,a,x*(W/2-2.6),oy-1,-1.86);}
    const cv=document.createElement('canvas');cv.width=port?512:1024;cv.height=Math.round(cv.width/asp);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
    const s=new THREE.Mesh(new THREE.PlaneGeometry(sw,sh),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));s.userData.dot=0;a.add(s);items.push({a,s,t,cv,i:-1});}
  g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});items.forEach(x=>{x.s.castShadow=x.s.receiveShadow=false;});
  return {g,items,sw,sh,H,gap:36.5,draw};};

/* ---- the suitcase ---- */
{ const g=G();mesh(rbox(24,31,11,3.4,1.3),gloss({color:0x244a9e,roughness:.4}),g);for(let i=-3;i<=3;i++){mesh(rbox(1.1,27,11.7,.5,.3),gloss({color:0x2b57b6,roughness:.4}),g,i*3,0,0);}
  mesh(rbox(24.5,.8,11.6,.3,.2),M.dark,g,0,0,0).visible=false;mesh(new THREE.BoxGeometry(24.3,.01,.01),M.dark,g);
  for(const x of [-1,1])for(const y of [-1,1]){mesh(new THREE.SphereGeometry(2.5,28,20),M.gold,g,x*10.2,y*13.7,3.9).scale.set(1,1,.8);}
  for(const x of [-1,1]){mesh(new THREE.CylinderGeometry(.42,.42,12,16),M.steel,g,x*4.6,20.5,-3);mesh(new THREE.TorusGeometry(1.7,.62,14,32).rotateY(Math.PI/2),M.dark,g,x*8.6,-17,2.6);mesh(new THREE.TorusGeometry(1.7,.62,14,32).rotateY(Math.PI/2),M.dark,g,x*8.6,-17,-2.8);}
  mesh(rbox(11,2,2,1,.4),M.dark,g,0,26.8,-3);mesh(rbox(8,1.6,1.6,.7,.3),M.gold,g,0,16.6,2);
  const tag=G();tag.position.set(5.2,16.4,3.6);g.add(tag);mesh(new THREE.CylinderGeometry(.12,.12,5,8),M.red,tag,0,-2,2.6);const card=G();card.position.set(0,-9.4,3.6);tag.add(card);mesh(rbox(7.6,11,.35,1,.1),M.cream,card);
  face(7.2,10.6,tex(540,795,(c,w)=>{c.clearRect(0,0,w,795);c.textAlign='center';c.fillStyle='#A86F1F';c.font='500 34px '+MONO;c.fillText('IDEA → IMPACT',w/2,150);c.fillStyle='#16213E';c.font='300 150px '+SERIF;c.fillText('Résumé',w/2,360,470);c.font='400 60px '+SERIF;c.fillText('Prashanth Punja',w/2,470);c.fillStyle='#16213E';for(let i=0;i<34;i++)c.fillRect(74+i*11.6,560,[3,7,4,9,3][i*7%5],130);}),card,0,0,.2,{transparent:true}).castShadow=false;
  O.bag={g,tag};}
return O;
}
