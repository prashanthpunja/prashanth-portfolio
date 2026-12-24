/* The last screen is a baggage belt that never stops. Bags go round, and each one opens something.
   One clock (frame) runs everything, so it can be stopped, filmed and tested */
import {makeCard} from './postcard.js';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},mix=(a,b,k)=>a+(b-a)*k,back=v=>{v=cl(v)-1;return 1+2.1*v*v*v+1.1*v*v;};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const SERIF='"Cormorant Garamond",Georgia,serif',SANS='Inter,Arial,sans-serif';
const CV='/files/Prashanth-Punja-Resume.pdf',MAIL='prashanthpunjadesign@gmail.com';
/* what is on the belt: tag, small line on the tag, colours, corners, height, and the card it opens */
const BAGS=[
 {n:'Résumé',s:'Open me first',a:0x244a9e,b:0x2b57b6,c:'gold',h:1,mine:1,t:'My <i>résumé</i>',p:'Prezent, PharmEasy and Pepper Square, neatly folded.',go:[['Download résumé',CV],['See what’s in the bag','#bag']]},
 {n:'Email',s:'Write to me',a:0xb0413e,b:0xd5574f,c:'dark',h:.96,r:1,t:'Write to <i>me</i>',p:MAIL,go:[['Email me','mailto:'+MAIL],['Copy address','#copy']]},
 {n:'Postcard',s:'Yours to keep',a:0xe2a245,b:0xf0b75f,c:'dark',h:.84,go:[]},
 {n:'LinkedIn',s:'Let’s connect',a:0x26304d,b:0x37446a,c:'gold',h:1.08,t:'Let’s <i>connect</i>',p:'The work side of me: projects, talks and what I’m learning.',go:[['Open LinkedIn','https://www.linkedin.com/in/prashanthpunja/']]},
 {n:'Not mine',s:'Tag missing',a:0x7d879f,b:0x949db3,c:'silver',h:.9,r:1,joke:1,t:'Not <i>mine</i>',go:[]},
 {n:'Instagram',s:'Where I’ve been',a:0xefe5cf,b:0xfbf4e2,c:'dark',h:.9,t:'Where I’ve <i>been</i>',p:'@prashanth_punja, mostly out of a plane window.',go:[['Open Instagram','https://www.instagram.com/prashanth_punja/']]},
 {n:'YouTube',s:'Watch',a:0x2f8f83,b:0x45a99c,c:'dark',h:.88,r:1,t:'Watch the <i>trips</i>',p:'@PrashanthPunja',go:[['Open YouTube','https://www.youtube.com/@PrashanthPunja']]}];
/* the bag that is not his: a different line on every visit and every pick, always something you could see by opening it */
const JOKES=['Full of sticky notes. It must be another designer’s bag.','Winter jackets, for Bengaluru. An optimist’s bag.','Twelve new notebooks. Only page one is used.','Eleven black T-shirts. The owner says they are all different blacks.'];
const joke=()=>{let n=0;try{n=+localStorage.getItem('ppBag')||0;localStorage.setItem('ppBag',(n+1)%JOKES.length);}catch(e){n=jk0++;}return JOKES[n%JOKES.length];};let jk0=0;
export function makeBelt(X){const {THREE,scene,O,E,dots,still,mob,viewW,HERE,secs,bagAt,snd,openBag,busy=()=>false}=X;
 const G=()=>new THREE.Group(),std=o=>new THREE.MeshStandardMaterial({roughness:.6,...o}),add=(g,m,p,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
 const rr=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s;};
 const rb=(w,h,d,r=1,b=.3)=>{const g=new THREE.ExtrudeGeometry(rr(w-2*b,h-2*b,Math.max(.01,r-b)),{depth:Math.max(.01,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:14});g.translate(0,0,-(d-2*b)/2);return g;};
 const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;};
 const card=makeCard({HERE,secs});
 const bl=G();bl.visible=false;scene.add(bl);const plates=[],bags=[],tails=[],N=BAGS.length,GAP=20,SP=GAP*N;let run=0,vel=1,clock=0,pick=null,pk=0,on=false,hov=null,flash=0;
 {const rub=std({color:0x20283f,roughness:.9}),st=std({color:0xd5d9df,metalness:1,roughness:.25}),nv=std({color:0x18244a,roughness:.6});for(let i=0;i<40;i++){const p=add(rb(5.4,13,.6,.5,.15),rub,bl,0,-16.2,0);p.rotation.x=-Math.PI/2;plates.push(p);}add(new THREE.BoxGeometry(220,.5,13.6),nv,bl,0,-17,0);add(rb(220,1.3,1.2,.5,.3),st,bl,0,-16.3,7.2);add(rb(220,1.3,1.2,.5,.3),st,bl,0,-15.9,-7.2);add(rb(220,24,1,.4,.2),nv,bl,0,-28.9,6.8);
  const met={gold:{color:0xe9ab4e,metalness:1,roughness:.26},silver:{color:0xd5d9df,metalness:1,roughness:.2},dark:{color:0x1a2238,roughness:.6}};
  /* the ribbon every Indian family ties on its bag, to spot it on the belt: red, with a gold zari edge */
  const silk=std({map:tex(256,256,(x,w,h)=>{x.fillStyle='#D3202F';x.fillRect(0,0,w,h);x.fillStyle='#F2B33D';x.fillRect(16,0,26,h);x.fillRect(w-42,0,26,h);}),roughness:.5,side:THREE.DoubleSide});
  const strip=(at,n=26)=>{const P=[],T=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=4;i++){const u=i/4,[c,s]=at(j/n,u);P.push(c[0]+s[0]*(u-.5),c[1]+s[1]*(u-.5),c[2]+s[2]*(u-.5));T.push(u,j/n);if(j<n&&i<4){const a=j*5+i;I.push(a,a+5,a+1,a+1,a+5,a+6);}}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));q.setIndex(I);q.computeVertexNormals();return q;};
  /* knotted once round the carry handle on top, not on the trolley bar, and never as a bow: one end hangs over the front edge, the other sticks out */
  function tie(g,y){const r=G();r.position.set(2.5,y,2);g.add(r);const c=add(new THREE.CylinderGeometry(1.2,1.2,1.35,20),std({color:0xd3202f,roughness:.5}),r,0,0,0);c.rotation.z=Math.PI/2;const kn=add(rb(1.5,1.35,1,.5,.35),silk,r,.05,.15,1.3);kn.rotation.z=.35;
   const end=(pts,w0,flat,into)=>{const cv=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)));return add(strip((t,u)=>{const q=cv.getPoint(t),d=cv.getTangent(t),e=t>.75?(1-Math.abs(u-.5)*2)*.75*(t-.75)/.25:0,w=w0*(.55+.45*Math.min(1,t*3));q.addScaledVector(d,-e);return [[q.x,q.y,q.z],flat?[w,.1*w,.12*w*Math.sin(t*5)]:[-d.y*w,d.x*w,.35*w]];},30),silk,into,0,0,0);};
   end([[0,.1,1.5],[.25,.15,2.7],[.5,-1,3.95],[.75,-2.6,4.35],[1.05,-4.7,4.4]],1.75,true,r);
   const tl=G();tl.position.set(.3,.2,1.3);r.add(tl);end([[0,0,0],[1.3,1.25,.25],[2.9,1.35,.6],[4.3,.1,1]],1.6,false,tl);tails.push(tl);}
  BAGS.forEach((B,i)=>{const g=G(),m1=std({color:B.a,roughness:.42}),m2=std({color:B.b,roughness:.42}),co=std(met[B.c]),q=B.h,lo=-15.5*(1-q);add(rb(24,31*q,11,3.4,1.3),m1,g,0,lo);for(let j=-3;j<=3;j++)if(!B.r)add(rb(1.1,27*q,11.7,.5,.3),m2,g,j*3,lo);else if(Math.abs(j)<3)add(rb(22,1.1,11.7,.5,.3),m2,g,0,j*4.4*q+lo);
   for(const x of [-1,1])for(const y of [-1,1])add(new THREE.SphereGeometry(2.4,26,18),co,g,x*10.2,y>0?13.7*q+lo:-13.7,3.9).scale.set(1,1,.8);add(rb(8,1.6,1.6,.7,.3),co,g,0,16.4*q+lo+.3,2);for(const x of [-1,1])add(new THREE.CylinderGeometry(.42,.42,9,14),std(met.silver),g,x*4.6,19.5*q+lo,-3);add(rb(11,2,2,1,.4),std({color:0x141a2b}),g,0,24*q+lo,-3);
   if(B.mine){tie(g,16.4*q+lo+.3);const lk=O.bag.lock.clone();lk.position.set(5.2,-8,5.9);g.add(lk);}
   /* the tag: big enough to read while it moves */
   const t=tex(720,860,(x,w,h)=>{x.fillStyle='#FFFDF6';x.fillRect(0,0,w,h);x.fillStyle='#1848B8';x.fillRect(0,0,w,120);x.fillStyle='#FFFDF6';x.textAlign='center';x.font='500 74px '+SERIF;x.fillText('PP Air',w/2,84);x.fillStyle='#101A36';let f=230;do{x.font=`600 ${f}px ${SERIF}`;f-=4;}while(x.measureText(B.n).width>w-70);x.fillText(B.n,w/2,350);x.fillStyle='#8A4B12';x.font='600 66px '+SANS;x.fillText(B.s,w/2,480,w-60);x.fillStyle='#16213E';let u=70,n=i*37+11;while(u<w-80){n=(n*73+41)%97;const b=6+(n%4)*7;x.fillRect(u,570,Math.min(b,w-70-u),220);u+=b+8+(n%3)*6;}});
   const tg=G();tg.position.set(-1.6,13.2*q+lo,6.5);g.add(tg);add(new THREE.CylinderGeometry(.13,.13,3,8),std({color:0xb0413e}),tg,0,-.2,-.2);const pap=std({color:0xfffdf6,roughness:.7});add(rb(13.4,16,.2,.8,.06),pap,tg,0,-9.6,0);const fc=add(new THREE.PlaneGeometry(13,15.53),std({map:t,roughness:.75}),tg,0,-9.6,.12);fc.castShadow=false;
   bl.add(g);bags.push({g,B,i,tg,hop:-9,lift:0});});dots(bl);}
 /* ---- words ---- */
 const ui=document.createElement('div');ui.id='endu';ui.hidden=true;ui.setAttribute('role','region');ui.setAttribute('aria-label','From the baggage belt');document.body.append(ui);const brd=$('#brd');
 const V=new THREE.Vector3(),px=(o,x,y,z)=>{V.set(x,y,z);o.localToWorld(V).project(E.cam);return [(V.x*.5+.5)*innerWidth,(.5-V.y*.5)*innerHeight];};
 let from='';HERE.then(c=>{from=c||'';});const LINES=()=>['Tap a bag. Each one opens something',from?'All bags from '+from+' are on this belt':'All bags are on this belt','Yours is always the last one','Still waiting? That’s the most realistic part','Someone’s sticky notes just went past'];let li=-1;
 const html=B=>B.n==='Postcard'?card.ui():`<div class="tx"><h2>${B.t.replace('<i>','<span class="sc">').replace('</i>','</span>')}</h2><p>${B.joke?joke():B.p}</p><div class="go">${B.go.map((g,i)=>g[1][0]==='#'?`<button type="button" class="l" data-do="${g[1].slice(1)}">${g[0]}</button>`:`<a class="${i?'l':'b'}" href="${g[1]}"${/^http/.test(g[1])?' target="_blank" rel="noopener"':''}>${g[0]}</a>`).join('')}<button type="button" class="l" data-do="exit">${B.joke?'Put it back':'Back to the belt'}</button></div></div>`;
 function take(b){if(pick||!on)return;pick=b;pk=0;ui.className=b.B.n==='Postcard'?'card':'bag';ui.innerHTML=html(b.B);ui.hidden=false;document.body.classList.add('ending');if(b.B.n==='Postcard')card.start(ui);if(snd)snd(b.B.joke?'dish':'bag');}
 let closing=false;function exit(){if(pick&&!closing){closing=true;document.body.classList.remove('ending');if(snd)snd('back');}}
 const rc=new THREE.Raycaster(),m2=new THREE.Vector2(),hit=(x,y)=>{m2.set(x/innerWidth*2-1,1-y/innerHeight*2);rc.setFromCamera(m2,E.cam);const h=rc.intersectObjects(bags.map(b=>b.g),true)[0];if(h)for(let o=h.object;o;o=o.parent){const r=bags.find(b=>b.g===o);if(r)return r;}return null;};
 const free=e=>on&&!pick&&!busy()&&!e.target.closest('a,button,#hud,#sheet,#map,#rd');let ptr=null;
 addEventListener('pointermove',e=>{ptr=e.pointerType==='touch'||!free(e)?null:[e.clientX,e.clientY];});
 /* a click that closes an open card must not also pick up the bag behind it */
 let was=false;document.addEventListener('click',()=>{was=busy();},true);
 document.addEventListener('click',e=>{if(!was&&free(e)){const b=hit(e.clientX,e.clientY);if(b)take(b);}});
 ui.addEventListener('click',e=>{const d=e.target.closest('[data-do]');if(!d)return card.click(e,snd);const a=d.dataset.do;if(a==='exit')exit();else if(a==='copy'){navigator.clipboard&&navigator.clipboard.writeText(MAIL).catch(()=>{});d.textContent='Copied';}else if(a==='bag'){exit();openBag();}else card.act(a);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')exit();});
 /* the same postcard from the row of links, for a keyboard or for anyone who will not wait for the bag */
 $$('[data-bag]').forEach(n=>n.addEventListener('click',e=>{e.preventDefault();const b=bags.find(b=>b.B.n===n.dataset.bag);if(!b||busy())return;take(b);if(e.detail===0)setTimeout(()=>{const f=$('button',ui);f&&f.focus();},60);}));
 /* called after the journey has placed its own things */
 function frame(dt,t){clock+=dt;tails.forEach((r,k)=>{r.rotation.z=Math.sin(clock*1.7+k*1.9)*.08;});const up=sm((t-32.95)/.55),W=viewW(),a=bagAt(),S=mob()?.74:.5;on=t>33.75;bl.visible=t>32.95;if(t>28)card.load();document.body.classList.toggle('belt',on);if(!bl.visible){if(pick){pick=null;closing=false;ui.hidden=true;document.body.classList.remove('ending');}if(brd)brd.style.opacity=0;return;}
  hov=ptr&&!pick?hit(...ptr):null;document.documentElement.style.cursor=hov?'pointer':'';
  const y0=mob()?-25.5:-3.6;bl.position.set(0,y0-(1-up)*32,0);bl.rotation.x=.09;
  /* it slows down for a pointer, and waits while a bag is open */
  vel+=((pick?0:still?0:hov?.22:1)-vel)*Math.min(1,dt*5);run+=dt*8*vel;const land=sm((t-33.42)/.5);if(land<=0){run=-(a.x+GAP*0)+a.x+a.x;} /* the case is put down exactly where its place on the belt is */
  plates.forEach((p,i)=>{p.position.x=(((run+i*5.6)%(40*5.6))+40*5.6)%(40*5.6)-20*5.6;});
  if(pick){pk=closing?Math.max(0,pk-dt/.5):Math.min(1,pk+dt/.8);if(closing&&pk<=0){pick=null;closing=false;ui.hidden=true;ui.innerHTML='';}}const q=sm(pk);
  if(brd){brd.style.opacity=cl((t-33.6)/.3)*(1-q);const n=still?0:Math.floor(clock/4.2)%5;if(n!==li){li=n;flash=clock;}const s=LINES()[li],m=$('span',brd),u=cl((clock-flash)/.7);m.textContent=s.slice(0,Math.ceil(s.length*u));}
  for(const b of bags){let x=((run-b.i*GAP+SP/2)%SP+SP)%SP-SP/2;const h=cl((clock-b.hop)/.5);b.lift+=((b===hov?1:0)-b.lift)*Math.min(1,dt*9);const wob=Math.sin(run*.9+b.i*2)*.012;
   b.g.visible=!(b.B.mine&&land<1);b.g.position.set(x,-16+15.6*S+b.lift*1.5,-.6);b.g.rotation.set(.02,-.32,wob-b.lift*.05);b.g.scale.setScalar(S);b.tg.rotation.z=-.05+Math.sin(clock*1.5+b.i)*.03+b.lift*.08;
   if(b===pick){const card_=b.B.n==='Postcard',tx=card_?W*.62:mob()?0:a.x,ty=(mob()?card_?130:18:a.y+11.4)-bl.position.y,k=back(pk)*(closing?0:1)+q*(closing?1:0),z=mix(S,a.s*.8,q);b.g.position.set(mix(x,tx,q),mix(-16+15.6*S,ty,q)+Math.sin(q*Math.PI)*3,mix(-.6,14,Math.sin(q*Math.PI/2)));b.g.rotation.set(.02+.04*q,-.42*q-.32*(1-q),wob*(1-q)+(still?0:Math.sin(clock*.6)*.012*q));b.g.scale.setScalar(z);void k;}
   else if(pick)b.g.position.y-=0;}
  /* the case that arrived is set down on the belt */
  const g=O.bag.g;if(land>0){const me=bags[0].g;g.visible=land<1;g.position.lerp(V.set(me.position.x,me.position.y+bl.position.y,0),land);g.position.y+=Math.sin(land*Math.PI)*4;g.scale.setScalar(mix(a.s,S,land));}
  $$('.tx',ui).forEach(e=>{e.style.opacity=cl(q*1.8-.8);e.style.setProperty('--y',(1-q)*26+'px');});if(pick&&pick.B.n==='Postcard')card.frame(dt,pk,q,closing,snd);
  bl.position.y-=q*(mob()?(pick&&pick.B.n==='Postcard'?60:26):pick&&pick.B.n==='Postcard'?21:17);}
 return {frame,take,exit,bags,hit,px,card,get on(){return on;},get pick(){return pick;},set ptr(v){ptr=v;},set from(v){from=v;card.from=v;}};}
