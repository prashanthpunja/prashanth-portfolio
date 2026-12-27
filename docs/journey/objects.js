/* Every cut-out object in the journey, built in code. Each is centred on its own origin and faces +Z. */
import {EXIT} from './data.js';
import {buildPlane} from './plane.js';
import {LID,TRAY,READ,SALUTE,GRIP,HEAD} from './hands.js';
export const NAVY='#16213E',GOLD='#F2B45C',CREAM='#F6F0E3',BLUE='#3557C8',RED='#B0413E';
/* the aircraft seen from behind, as it is on the runway: the stamp on the passport cover (traced from the 3D plane) */
const WING=[[[36.0,20.2],[31.4,19.9],[28.4,18.1],[27.9,19.7],[26.3,19.9],[25.6,19.5],[25.3,17.1],[26.7,16.0],[25.3,12.5],[25.3,10.4],[26.0,8.4],[20.1,8.4],[18.5,9.7],[14.7,10.0],[13.7,10.6],[12.8,12.4],[10.6,14.0],[6.1,15.9],[2.3,16.7],[-2.0,16.7],[-8.5,15.1],[-12.5,12.7],[-13.9,10.2],[-18.5,9.7],[-19.8,8.4],[-25.7,8.4],[-25.3,12.8],[-27.0,16.3],[-26.0,16.2],[-25.1,17.1],[-25.3,19.5],[-26.0,19.9],[-27.9,19.7],[-28.2,17.8],[-29.8,19.1],[-32.5,20.2],[-36.0,20.2],[-38.9,18.9],[-41.2,16.6],[-42.0,15.0],[-42.6,13.3],[-42.6,10.6],[-41.0,7.1],[-41.6,6.5],[-51.1,5.4],[-52.7,5.4],[-54.3,6.5],[-55.1,6.5],[-56.7,4.9],[-58.1,4.6],[-74.8,2.7],[-75.9,2.7],[-77.5,4.0],[-79.1,4.0],[-80.7,2.2],[-81.8,1.9],[-104.7,-0.5],[-108.7,-1.9],[-112.9,-5.5],[-115.1,-10.6],[-116.7,-17.1],[-115.8,-18.1],[-114.3,-17.7],[-111.8,-10.6],[-109.7,-6.6],[-107.1,-4.3],[-103.9,-3.5],[-38.4,1.6],[-36.9,1.5],[-37.2,-0.4],[-36.5,-1.3],[-33.8,-1.6],[-32.9,-0.7],[-32.5,1.6],[-14.4,1.9],[-13.6,-4.3],[-47.8,-8.4],[-50.8,-9.4],[-51.2,-10.1],[-50.5,-11.0],[-48.4,-11.6],[-10.6,-8.6],[-7.7,-11.3],[-3.0,-13.3],[-1.9,-58.1],[-0.8,-61.0],[-0.1,-61.4],[0.8,-61.0],[1.3,-60.0],[1.9,-56.5],[3.0,-13.3],[8.2,-11.0],[10.6,-8.6],[48.4,-11.6],[50.5,-11.0],[51.2,-10.1],[50.3,-9.2],[47.6,-8.4],[13.6,-4.3],[14.4,1.9],[32.5,1.6],[32.9,-0.7],[33.8,-1.6],[36.5,-1.3],[36.9,1.5],[38.4,1.6],[103.9,-3.5],[107.1,-4.3],[109.7,-6.6],[111.8,-10.6],[114.3,-17.7],[115.8,-18.1],[116.7,-17.1],[115.3,-11.5],[112.9,-5.5],[108.7,-1.9],[104.4,-0.5],[81.8,1.9],[80.7,2.2],[80.3,3.1],[78.8,4.0],[77.5,4.0],[75.9,2.7],[74.8,2.7],[58.1,4.6],[56.7,4.9],[56.3,5.8],[55.1,6.5],[54.3,6.5],[52.7,5.4],[41.6,6.5],[40.7,6.9],[42.6,10.6],[42.3,14.4],[41.2,16.6],[38.9,18.9]]];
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
/* sculpted skin: positions x1000, normals, colour, triangles */
const skin=(d,p)=>{const b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,ge=new THREE.BufferGeometry(),P=new Int16Array(b(d.p)),q=new Float32Array(P.length);for(let i=0;i<P.length;i++)q[i]=P[i]/1000;
  ge.setAttribute('position',new THREE.BufferAttribute(q,3));ge.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b(d.n)),3,true));const u=new Uint8Array(b(d.c)),cl=new Float32Array(u.length);for(let i=0;i<u.length;i++)cl[i]=Math.pow(u[i]/255,2.2);ge.setAttribute('color',new THREE.BufferAttribute(cl,3));ge.setIndex(new THREE.BufferAttribute(new Uint16Array(b(d.i)),1));
  return mesh(ge,std({color:0xffffff,vertexColors:true,roughness:.62}),p);};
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
  const floor=mesh(new THREE.BoxGeometry(3.6,.12,22),std({color:0x24345f,roughness:.9}),inside,0,-.47,.6);
  mesh(new THREE.BoxGeometry(.62,.13,22),std({color:0xe2a752,roughness:.9}),inside,0,-.46,.6);
  const rows=11,seat=[rbox(.72,.95,.2,.16,.07),rbox(.72,.66,.24,.14,.08),rbox(.5,.26,.23,.1,.06)];
  seat[1].rotateX(Math.PI/2);
  const mats=[gloss({color:0xf1e9d8}),gloss({color:0xf1e9d8}),gloss({color:0xe2a752})],xs=[-1.42,-.68,.68,1.42];
  const R=[];for(let r=0;r<rows;r++){const rg=G();rg.position.set(0,-.12,-8.9+r*1.92);inside.add(rg);const own=mats.map(m=>m.clone());
    for(const x of xs){mesh(seat[0],own[0],rg,x,.32,.42).rotation.x=.16;mesh(seat[1],own[1],rg,x,-.12,.05);mesh(seat[2],own[2],rg,x,.72,.5).rotation.x=.16;}
    rg.userData.m=own;R.push(rg);}
  /* the exit row: the last row, behind a curtain. Three seats with more room, each in its project's own colour */
  const X=R[rows-1],exit=[];X.clear();X.position.z=10.72;X.userData.m=[];
  EXIT.forEach((p,k)=>{const s=G();s.position.set((k-1)*1.18,0,0);s.scale.setScalar(1.18);X.add(s);const b=gloss({color:p.c}),h=gloss({color:0xfffbf0});
    mesh(seat[0],b,s,0,.32,.42).rotation.x=.16;mesh(seat[1],b,s,0,-.12,.05);mesh(seat[2],h,s,0,.72,.5).rotation.x=.16;s.userData={b,own:b.color.clone(),dim:b.color.clone().lerp(new THREE.Color(0xd8d2c4),.68)};exit.push(s);});
  const strip=face(3.56,.86,tex(1424,344,(c,w,h)=>{c.fillStyle='#1F7A55';c.fillRect(0,0,w,h);c.fillStyle='#FFFBF0';c.font='500 190px '+MONO;c.textAlign='center';c.textBaseline='middle';c.fillText('EXIT ROW',w/2,h/2+10);}),inside,0,-.385,9.86);strip.rotation.x=-Math.PI/2;strip.castShadow=false;
  const cloth=[std({color:0xb04430,roughness:.85}),std({color:0xc4523c,roughness:.85})],fold=new THREE.CylinderGeometry(.1,.1,1.25,12);
  for(const s of [-1,1])for(let i=0;i<7;i++)mesh(fold,cloth[i%2],inside,s*(1.72-i*.135),.2,9.17+(i%2?.03:-.03));
  mesh(new THREE.CylinderGeometry(.035,.035,3.6,10),std({color:0xf2b45c}),inside,0,.84,9.17).rotation.z=Math.PI/2;
  const hero=G();hero.add(g);O.plane={exit,g:hero,inner:g,roof,inside,fairing:B.fairing,rows:R,fans:B.fans,gears:B.gears,glass:{o:g,p:g.userData.glass}};}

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

/* ---- the cockpit ---- everything is placed around the middle of the eight gauges */
{ const g=G(),pan=gloss({color:0x2348a6,roughness:.66,clearcoat:.12}),pan2=gloss({color:0x1b3a8c,roughness:.7,clearcoat:.1}),pad=std({color:0x131c38,roughness:.92}),frm=gloss({color:0x1a2f70,roughness:.72,clearcoat:.1}),scr=std({color:0x9db0dd,metalness:.8,roughness:.35});
  // the gauge panel, and the plain one beside it where the words sit
  mesh(rbox(50,27.5,1.6,2.6,.5),pan,g,0,0,-2.2);mesh(rbox(46,27.5,1.2,2.6,.4),pan,g,-51,0,-2.6);mesh(rbox(40,27.5,1.2,2.6,.4),pan,g,48,0,-2.6);
  for(const [cx,w] of [[0,50],[-51,46],[48,40]])for(const x of [-1,1])for(const y of [-1,1]){const c=mesh(new THREE.CylinderGeometry(.42,.42,.4,20).rotateX(Math.PI/2),scr,g,cx+x*(w/2-1.7),y*12.05,-1.3);mesh(rbox(.6,.12,.1,.05,.02),M.dark,g,cx+x*(w/2-1.7),y*12.05,-1.06);}
  // eight warning lights under the hood, one for each step
  const lamps=[];mesh(rbox(27,2.3,1,.6,.2),M.dark,g,0,15.9,-2.2);for(let k=0;k<8;k++){const m=std({color:0x4a5478,emissive:0xf2b45c,emissiveIntensity:0});lamps.push(mesh(rbox(2.4,1.2,.5,.28,.12),m,g,(k-3.5)*3.15,15.9,-1.5));}
  // padded hood
  const hood=new THREE.Shape();hood.moveTo(-14,0);hood.lineTo(6.5,-.6);hood.bezierCurveTo(9,-.6,9.4,1.2,8.6,2.4);hood.bezierCurveTo(6,4.6,-4,5.2,-14,5.4);hood.closePath();
  const hg=new THREE.ExtrudeGeometry(hood,{depth:190,bevelEnabled:false,curveSegments:20});hg.rotateY(-Math.PI/2);hg.translate(85,17.6,0);mesh(hg,pad,g);mesh(new THREE.CylinderGeometry(.16,.16,190,10).rotateZ(Math.PI/2),M.gold,g,-10,19.1,9.15);
  // foot of the autopilot unit, standing on the hood
  mesh(rbox(20,6,4,1.4,.4),M.dark,g,0,25.6,-1.4);
  // windscreen
  const o=new THREE.Shape();o.moveTo(-190,14);o.lineTo(190,14);o.lineTo(190,120);o.lineTo(-190,120);o.closePath();
  const win=(x0,x1,a,b)=>{const p=new THREE.Path(),R=7,yb=17,q=[[x0,yb],[x1,yb],[x1-b,67],[x0+a,67]];q.forEach((c,k)=>{const p0=q[(k+3)%4],p1=q[(k+1)%4],d=(u,v)=>{const L=Math.hypot(v[0]-u[0],v[1]-u[1]);return [u[0]+(v[0]-u[0])/L*R,u[1]+(v[1]-u[1])/L*R];},s=d(c,p0),e=d(c,p1);k?p.lineTo(...s):p.moveTo(...s);p.quadraticCurveTo(c[0],c[1],...e);});p.closePath();o.holes.push(p);};
  win(-146,-83,16,3);win(-77,-12,3,0);win(-6,54,0,3);win(60,136,3,18);
  mesh(new THREE.ExtrudeGeometry(o,{depth:3.4,bevelEnabled:true,bevelThickness:1,bevelSize:.9,bevelSegments:5,curveSegments:10}),frm,g,0,0,-30);
  for(const x of [-80,-9,57])for(let k=0;k<5;k++)mesh(new THREE.SphereGeometry(.42,14,10),scr,g,x,24+k*9.4,-25.4).castShadow=false;const top=G();g.add(top);for(let x=-130;x<130;x+=9)mesh(new THREE.SphereGeometry(.42,14,10),scr,top,x,71.5,-25.4).castShadow=false;
  // overhead: a row of switches at the top edge of the glass
  mesh(rbox(200,15,6,2,.6),pan2,g,-10,82,-22);for(let k=0;k<20;k++){const a=G();a.position.set(-68+k*6.4,78.5,-18.6);top.add(a);mesh(new THREE.CylinderGeometry(.9,1,.6,20).rotateX(Math.PI/2),scr,a);const lv=mesh(new THREE.CapsuleGeometry(.32,1.7,4,10),M.steel,a,0,k%3?.9:-.9,.9);lv.rotation.x=k%3?.5:-.5;}
  // the pilots' places: a seat on each side of the pedestal, a yoke in front of each, within reach of the hands
  mesh(rbox(330,46,2,2,.4),pan2,g,-10,-6,-6.4);mesh(rbox(330,90,2,2,.4),pan2,g,-10,-73,-8);
  const flr=mesh(new THREE.BoxGeometry(330,2,150),std({color:0x16224a,roughness:.92}),g,0,-47.4,66);flr.castShadow=false;
  const shell=gloss({color:0xf2eada,roughness:.6,clearcoat:.2}),cush=std({color:0x1b2a55,roughness:.9}),amb=gloss({color:0xe2a245,roughness:.5,clearcoat:.35}),yks=[],seats=G();g.add(seats);
  const cv=new THREE.CatmullRomCurve3([[-11,11,0],[-11.6,5,.4],[-9,.6,.8],[-4,-.6,1],[0,-.8,1],[4,-.6,1],[9,.6,.8],[11.6,5,.4],[11,11,0]].map(p=>new THREE.Vector3(...p)));
  for(const sx of [-1,1]){
    const col=mesh(new THREE.CylinderGeometry(1.7,2.3,30,24),pad,g,sx*36,-35,5);col.rotation.x=.42;(g.userData.side||(g.userData.side=[])).push([col,sx]);
    const yk=G();yk.position.set(sx*36,-22.6,12.4);yk.scale.setScalar(.82);g.add(yk);yks.push(yk);g.userData.side.push([yk,sx]);
    mesh(new THREE.TubeGeometry(cv,90,1.25,18),pad,yk);for(const x of [-1,1]){mesh(new THREE.SphereGeometry(1.3,24,18),pad,yk,x*11,11,0);mesh(new THREE.CylinderGeometry(.5,.5,.5,20).rotateX(Math.PI/2),M.red,yk,x*11.05,9.7,1.2);}mesh(rbox(9,5.6,2.6,1.4,.5),pad,yk,0,-.8,1.2);
    // the seat, seen from behind: shell, headrest on two posts, cushion, armrests, base on its rail
    const st=G();st.position.set(sx*36,0,66);seats.add(st);g.userData.side.push([st,sx]);
    mesh(rbox(25,40,5.4,6,1.3),shell,st,0,-14,0);mesh(rbox(20,33,1.2,4.6,.5),cush,st,0,-14,3);for(const x of [-3.4,3.4])mesh(new THREE.CylinderGeometry(.55,.55,7,16),M.steel,st,x,7.4,0);mesh(rbox(15,9.4,5,3.4,1.2),amb,st,0,12.4,0);
    if(sx<0){/* the left seat is mine: my name on the headrest, my mark pressed softly into the back */
     const nm=face(12.4,4.65,tex(1024,384,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#16213E';c.textAlign='center';c.font='600 176px '+SERIF;c.fillText('Capt. Punja',w/2,h/2+56,w-20);}),st,0,12.4,2.56,{transparent:true,roughness:.9});nm.castShadow=false;
     const lg=face(9.2,6.97,tex(1056,800,(c,w,h)=>{c.clearRect(0,0,w,h);c.scale(8,8);c.fillStyle='#F6F0E3';c.fill(new Path2D('M0 1H101a31 31 0 0 1 0 62H80V99H61V71L25 99 13 88 34 70C20 66 11 56 11 41V15H3.5ZM31 15V41a15 15 0 0 0 30 0V15ZM80 15.5V48H98.5a16.2 16.2 0 0 0 0-32.5Z'),'evenodd');}),st,0,-6.4,3.66,{transparent:true,opacity:.3,roughness:.9});lg.castShadow=false;}
    mesh(rbox(24,6,23,2.4,1),shell,st,0,-34,-11);for(const x of [-1,1])mesh(rbox(3.2,3,18,1.3,.5),cush,st,x*13.4,-21,-8);
    mesh(new THREE.CylinderGeometry(4.4,5.6,8,32),pad,st,0,-41,-10);mesh(rbox(20,1.4,30,.6,.3),scr,st,0,-46,-10);}
  // the captain, in the left seat and seen from behind: cap, white shirt, four gold bars on each shoulder, both hands on the yoke
  let right=null;const hat=G();const cap=G(),head=G();cap.position.set(-36,0,55);seats.add(cap);g.userData.side.push([cap,-1]);
  {const sk=std({color:0xb57d55,roughness:.75}),hr=std({color:0x17141a,roughness:.85}),sh=std({color:0xf7f3e8,roughness:.85}),nv=std({color:0x16224a,roughness:.7});
   /* a body with a chest, a waist and a belt, then trousers, knees and shoes on the floor: the camera comes past his side, so all of it is seen */
   const loft=(rows,m,p,nx=2.5)=>{const h0=rows[0][0],h1=rows[rows.length-1][0],ge=new THREE.CylinderGeometry(1,1,1,56,40),Q=ge.attributes.position;
    for(let i=0;i<Q.count;i++){const k=.5-Q.getY(i),y=h0+(h1-h0)*k;let j=0;while(j<rows.length-2&&y<rows[j+1][0])j++;const A=rows[j],Z=rows[j+1],f=Math.min(1,Math.max(0,(y-A[0])/(Z[0]-A[0]))),e=f*f*(3-2*f),v=n=>A[n]+(Z[n]-A[n])*e,x=Q.getX(i),z=Q.getZ(i),r=Math.hypot(x,z);
     if(r<1e-4){Q.setXYZ(i,0,y,v(3));continue;}const cx=x/r,cz=z/r,g=1/Math.pow(Math.pow(Math.abs(cx),nx)+Math.pow(Math.abs(cz),nx),1/nx);Q.setXYZ(i,cx*g*r*v(1),y,cz*g*r*v(2)+v(3));}ge.computeVertexNormals();return mesh(ge,m,p);};
   const tr=std({color:0x34477f,roughness:.8}),bl=std({color:0x0c1020,roughness:.5});
   loft([[1.5,7,4,0],[-1.5,11.6,5.2,0],[-7,12.4,6,0],[-15,11,5.7,.2],[-22,9.5,5.3,.5],[-26.4,10,5.6,.6]],sh,cap);
   loft([[-25.8,10.15,5.75,.6],[-27.6,10.3,5.85,.6]],bl,cap);loft([[-27.3,10.2,5.8,.6],[-29.4,10.9,6.5,.2],[-31,10.2,6.6,-.6]],tr,cap);
   for(const x of [-1,1]){const limb=(pts,r0,r1,m,cap2)=>{const cu=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)),false,'catmullrom',.5),T=new THREE.TubeGeometry(cu,48,1,28),Q=T.attributes.position,V=new THREE.Vector3(),K=new THREE.Vector3();for(let i=0;i<=48;i++){const u=i/48;cu.getPointAt(u,K);const r=r0+(r1-r0)*u;for(let b=0;b<=28;b++){const n=i*29+b;V.fromBufferAttribute(Q,n).sub(K).multiplyScalar(r).add(K);Q.setXYZ(n,V.x,V.y,V.z);}}T.computeVertexNormals();return mesh(T,m,cap2);};
    limb([[x*5.4,-27.6,1],[x*6.2,-27,-9],[x*6.9,-27.2,-18.6]],5,4.1,tr,cap);mesh(new THREE.SphereGeometry(4.15,30,22),tr,cap,x*6.9,-27.4,-18.9);
    limb([[x*6.9,-27.6,-19.2],[x*7.1,-35,-21.4],[x*7.2,-43.6,-22.6]],3.95,2.7,tr,cap);
    const sho=mesh(new THREE.SphereGeometry(1,34,22),bl,cap,x*7.3,-44.6,-25.4);sho.scale.set(2.55,1.9,5.2);mesh(rbox(4.8,.7,9.8,.33,.15),bl,cap,x*7.3,-46,-25.4);}
   const bar=mesh(new THREE.CapsuleGeometry(5.6,18.5,12,28).rotateZ(Math.PI/2),sh,cap,0,-3.6,0);bar.scale.set(1,1,.95);
   for(const x of [-1,1]){const e=G();e.position.set(x*10.6,1.7,0);e.rotation.z=-x*.16;cap.add(e);mesh(rbox(8.6,.9,5.2,.4,.2),nv,e);for(let k=0;k<4;k++)mesh(rbox(.75,.4,5.3,.12,.08),M.gold,e,x*(3.2-k*1.45),.55,0);
    // long sleeves that narrow to the cuff, then a hand closed round the horn of the yoke
    const sleeve=pts=>{const arm=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),tg=new THREE.TubeGeometry(arm,60,1,40),P=tg.attributes.position,v=new THREE.Vector3(),c=new THREE.Vector3();
    for(let a=0;a<=60;a++){const u=a/60;arm.getPointAt(u,c);const r=5-2.85*Math.pow(u,.7);for(let b=0;b<=40;b++){const n=a*41+b;v.fromBufferAttribute(P,n).sub(c).multiplyScalar(r).add(c);P.setXYZ(n,v.x,v.y,v.z);}}tg.computeVertexNormals();return tg;},REST=[[x*13.6,-4.4,.3],[x*16,-12,-2.6],[x*16.2,-18.6,-13],[x*12.6,-19.8,-26],[x*10,-19.2,-36.5]],am=mesh(sleeve(REST),sh,cap);mesh(new THREE.SphereGeometry(5.35,30,22),sh,cap,x*13.6,-4.4,.3);
    const hd=G();hd.position.set(x*9.6,-18.6,-40.4);cap.add(hd);if(x>0)right={am,sleeve,REST,hd};const gr=skin(GRIP,hd);gr.scale.set(.9,.9,x*.9);gr.rotation.set(0,-Math.PI/2,0);gr.position.set(x*1.85,0,-3.6);if(x>0){const fl=skin(SALUTE,hd);fl.scale.setScalar(.9);fl.visible=false;right.gr=gr;right.fl=fl;}}
   mesh(new THREE.TorusGeometry(4.1,1.25,14,36).rotateX(Math.PI/2),sh,cap,0,3,-.4).scale.set(1,1.25,1);
   head.position.set(0,15.4,-1);cap.add(head);
   skin(HEAD,head);
   head.add(hat);const L=(q,m,f=0)=>{const ge=new THREE.LatheGeometry(q.map(v=>new THREE.Vector2(...v)),88);if(f){const Q=ge.attributes.position;for(let i=0;i<Q.count;i++){const y=Q.getY(i),k=Math.min(1,Math.max(0,(y-5.6)/4));Q.setY(i,y-Q.getZ(i)*.17*k+k*.2);Q.setZ(i,Q.getZ(i)*(1+.05*k));}ge.computeVertexNormals();}const o=mesh(ge,m,hat,0,0,.15);o.scale.z=1.1;return o;};
   L([[5.95,2.7],[6.15,2.75],[6.25,2.9],[6.3,5.9],[6.1,6.1]],nv);L([[6.31,3.85],[6.46,3.92],[6.5,4.05],[6.5,4.85],[6.46,4.98],[6.31,5.05]],M.gold);
   const cr=new THREE.CatmullRomCurve3([[6.05,5.9],[6.75,6.5],[7.75,7.6],[8.25,8.5],[8.12,9.15],[7.2,9.55],[4.6,9.8],[2,9.9],[.01,9.92]].map(v=>new THREE.Vector3(v[0],v[1],0)),false,'catmullrom',.5);L(cr.getPoints(56).map(v=>[Math.max(.01,v.x),v.y]),sh,1);
   const pk=mesh(new THREE.CylinderGeometry(6.6,7.1,.5,48,1,false,Math.PI*.62,Math.PI*.76),nv,hat,0,3,-1.7);pk.rotation.x=.18;}
  // pedestal: thrust levers and a few switches, between the two seats
  {const p=G();p.position.set(0,-46,0);g.add(p);const top=mesh(rbox(17,2.6,44,1.6,.6),pan,p,0,20.5,24);top.rotation.x=.2;mesh(rbox(15.6,22,43,1.6,.5),pan2,p,0,8.6,24);
   for(const x of [-3.2,0,3.2]){mesh(rbox(1.1,.5,13,.3,.1),M.dark,p,x,24.3,13).rotation.x=.2;const l=G();l.position.set(x,22.6,11+(x?0:2));l.rotation.x=-.34;p.add(l);mesh(new THREE.CylinderGeometry(.42,.5,8,16),M.steel,l,0,4,0);mesh(new THREE.CapsuleGeometry(1.15,1.5,8,20).rotateZ(Math.PI/2),M.gold,l,0,8.4,0);}
   for(let k=0;k<3;k++)for(const x of [-5,0,5]){const c=mesh(new THREE.CylinderGeometry(1.25,1.4,1.2,28),k===1?M.gold:M.steel,p,x,20.4-k*1.05+.2,27+k*5.6);c.rotation.x=.2;}}
  // side walls, each with its own window, so the room is closed when seen from the back
  for(const sx of [-1,1]){const sh=new THREE.Shape();sh.moveTo(-8,-48);sh.lineTo(150,-48);sh.lineTo(150,96);sh.lineTo(-8,96);sh.closePath();const w=new THREE.Path();w.moveTo(6,22);w.lineTo(44,22);w.quadraticCurveTo(50,22,49,28);w.lineTo(42,58);w.quadraticCurveTo(40,64,34,64);w.lineTo(6,64);w.quadraticCurveTo(0,64,0,58);w.lineTo(0,28);w.quadraticCurveTo(0,22,6,22);sh.holes.push(w);
   const wl=mesh(new THREE.ExtrudeGeometry(sh,{depth:2,bevelEnabled:false,curveSegments:10}),frm,g,sx*104,0,0);wl.rotation.y=-Math.PI/2;wl.castShadow=false;}
  /* a salute: the right hand leaves the yoke, comes up flat with the fingertips to the edge of his cap, and goes back; his head dips a little */
  const UP=[[13.6,-4.4,.3],[21.2,-5.6,-2],[26.4,-3.2,-3.4],[20.3,3.6,-3.4],[14.3,10.6,-3.3]],TIP=new THREE.Vector3(7.75,18.7,-3.9);let was=-1;
  const FX=new THREE.Vector3(.655,-.755,.01).normalize(),FZ=new THREE.Vector3(-.3,-.22,-.92),FY=new THREE.Vector3().crossVectors(FZ,FX).normalize();FZ.crossVectors(FX,FY);const Q1=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(FX,FY,FZ)),Q0=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,-Math.PI/2,0)),WR=new THREE.Vector3(9.6*.9,0,0),V1=new THREE.Vector3();
  const salute=k=>{if(k===was)return;was=k;const f=Math.min(1,k/.86),l=Math.max(0,(k-.8)/.2),b=Math.sin(f*Math.PI)*4.5,m=(a,z)=>a+(z-a)*f,pts=right.REST.map((p,i)=>[m(p[0],UP[i][0])+(i>1?b*.6:0),m(p[1],UP[i][1]),m(p[2],UP[i][2])]);right.am.geometry.dispose();right.am.geometry=right.sleeve(pts);
   const up=f>.16;right.gr.visible=!up;right.fl.visible=up;
   if(up){const e=pts[4],a=pts[3],h=right.fl;V1.set(e[0]-a[0],e[1]-a[1],e[2]-a[2]).normalize();right.hd.position.set(e[0],e[1],e[2]);h.quaternion.copy(Q0).slerp(Q1,f);h.position.copy(WR).applyQuaternion(h.quaternion).multiplyScalar(-1).addScaledVector(V1,.3);}else right.hd.position.set(9.6,-18.6,-40.4);
   head.rotation.x=-l*.05;head.rotation.z=l*.03;hat.userData.k=l;};
  O.ck={g,lamps,yks,seats,top,cap:head,man:cap,salute};}

/* ---- the cabin from inside ---- looking forward down the aisle. z=0 is the cockpit door; the rows come towards the viewer */
{ const g=G(),lid=G(),box=G();g.add(lid,box); // box: the walls. They give way to the aircraft's own skin as the view rises
  const cream=gloss({color:0xf2eada,roughness:.62,clearcoat:.2}),amb=gloss({color:0xe2a245,roughness:.5,clearcoat:.35}),wall=std({color:0xf3ecdc,roughness:.85}),bin=gloss({color:0xfbf7ec,roughness:.5,clearcoat:.3}),nav=std({color:0x1b2a55,roughness:.9}),L=440,N=10,GAP=34,X=[28.5,52.5];
  const fl=[];for(const [p,z0,z1] of [[box,-10,12],[g,12,372]]){const l=z1-z0,z=(z0+z1)/2,q=[mesh(new THREE.BoxGeometry(150,2,l),nav,p,0,-47,z),mesh(new THREE.BoxGeometry(25,.5,l),amb,p,0,-45.8,z)];for(const x of [-1,1])q.push(mesh(new THREE.BoxGeometry(.7,.6,l),M.cream,p,x*12.9,-45.7,z));if(p===g)fl.push(...q);} // the strip by the door goes with the walls; the rest is as long and as wide as the aircraft's own floor
  // bulkhead with the cockpit door open
  const o=new THREE.Shape();o.moveTo(-76,-46);o.lineTo(76,-46);o.lineTo(76,44);o.lineTo(-76,44);o.closePath();const d=new THREE.Path();d.moveTo(-15.5,-45.5);d.lineTo(-15.5,24);d.quadraticCurveTo(-15.5,31,-8.5,31);d.lineTo(8.5,31);d.quadraticCurveTo(15.5,31,15.5,24);d.lineTo(15.5,-45.5);d.closePath();o.holes.push(d);
  mesh(new THREE.ExtrudeGeometry(o,{depth:3,bevelEnabled:true,bevelThickness:.6,bevelSize:.6,bevelSegments:3,curveSegments:12}),wall,box,0,0,-3);
  {const f=new THREE.CatmullRomCurve3([[-15.8,-45,1.4],[-15.8,0,1.4],[-15.8,23,1.4],[-14,29,1.4],[-8,31.4,1.4],[0,31.6,1.4],[8,31.4,1.4],[14,29,1.4],[15.8,23,1.4],[15.8,0,1.4],[15.8,-45,1.4]].map(p=>new THREE.Vector3(...p)));mesh(new THREE.TubeGeometry(f,120,.8,10),M.gold,box);}
  const dr=mesh(rbox(30,76,2,3,.6),cream,box,-16.5,-7.5,15);dr.rotation.y=Math.PI/2;mesh(new THREE.SphereGeometry(1.2,20,16),M.gold,box,-14.6,-8,26);
  const sg=face(38,9.5,tex(1024,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#16213E';c.textAlign='center';c.font='500 150px '+SERIF;c.fillText('PP Air',w/2,180);}),box,0,38,1.4,{transparent:true});sg.castShadow=false;
  // side walls with windows
  const sky=new THREE.MeshBasicMaterial({color:0x4d97dc,toneMapped:false});
  for(const x of [-1,1]){const w=mesh(new THREE.BoxGeometry(2,92,L),wall,box,x*76,-1,L/2-10);w.receiveShadow=true;for(let k=0;k<N+2;k++){const z=26+k*GAP,wf=mesh(rbox(13,19,1.6,5.6,.5),bin,box,x*74.6,-4,z);wf.rotation.y=-x*Math.PI/2;const gl=new THREE.Mesh(new THREE.ShapeGeometry(rr(9,14.4,4.2),14),sky);gl.position.set(x*73.6,-4,z);gl.rotation.y=-x*Math.PI/2;box.add(gl);}
    mesh(new THREE.BoxGeometry(.8,1,L),M.gold,box,x*74.8,-19,L/2-10);}
  // roof: bins, ceiling, light strips. It lifts away before the camera rises
  mesh(new THREE.BoxGeometry(152,2,L),wall,lid,0,45,L/2-10);
  for(const x of [-1,1]){for(let k=0;k<N+3;k++)mesh(rbox(34,17,GAP-.8,5,1),bin,lid,x*58,34,14+k*GAP);mesh(new THREE.BoxGeometry(2.4,.8,L),new THREE.MeshBasicMaterial({color:0xfff1d0,toneMapped:false}),lid,x*38,43.4,L/2-10);mesh(new THREE.BoxGeometry(1.2,.8,L),M.gold,lid,x*41,26,L/2-10);}
  // ten rows
  const seats=[];const inst=(ge,m,f,c=N*4)=>{const q=new THREE.InstancedMesh(ge,m,c),mt=new THREE.Matrix4();let n=0;for(let k=0;k<N;k++)for(const sx of [-1,1])for(const x of X){f(mt,sx*x,40+k*GAP,k);q.setMatrixAt(n++,mt);}q.castShadow=q.receiveShadow=true;q.frustumCulled=false;g.add(q);ge.computeBoundingBox();seats.push({q,b:q.instanceMatrix.array.slice(),d:ge.boundingBox.getSize(new THREE.Vector3())});return q;};
  inst(rbox(22.5,42,5,5,1.2),cream,(m,x,z)=>m.makeTranslation(x,-21,z));inst(rbox(19.5,7.6,6.4,2.6,.9),amb,(m,x,z)=>m.makeTranslation(x,-3.4,z));inst(rbox(22.5,7,17,2.4,.9),cream,(m,x,z)=>m.makeTranslation(x,-35,z-10));
  inst(rbox(15.5,10.6,1,1.2,.35),M.dark,(m,x,z)=>m.makeTranslation(x,-15.5,z+2.5));inst(new THREE.PlaneGeometry(13.6,8.7),new THREE.MeshBasicMaterial({map:tex(512,328,(c,w,h)=>{c.fillStyle='#1848B8';c.fillRect(0,0,w,h);c.strokeStyle='#F2B45C';c.lineWidth=5;c.setLineDash([3,13]);c.lineCap='round';c.beginPath();c.moveTo(70,220);c.quadraticCurveTo(w/2,40,w-70,220);c.stroke();}),toneMapped:false}),(m,x,z)=>m.makeTranslation(x,-15.5,z+3.12)).castShadow=false;
  inst(rbox(18,8,1.2,1.4,.4),amb,(m,x,z)=>m.makeTranslation(x,-33,z+2.7));inst(rbox(2.6,3,15,1.1,.4),nav,(m,x,z)=>m.makeTranslation(x+(x>0?-1:1)*(Math.abs(x)<40?11.6:-0),-26,z-9));
  /* on the way up, each seat here turns into the same seat of the aircraft: back, headrest and cushion go to the exact place and size they have there, and the extras fold away. So the change from one model to the other cannot be seen.
     W: from the aircraft's own space to this cabin's; y: how high each row stands there */
  const TO=[[[.72,.95,.2],[.32,.42],.16],[[.5,.26,.23],[.72,.5],.16],[[.72,.24,.66],[-.12,.05],0]],XS={'-52.5':-1.42,'-28.5':-.68,'28.5':.68,'52.5':1.42},v=new THREE.Vector3(),e=new THREE.Vector3(),z=new THREE.Vector3(),r=new THREE.Quaternion(),X1=new THREE.Vector3(1,0,0),mm=new THREE.Matrix4(),up=new THREE.Matrix4(),tg=new THREE.Matrix4();let at=0;
  const morph=(k,W,y)=>{const dy=-46-v.set(0,-.41,0).applyMatrix4(W).y;if(k===at)return dy;at=k;
   /* k=1 is exactly the aircraft's own matrix for that part (its slight roll included), k=0 is the cabin's; the parts are drawn on the straight line between */
   up.makeTranslation(0,dy,0).multiply(W);const goal=(p,rx,sz)=>tg.copy(up).multiply(mm.compose(p,r.setFromAxisAngle(X1,rx),z.set(...sz))),blend=(to,b0)=>{for(let q=0;q<16;q++)to[q]=b0[q]+(tg.elements[q]-b0[q])*k;};
   fl.forEach((o,i)=>{if(!o.userData.b){o.updateMatrix();o.userData.b=o.matrix.elements.slice();o.matrixAutoUpdate=false;}
    goal(i===0?e.set(0,-.47,.6):e.set(i<2?0:(i===2?-.31:.31),-.46,.6),0,i===0?[3.6/150,.06,22/360]:i===1?[.62/25,.26,22/360]:[.001,.2,22/360]);blend(o.matrix.elements,o.userData.b);o.matrixWorldNeedsUpdate=true;});
   seats.forEach((p,j)=>{const T=TO[j],own=j<3,u=Math.min(1,k*1.7);let n=0;for(let R=0;R<N;R++)for(const s1 of [-1,1])for(const x of [28.5,52.5]){const i=n*16;
     if(own){goal(e.set(XS[s1*x],-.12+T[1][0],-8.9+R*1.92+T[1][1]),T[2],[T[0][0]/p.d.x,T[0][1]/p.d.y,T[0][2]/p.d.z]);for(let q=0;q<16;q++)p.q.instanceMatrix.array[i+q]=p.b[i+q]+(tg.elements[q]-p.b[i+q])*k;}
     else{v.set(XS[s1*x],-.12+.32,-8.9+R*1.92+.42).applyMatrix4(up);e.set(p.b[i+12],p.b[i+13],p.b[i+14]).lerp(v,k);p.q.setMatrixAt(n,mm.compose(e,r.identity(),z.setScalar(Math.max(.001,1-u))));}
     n++;}p.q.instanceMatrix.needsUpdate=true;});return dy;};
  O.cab={g,lid,box,morph};}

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

/* ---- the captain's clipboard. Its size follows the printed list laid over it (w, h: the paper; both in scene units) ---- */
{const g=G(),wood=gloss({color:0xb9772f,roughness:.5,clearcoat:.35}),pap=new THREE.MeshBasicMaterial({color:0xfffaec,toneMapped:false}),pap2=std({color:0xe9e0cb,roughness:.95}),mk=m=>mesh(new THREE.BufferGeometry(),m,g),bd=mk(wood),p2=mk(pap2),p1=mk(pap),cl=G(),pen=G();g.add(cl,pen);bd.castShadow=p2.castShadow=p1.castShadow=false; /* or it would leave the dials beside it in the dark */
 mesh(rbox(9.5,2.5,.9,.7,.3),M.steel,cl,0,0,.3);mesh(new THREE.CylinderGeometry(.62,.62,8.2,28).rotateZ(Math.PI/2),M.steel,cl,0,.75,.75);mesh(rbox(5.4,1.9,.5,.85,.2),M.steel,cl,0,2,.25);mesh(new THREE.TorusGeometry(.5,.16,12,32),M.steel,cl,0,2.35,.6);
 for(const x of [-3.7,3.7])mesh(new THREE.SphereGeometry(.28,18,12),M.gold,cl,x,-.55,.75);
 {const b=mesh(new THREE.CapsuleGeometry(.44,9.4,8,24),M.navy,pen);mesh(new THREE.CylinderGeometry(.47,.47,.5,28),M.gold,pen,0,1.2,0);mesh(new THREE.ConeGeometry(.42,1.3,24).rotateX(Math.PI),M.gold,pen,0,-5.6,0);mesh(rbox(.26,3,.22,.1,.05),M.gold,pen,0,3.4,.55);mesh(new THREE.CylinderGeometry(.45,.45,.35,28),M.gold,pen,0,5,0);}
 pen.traverse(m=>{m.castShadow=false;});
 let key='';O.pad={g,fit(w,h){const k=w.toFixed(1)+'/'+h.toFixed(1);if(k===key)return;key=k;for(const [m,q] of [[bd,rbox(w+2.6,h+3.6,1,1.3,.3)],[p2,rbox(w,h,.12,.25,.03)],[p1,rbox(w,h,.12,.25,.03)]]){m.geometry.dispose();m.geometry=q;}
  bd.position.set(0,.5,-.9);p2.position.set(.35,-.3,-.3);p2.rotation.z=-.012;p1.position.set(0,0,-.14);cl.position.set(0,h/2+.45,.1);const s=Math.min(1,w/34);cl.scale.setScalar(s);pen.position.set(w/2+1.5,h*.02,.35);pen.scale.setScalar(s);}};}

/* ---- the inflight magazine ---- */
{ const g=G(),W=15,H=20,pg=(d)=>tex(1350,1800,c=>{const w=900,h=1200;c.scale(1.5,1.5);c.fillStyle='#FFFAEC';c.fillRect(0,0,w,h);c.fillStyle='#16213E';c.textAlign='left';d(c,w,h);});
  const wrap=(c,s,x,y,mw,lh)=>{let l='';for(const w of s.split(' ')){if(c.measureText(l+w).width>mw){c.fillText(l,x,y);y+=lh;l='';}l+=w+' ';}c.fillText(l,x,y);return y+lh;};
  const k=(c,s,y)=>{c.font='500 26px '+MONO;c.fillStyle='#A86F1F';c.letterSpacing='5px';c.fillText(s,70,y);c.letterSpacing='0px';c.fillStyle='#16213E';};
  const drawCover=sun=>pg((c,w,h)=>{c.fillStyle='#2D6FD0';c.fillRect(0,0,w,h);c.fillStyle='#F6F0E3';c.font='300 230px '+SERIF;c.fillText('PP Air',62,236);c.font='500 27px '+MONO;c.fillText('THE PARTNERS ISSUE · 2026',74,306);
    if(sun){c.fillStyle='#F2B45C';c.beginPath();c.arc(w*.62,h*.6,250,0,7);c.fill();}c.fillStyle='#F6F0E3';
    c.font='400 62px '+SERIF;c.fillText('Ten brands, one designer',70,h-96);}),cover=drawCover(true),cover2=drawCover(false); /* cover2: after the sun has lifted off to become the medal */
  const p1=pg((c,w)=>{k(c,'PARTNERS · 10 BRANDS',110);c.font='500 104px '+SERIF;wrap(c,'Who trusted the design',66,226,w-120,98);c.font='500 50px '+SERIF;for(let i=0;i<4;i++){c.fillStyle='rgba(22,33,62,.16)';for(const x of [70,470])c.fillRect(x,533+i*128,350,2);}c.fillStyle='#16213E';c.font='500 40px '+SERIF;c.fillText('Fitness Court',560,740);c.font='500 48px '+SERIF;c.fillText('My Dream Garden',470,870);});
  const p2=pg((c,w)=>{k(c,'IN THE NEWS',110);c.font='500 104px '+SERIF;wrap(c,'Work that made the papers',66,226,w-120,98);c.font='500 32px '+SANS;c.fillStyle='#26324f';wrap(c,'The EV battery-swapping product I designed for Sun Mobility was covered by national business, tech and auto media.',70,418,w-130,45);
    c.fillStyle='rgba(22,33,62,.16)';for(let i=0;i<3;i++)c.fillRect(70,633+i*90,750,2);c.fillStyle='#16213E';c.font='500 40px '+SERIF;c.fillText('Deccan Herald',160,871);
    c.font='italic 400 52px '+SERIF;let y=wrap(c,'“Your designs are out there in all the news articles that came out.”',70,994,w-150,56);c.font='500 24px '+MONO;c.fillStyle='#A86F1F';c.fillText('YUVRAJ SARDA · SUN MOBILITY',70,y+2);});
  /* brands and papers in their own marks, all printed in the page's one ink */
  [p1,p2].forEach((t,i)=>{const m=new Image();m.onload=()=>{t.image.getContext('2d').drawImage(m,0,0,900,1200);t.needsUpdate=true;};m.src=new URL(`c/mag-logos-${i+1}.webp`,import.meta.url).href;});
  mesh(rbox(W,H,.5,.15,.08),M.cream,g,W/2,0,-.35);paper(W,H,p2,g,W/2,0,-.02);
  const N=26,geo=new THREE.PlaneGeometry(W,H,N,1).translate(W/2,0,0),fr=new THREE.Mesh(geo,std({map:cover,roughness:.4})),bk=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:p1,color:0xffffff,toneMapped:false,side:THREE.BackSide}));
  p1.wrapS=THREE.RepeatWrapping;p1.repeat.x=-1;p1.offset.x=1;fr.castShadow=bk.castShadow=fr.receiveShadow=bk.receiveShadow=true;g.add(fr,bk);const pt=new THREE.TextureLoader().load(new URL('c/cover-plane.webp',import.meta.url).href);pt.colorSpace=THREE.SRGBColorSpace;pt.anisotropy=8;const pr=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:pt,transparent:true,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));pr.renderOrder=1;pr.visible=false;pr.castShadow=pr.receiveShadow=false;g.add(pr);const PA=geo.attributes.position;
  O.mag={g,W,print:pr,sun(on){const m=on?cover:cover2;if(fr.material.map!==m)fr.material.map=m;},turn(q){const th=q*Math.PI,b=Math.sin(th)*1.05;let x=0,z=.06;for(let i=0;i<=N;i++){const a=th-b*(i/N-.35)*1.3;if(i){x+=Math.cos(a)*W/N;z+=Math.sin(a)*W/N;}for(const r of [0,1])PA.setXYZ(r*(N+1)+i,x,r?-H/2:H/2,Math.max(.05,z));}PA.needsUpdate=true;geo.computeVertexNormals();}};}

/* ---- the meal tray ---- */
{ const root=G(),g=G();root.add(g);const y=o=>o.rotateX(-Math.PI/2);mesh(y(rbox(36,24,1.2,3,.45)),gloss({color:0x23376f}),g,0,-.6,0);mesh(y(rbox(33.6,21.6,.3,2.4,.1)),std({color:0x2f4688}),g,0,.05,0);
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
  /* cabin crew hands: one on the lid's knob, one on the tray's rim. The sleeve carries on out of the picture */
  const hand=(d,sl)=>{const h=G();skin(d,h);const c=G();c.position.set(sl[0],sl[1],-.1);c.rotation.z=sl[2]-Math.PI/2;h.add(c);const L=(a,m)=>mesh(lathe(a,48),m,c);
    L([[1.6,0],[2.02,0],[2.08,.1],[2.1,1.6]],std({color:0xfbf7ec,roughness:.8}));L([[1.9,.95],[2.3,.95],[2.42,1.08],[2.75,8],[3.5,60]],std({color:0x1d2c55,roughness:.75}));for(const z of [2.1,3.1])L([[2.4,z],[2.53,z+.05],[2.55,z+.5],[2.42,z+.55]],M.gold);return h;};
  const hl=hand(LID,[12.7,4.15,.245]);hl.position.set(0,8.1,0);cl.add(hl);const ht=hand(TRAY,[12.5,1.7,.31]);ht.scale.z=-1;g.add(ht);
  /* the reader's hand, in page axes: the thumb lies on the cover, the fingers go behind it, and we look into the palm */
  {const w=G(),h=hand(READ,[10.4,-.05,0]);h.scale.setScalar(1.12);h.rotation.z=-.1;w.add(h);
   /* it takes the corner that sticks out of the pocket: the arm comes in from the right, above the pocket, the thumb goes on the cover and the four fingers behind it */
   const mv=(out,al,up)=>w.position.set(O.mag.W-3+out,3.6+al,.12+up);mv(0,0,0);w.visible=false;O.mag.g.add(w);O.mag.hand={g:w,h,mv};}
  /* the seat in front, and the table that folds out of it. The tray is put down on this */
  const T=G();{const tb=gloss({color:0xe9e0cd,roughness:.55,clearcoat:.25}),c1=gloss({color:0x2a4a94,roughness:.62,clearcoat:.18}),c2=gloss({color:0xe2a245,roughness:.5,clearcoat:.4}),st=std({color:0x4d6db8});
    const fold=G();fold.position.set(0,-3.2,-18.4);T.add(fold);T.userData.fold=fold;mesh(y(rbox(43,29,1.3,3.4,.45)),tb,fold,0,1.25,17.2);const bk=(w,h,d,r,b,m,x,yy,z,p=T)=>mesh(rbox(w,h,d,r,b),m,p,x,yy,z);
    bk(52,78,7,9,2,c1,0,6,-22.6);bk(48,12,8.6,4.5,1.6,c2,0,41,-22.2);for(const x of [-1,1]){bk(.22,56,.2,.1,.05,st,x*21.4,4,-19.05);bk(2.4,2.2,17,.9,.4,M.steel,x*17.5,0,6.9,fold);mesh(new THREE.CylinderGeometry(1.5,1.5,2.8,24).rotateZ(Math.PI/2),M.gold,T,x*17.5,-3.2,-18.4);}
    bk(44,13,1.6,2,.5,c2,0,-17,-18.7);bk(38,10.5,1.1,2.2,.5,c2,0,-18.6,-14.9);for(const x of [-1,1])bk(1.6,10.5,4.4,.6,.4,c2,x*18.6,-18.6,-17);bk(36.6,1.7,4,.7,.5,c2,0,-23.4,-17);bk(38.4,.7,1.5,.3,.2,M.gold,0,-13.2,-14.9);bk(5,1.7,1.1,.7,.25,M.gold,0,5.2,-18.6);
    bk(31,20,1.2,1.7,.4,M.dark,0,19.6,-18.7);const scrs=['In-flight reading','Meal service'].map(tl=>tex(1144,704,(c,w,h)=>{c.fillStyle='#0F1836';c.fillRect(0,0,w,h);c.strokeStyle='#F2B45C';c.lineWidth=5;c.setLineDash([4,16]);c.lineCap='round';c.beginPath();c.moveTo(150,470);c.quadraticCurveTo(w/2,170,w-150,470);c.stroke();c.setLineDash([]);c.fillStyle='#F2B45C';for(const x of [150,w-150]){c.beginPath();c.arc(x,470,13,0,7);c.fill();}c.fillStyle='#F6F0E3';c.font='300 104px '+SERIF;c.textAlign='center';c.fillText(tl,w/2,610);})),sf=face(28.6,17.6,scrs[1],T,0,19.6,-18.05);sf.castShadow=false;T.userData.line=n=>{if(sf.material.map!==scrs[n])sf.material.map=scrs[n];};}
  O.table={g:T};O.meal={g:root,tray:g,hl,ht,cl,pts:{strategy:V(-6.5,3,2.2),research:V(7.2,3.2,5.4),proto:V(14.4,3,-.6),lead:V(1.6,4.6,-6.4),ai:V(9.4,4.1,-5.9)}};}


/* ---- the window ---- */
{ const cr=(w,h,r)=>{const p=rr(w,h,r).getPoints(40),o=[];p.forEach(q=>{const l=o[o.length-1];if(!l||l.distanceTo(q)>.02)o.push(q);});if(o[0].distanceTo(o[o.length-1])<.02)o.pop();return o;};
  const g=G(),s=new THREE.Shape(cr(27,38,12.5)),h=new THREE.Path(cr(18.4,28.6,8.8));s.holes.push(h);
  const fr=new THREE.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:true,bevelThickness:1.1,bevelSize:1,bevelSegments:8,curveSegments:32});mesh(fr,gloss({color:0xf3eee2,roughness:.55,clearcoat:.3}),g,0,0,-1.6);
  const h2=new THREE.Path(cr(18.9,29.1,9));const s2=new THREE.Shape(cr(20.2,30.4,9.6));s2.holes.push(h2);mesh(new THREE.ExtrudeGeometry(s2,{depth:.5,bevelEnabled:false,curveSegments:32}),M.gold,g,0,0,1.9);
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
  O.window={g,view,vm,shade:sh,pts:[V(-6.5,8.2,-1),V(6.5,2.6,-1),V(-6.5,-5,-1),V(6.5,-10.6,-1)],mus:V(-5.4,-20.2,-1)};}

/* ---- the city at night ---- */
{ const g=G(),n=8200,p=[],c=[],z=[];let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<n;i++){let x=(rn()-.5)*300,y=-rn()*260;if(rn()<.62){if(rn()<.5)x=Math.round(x/11)*11+(rn()-.5)*.8;else y=Math.round(y/13)*13+(rn()-.5)*.8;}if(Math.abs(x)<9&&y>-200)continue;const k=.45+.55*Math.exp(-Math.pow((x-40)/70,2)-Math.pow((y+150)/90,2));p.push(x,0,y);const w=rn();c.push(k*1.7,k*1.7*(w<.8?.66:.86),k*1.7*(w<.8?.30:.72));z.push(.9+rn()*rn()*2.6);}
  for(let i=0;i<34;i++)for(const x of [-7,7]){p.push(x,.2,10-i*7);c.push(1.3,1.1,.78);z.push(2.0);}for(let i=0;i<60;i++){p.push(0,.2,10-i*4);c.push(1.2,1.2,1.2);z.push(.9);}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(p,3));ge.setAttribute('col',new THREE.Float32BufferAttribute(c,3));ge.setAttribute('sz',new THREE.Float32BufferAttribute(z,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{H:U.H,k:{value:0},q:{value:0},uP:{value:new THREE.Matrix4()},uS:{value:1}},
   /* q gathers the lights: each one lifts off the ground, turns round the middle of the picture and settles on its place in the gold stamp (tg) */
   vertexShader:`attribute vec3 col,tg;attribute float sz;uniform float H,q,uS;uniform mat4 uP;varying vec3 c;void main(){float rn=fract(sin(dot(position.xz,vec2(12.98,78.23)))*43758.5453);float e=clamp((q*1.45-rn*.45),0.,1.);e=e*e*e*(e*(e*6.-15.)+10.);
     vec4 a=modelMatrix*vec4(position,1.),b=uP*vec4(tg,1.);vec3 w=mix(a.xyz,b.xyz,e);w.y+=sin(e*3.1416)*(7.+9.*rn);float an=sin(e*3.1416)*.55*(1.-e*.4);vec2 d=w.xy-(uP*vec4(8.,-.2,0.,1.)).xy;w.xy+=mat2(cos(an),sin(an),-sin(an),cos(an))*d-d;
     c=mix(col,vec3(.46,.29,.11),e*e);vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(mix(sz,uS*(.6+.35*rn),e)*H*projectionMatrix[1][1]*.42/-v.z,1.5,26.);}`,
   fragmentShader:'varying vec3 c;uniform float k;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=(exp(-r*r*7.)+.25*(1.-r))*k;gl_FragColor=vec4(c*a,a*.9);}'});
  const pt=new THREE.Points(ge,m);pt.frustumCulled=false;g.add(pt);O.city={g,m,ge};}

/* ---- passport and stamp ---- */
{ const g=G(),W=16,H=22,page=(d,z=1)=>tex(800*z,1100*z,(c,w,h)=>{c.scale(z,z);w/=z;h/=z;c.fillStyle='#FDF5E1';c.fillRect(0,0,w,h);c.strokeStyle='rgba(53,87,200,.13)';c.lineWidth=2;for(let i=0;i<26;i++){c.beginPath();for(let x=0;x<=w;x+=20)c.lineTo(x,i*46+Math.sin(x*.012+i*.5)*26);c.stroke();}d(c,w,h);});
  const kv=(c,k,v,x,y)=>{c.font='500 23px '+MONO;c.fillStyle='#A86F1F';c.fillText(k,x,y);c.font='500 54px '+SERIF;c.fillStyle='#101a35';c.fillText(v,x,y+52);};
  const cov=tex(800,1100,(c,w,h)=>{c.fillStyle='#1b2a55';c.fillRect(0,0,w,h);c.textAlign='center';c.fillStyle=GOLD;c.strokeStyle=GOLD;c.font='400 66px '+SERIF;c.letterSpacing='8px';c.fillText('REPUBLIC OF',w/2,200);c.fillText('DESIGN',w/2,278);c.lineWidth=6;c.beginPath();c.arc(w/2,560,150,0,7);c.stroke();WING.forEach(p=>{c.beginPath();p.forEach(([x,y])=>c.lineTo(w/2+x,560+y));c.closePath();c.fill();});c.font='400 66px '+SERIF;c.fillText('PASSPORT',w/2,900);});
  const id=page((c,w,h)=>{c.font='500 23px '+MONO;c.fillStyle='#A86F1F';c.fillText('PASSPORT · REPUBLIC OF DESIGN',56,86);c.fillStyle='#dfe2e4';c.fillRect(56,130,250,320);kv(c,'SURNAME','Punja',346,156);kv(c,'GIVEN NAME','Prashanth',346,268);kv(c,'BORN','Kolar Gold Fields',346,380);kv(c,'PROFESSION','Principal UX Designer',56,530);kv(c,'RESIDENCE','Bengaluru, since 2011',56,650);c.font='400 27px '+MONO;c.fillStyle='#3C4A68';c.fillText('P<DSNPUNJA<<PRASHANTH<<<<<<<<<<<<<',56,970);c.fillText('PPAIR<KGF<BLR<<<<<<<<<<<<<<<<<<<<2',56,1014);},2);
  /* his photo, printed into the page: the page's own waves run over it, a gold seal holds its corner, and a faint second print sits lower down, as in a real passport */
  Promise.all(['passport','passport-ghost'].map(n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=new URL('./e/'+n+'.webp',import.meta.url).href;}))).then(([ph,gh])=>{const c=id.image.getContext('2d');
   c.drawImage(ph,56,130,250,320);c.save();c.beginPath();c.rect(56,130,250,320);c.clip();
   c.lineWidth=1.1;for(let i=0;i<64;i++){c.strokeStyle=i%2?'rgba(53,87,200,.13)':'rgba(255,250,236,.15)';c.beginPath();for(let x=50;x<=312;x+=4)c.lineTo(x,112+i*5.6+Math.sin(x*.026+i*.23)*9);c.stroke();}c.restore();
   c.strokeStyle='rgba(27,42,85,.55)';c.lineWidth=1.5;c.strokeRect(56,130,250,320);
   c.save();c.translate(276,420);c.globalAlpha=.9;c.strokeStyle=c.fillStyle='#C08A35';c.lineWidth=2.6;c.beginPath();c.arc(0,0,39,0,7);c.stroke();c.lineWidth=1.2;c.beginPath();c.arc(0,0,33.5,0,7);c.stroke();c.scale(.27,.27);WING.forEach(p=>{c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fill();});c.restore();
   c.save();c.globalAlpha=.34;c.drawImage(gh,574,664,150,192);c.restore();id.needsUpdate=true;}).catch(()=>{});
  const rm=page(c=>{c.font='500 23px '+MONO;c.fillStyle='#A86F1F';c.fillText('REMARKS',56,86);kv(c,'2011–15','BE, Information Science',56,160);c.font='500 31px '+SANS;c.fillStyle='#3C4A68';c.fillText('RNSIT, Bengaluru',56,254);kv(c,'2015–17','PG, Interaction Design',56,330);c.font='500 31px '+SANS;c.fillStyle='#3C4A68';c.fillText('NICC, Bengaluru',56,424);kv(c,'SPEAKS','South Indian languages, Hindi',56,500);});
  mesh(rbox(W,H,.7,.9,.15),M.navy,g,W/2,0,-.5);mesh(rbox(W-.6,H-.6,.5,.6,.05),M.cream,g,W/2,0,-.1);paper(W-.6,H-.6,rm,g,W/2,0,.17);
  const lid=G();lid.position.z=.3;g.add(lid);mesh(rbox(W,H,.36,.9,.12),M.navy,lid,W/2,0,.1);const cvm=face(W-.3,H-.3,cov,lid,W/2,0,.3);const idm=paper(W-.6,H-.6,id,lid,W/2,0,-.1);idm.rotation.y=Math.PI;
  const ink=face(8.4,8.4,tex(512,512,(c,w)=>{c.clearRect(0,0,w,w);c.translate(w/2,w/2);c.rotate(-.24);c.strokeStyle=c.fillStyle='#B0413E';c.lineWidth=12;c.beginPath();c.arc(0,0,226,0,7);c.stroke();c.lineWidth=4;c.beginPath();c.arc(0,0,204,0,7);c.stroke();c.textAlign='center';c.font='600 62px '+MONO;c.fillText('ADMITTED',0,14,360);c.font='500 36px '+MONO;c.fillText('BENGALURU',0,-58);c.fillText('PP AIR · 2026',0,76);}),g,W/2+2.6,-5.6,.22,{transparent:true});ink.castShadow=false;
  const st=G();g.add(st);mesh(new THREE.CylinderGeometry(4.3,4.4,1.5,48).rotateX(Math.PI/2),M.dark,st,0,0,.9);mesh(lathe(curve([[3.6,0],[2.6,.8],[1.2,2.6],[1.1,4.6],[2.1,6.6],[2.1,8.2],[.01,9.4]],60)).rotateX(Math.PI/2),gloss({color:0x8a4a22}),st,0,0,1.6);
  /* where the gold is on the cover: most lights go to the ring and the aircraft, the rest to the lettering */
  {const cx=cov.image.getContext('2d'),D=cx.getImageData(0,0,800,1100).data,A=[],B=[];for(let yy=2;yy<1100;yy+=2)for(let x=2;x<800;x+=2){const i=(yy*800+x)*4;if(D[i]>190)(Math.abs(yy-560)<175?A:B).push([(x/800-.5)*(W-.3)+W/2,(.5-yy/1100)*(H-.3)]);}
    let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,P=O.city.ge.attributes.position,n=P.count,tg=[],ix=[...Array(n).keys()].sort((a,b)=>P.getX(a)/(60-P.getZ(a))-P.getX(b)/(60-P.getZ(b)));for(let i=0;i<n;i++){const S=rn()<.66||!B.length?A:B;tg.push(S[Math.floor(rn()*S.length)]);}tg.sort((a,b)=>a[0]-b[0]);
    const q=new Float32Array(n*3);ix.forEach((k,i)=>{q[k*3]=tg[i][0];q[k*3+1]=tg[i][1];q[k*3+2]=.32;});O.city.ge.setAttribute('tg',new THREE.BufferAttribute(q,3));}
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
  /* the lock: the one thing on the case that looks like it opens, and where the label points */
  const lock=G();lock.position.set(4.6,-1.5,5.9);g.add(lock);mesh(rbox(5.4,3.6,.9,.9,.25),M.gold,lock);mesh(rbox(3.5,1.05,.5,.5,.18),M.dark,lock,0,.35,.42);mesh(new THREE.CapsuleGeometry(.42,.9,8,18).rotateZ(Math.PI/2),M.gold,lock,0,.35,.72);
  /* the airline's own tag, looped round the handle: this visitor's trip, printed when they land */
  const loop=G();loop.position.set(-6.4,17.2,3.4);g.add(loop);const cvT=document.createElement('canvas');cvT.width=900;cvT.height=2100;const tt=new THREE.CanvasTexture(cvT);tt.colorSpace=THREE.SRGBColorSpace;tt.anisotropy=8;const pap=std({color:0xfffdf6,roughness:.7});
  mesh(rbox(8.4,19.6,.16,.7,.05),pap,loop,0,-9.6,3.1);mesh(rbox(8.4,3.4,.16,.5,.05),pap,loop,0,.3,1.6).rotation.x=-1.05;const tf=face(8.2,19.13,tt,loop,0,-9.6,3.21,{roughness:.75});tf.castShadow=false;
  const trip=(s,big)=>{const c=cvT.getContext('2d'),w=900,h=2100;c.fillStyle='#FFFDF6';c.fillRect(0,0,w,h);c.fillStyle='#1848B8';c.fillRect(0,0,w,190);c.fillStyle='#FFFDF6';c.textAlign='center';c.font='400 '+(big?130:104)+'px '+SERIF;c.fillText('PP Air',w/2,big?138:128);
   c.fillStyle='#16213E';c.font='400 '+(big?330:420)+'px '+SERIF;c.fillText('BLR',w/2,big?490:570,w-60);c.setLineDash([22,18]);c.strokeStyle='#CDBF9F';c.lineWidth=7;c.beginPath();c.moveTo(60,big?575:680);c.lineTo(w-60,big?575:680);c.stroke();c.setLineDash([]);
   /* on a phone the tag is small, so its words are drawn larger */
   const row=(k,v,y)=>{c.fillStyle='#8A4B12';c.font='600 '+(big?122:82)+'px '+SANS;c.fillText(k,w/2,y,w-50);c.fillStyle='#16213E';let f=big?250:168;do{c.font=(big?'600 ':'500 ')+f+'px '+SERIF;f-=4;}while(c.measureText(v).width>w-(big?50:80)&&f>70);c.fillText(v,w/2,y+(big?205:150));};
   const m=Math.floor(s/60);row('Landed in','Bengaluru',big?735:820);row('in',m?m+' min '+(s%60)+' sec':s+' sec',big?1100:1120);
   c.fillStyle='#16213E';let x=80,n=s||7;while(x<w-90){n=(n*73+41)%97;const t=6+(n%4)*7;c.fillRect(x,big?1450:1400,Math.min(t,w-80-x),big?380:430);x+=t+7+(n%3)*6;}c.font='500 66px '+MONO;c.fillText('0'+String(1000000+s*7919%8999999),w/2,1930);tt.needsUpdate=true;};trip(0);
  O.bag={g,trip,loop,lock,pt:new THREE.Vector3(4.6,.6,7)};}
return O;
}
