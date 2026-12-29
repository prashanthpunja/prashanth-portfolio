/* Everything you can open: seats become case studies, objects open a card, and the route map jumps anywhere. */
import {CASES,TOUCH,STOPS,EXIT} from './data.js';
import {makePage,N,mod,esc,light} from './page.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstElementChild;};
const B=new URL('./',import.meta.url).href,DM=[0,1,3,7,5];
export function makeTouch(X){
const {THREE,E,A,C,clamp,R,mix,still,bg}=X;
/* ================= detail card ================= */
const sheet=$('#sheet');let sh=null,back=null;
const SP={plane:[-1,.6],dial:[6.2,7.7],auto:[8.6,9.6],seat:[11.15,13.1],tower:[14.2,15.28],mag:[16.35,17.95],dish:[21.65,22.72],pinw:[23.95,24.75],pass:[30.25,31.35],bag:[33.3,99]};
const HINT={dial:'Choose a dial to read more',auto:'Flip the switch',seat:'Choose a seat to open its case study',tower:'Choose a tower to see the role',mag:'Choose a page',dish:'Choose a dish',pinw:'Choose a photo, or walk into the museum',pass:'Open the passport details',bag:''};
const at=t=>{for(const k in SP)if(t>SP[k][0]&&t<SP[k][1])return k;return null;};
function card(d,kind,i){const n=TOUCH[kind].length;return `<button class="x" type="button" data-x aria-label="Close">×</button><p class="k">${d.k}</p><h3 tabindex="-1">${esc(d.h)}</h3>${d.img?`<img class="${d.round?'round':'pic'}" src="${B}c/${d.img}.webp" alt="">`:''}${d.p?`<p>${esc(d.p)}</p>`:''}${d.li?`<ul>${d.li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${d.cv?d.cv.map(g=>`<section class="cv"><h4>${g[0]}</h4><ul>${g[1].map(x=>`<li><b>${esc(x[0])}</b>${x[2]?`<i>${esc(x[2])}</i>`:''}<span>${esc(x[1])}</span></li>`).join('')}</ul></section>`).join(''):''}${d.ph?`<div class="ph" tabindex="0" role="group" aria-label="${d.ph.length} photos, scroll for more">${d.ph.map((x,j)=>`<figure><img src="${x[0]}" alt="" decoding="async"${j>5?' loading="lazy"':''}${x[3]?` style="object-position:50% ${x[3]}%"`:''}><figcaption><b>${x[1]}</b>${x[2]?`<span>${x[2]}</span>`:''}</figcaption></figure>`).join('')}</div>`:''}${d.aw?`<div class="aws" tabindex="0" role="group" aria-label="Awards">${d.aw.map(x=>`<figure><img src="${B}c/${x[0]}.webp" alt="" style="object-position:${x[1]}"><figcaption><b>${esc(x[2])}</b><span>${esc(x[3])}</span><p>${esc(x[4])}</p></figcaption></figure>`).join('')}</div>`:''}${d.ln?`<div class="ln">${d.ln.map(x=>`<a href="${x.u}" target="_blank" rel="noopener">${esc(x.t)} ↗</a>`).join('')}</div>`:''}${d.go?`<div class="go">${d.go.filter(x=>CASES.some(c=>c.k===x.c)).map(x=>`<button type="button" data-case="${x.c}">${esc(x.t)} <span aria-hidden="true">→</span></button>`).join('')}</div>`:''}${d.alt?`<button type="button" class="alt" data-alt>${d.alt}</button>`:''}${n>1&&!d.alt?`<div class="nv"><button type="button" data-n="-1" aria-label="Previous">←</button><span>${i+1} of ${n}</span><button type="button" data-n="1" aria-label="Next">→</button></div>`:''}`;}
/* cards you can step through keep one height, the tallest one's, so nothing jumps between 1 and 8 */
let lvK='';function level(kind,list){const key=kind+innerWidth+'x'+innerHeight+(document.fonts?document.fonts.status:'');if(key===lvK)return;lvK=key;sheet.style.minHeight='';sheet.classList.remove('lv');if(list.length<2||list.some(d=>d.ph||d.aws||d.aw))return;let h=0;list.forEach((d,j)=>{sheet.innerHTML=card(d,kind,j);h=Math.max(h,sheet.offsetHeight);});sheet.style.minHeight=h+'px';sheet.classList.add('lv');}
function open(kind,i,pt){const list=TOUCH[kind],first=!sh;i=(i+list.length)%list.length;if(first)back=document.activeElement;sh={kind,i,t:X.t()};sheet.hidden=false;level(kind,list);sheet.innerHTML=card(list[i],kind,i);sheet.scrollTop=0;document.body.classList.add('sh');
 if(E.snd){const m={dial:['tick',i],auto:['lever',1-i],dish:['dish'],pass:['page'],bag:['bag'],mag:['page']}[kind]||['card'];E.snd(...m);}
 if(kind==='auto')E.man=i;if(kind==='dial')E.kick[i]=performance.now();
 if(!still&&sheet.animate){const r=sheet.getBoundingClientRect(),dx=pt&&first?pt[0]-(r.left+r.width/2):0,dy=pt&&first?pt[1]-(r.top+r.height/2):14;sheet.animate(first?[{transform:`translate(${dx}px,${dy}px) scale(.12) rotate(-8deg)`,opacity:0},{opacity:1,offset:.35},{transform:'none',opacity:1}]:[{transform:'translateY(14px)',opacity:.3},{transform:'none',opacity:1}],{duration:first?480:240,easing:'cubic-bezier(.2,.8,.2,1)'});}
 $('h3',sheet).focus({preventScroll:true});}
function close(){if(!sh)return;const k=sh.kind;sh=null;sheet.hidden=true;document.body.classList.remove('sh');if(k==='auto')E.man=0;if(back&&back.isConnected&&back!==document.body)back.focus({preventScroll:true});}
sheet.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!sh)return;if('x' in b.dataset)close();else if(b.dataset.n)open(sh.kind,sh.i+ +b.dataset.n);else if('alt' in b.dataset)open('auto',1-sh.i);else if(b.dataset.case){const p=[e.clientX||innerWidth/2,e.clientY||innerHeight/2],i=CASES.findIndex(c=>c.k===b.dataset.case);close();openCase(i,p,b.dataset.case);}});

/* ================= the row of seats and the reader ================= */
const rd=$('#rd'),rsc=$('#rdsc'),rh=$('#rdh');let S=null,q=0,qT=0,pan=0,panT=0,from=[0,0],wait=0,live=false,lastF=null,imgs={},asp0=0;
const cov=i=>{const c=CASES[mod(i)];if(!imgs[c.k]){const m=new Image();m.onload=()=>{if(S)S.items.forEach(x=>{if(x.i===mod(i))drawScreen(x);});};m.src=`${B}c/${c.k}-cover.webp`;imgs[c.k]=m;}return imgs[c.k];};
function drawScreen(x){const c=CASES[x.i],cv=x.cv,g=cv.getContext('2d'),w=cv.width,h=cv.height,k=w/innerWidth,mob=X.mob(),ink=light(c.col[0]);g.fillStyle=C[c.col[0]];g.fillRect(0,0,w,h);
 const m=cov(x.i);if(m.complete&&m.naturalWidth){const bw=(mob?.86:.45)*w,bh=(mob?.40:.70)*h,s=Math.min(bw/m.naturalWidth,bh/m.naturalHeight),iw=m.naturalWidth*s,ih=m.naturalHeight*s;g.drawImage(m,(mob?.5:.725)*w-iw/2,(mob?.34:.52)*h-ih/2,iw,ih);}
 const fs=(mob?Math.max(30,innerWidth*.088):clamp(innerWidth*.046,36,78))*k;g.font=`300 ${fs}px "Cormorant Garamond",Georgia,serif`;g.fillStyle=ink?'#16213E':'#FBF7EC';const mw=(mob?1-40/innerWidth:.42)*w,ls=[];let l='';for(const o of c.t.split(' ')){if(l&&g.measureText(l+' '+o).width>mw){ls.push(l);l=o;}else l=l?l+' '+o:o;}ls.push(l);
 let y=mob?h*.62+fs*.8:h*.49-(ls.length-1)*fs*.5+fs*.25;const left=mob?20*k:clamp(innerWidth*.056,20,92)*k;ls.forEach(o=>{g.fillText(o,left,y);y+=fs*1.0;});x.t.needsUpdate=true;}
const rail=$('#rdr'),page=makePage({rd,rsc,rh,rail,title:$('#rdt'),still,snd:n=>E.snd&&E.snd(n),w:{back:()=>$('#rdb').textContent.replace('← ',''),next:'Next seat',row:(i,n)=>`Row ${i+1} of ${n}`}}),{build,meas,full,toLeg}=page;
/* the exit row's projects open in their own reader, the one the minimal site uses */
const aiJs=new URL('../ai/ai.js',import.meta.url).href;let warm=false;
function warmAI(){if(warm)return;warm=true;const l=document.createElement('link');l.rel='modulepreload';l.href=aiJs;document.head.append(l);EXIT.forEach(p=>{new Image().src=new URL('../ai/i/'+p.k+'-cover.webp',import.meta.url).href;});}
function openAI(j){if(E.ai)return;const k=EXIT[j].k,set=n=>{E.rowC=N+EXIT.findIndex(p=>p.k===n);};set(k);E.ai=performance.now()+4000;if(window.gaEv)gaEv('ai_open',{project:k,from:'flight'});if(E.snd)E.snd('seat');
 import(aiJs).then(m=>{E.ai=performance.now();return m.openAI(k,{home:'Back to cabin',change:set,close:()=>{E.ai=0;E.rowC=null;if(E.snd)E.snd('back');}});}).catch(()=>{E.ai=0;location.assign('/ai/'+k);});}
/* the photography museum stands on the clouds outside this window. Its picture sits between the wall and the cut-outs, so the frame and the shade cover it by themselves */
const musJs=new URL('../museum/museum.js',import.meta.url).href;let mW=false;
function warmMus(){mW=true;const c=navigator.connection;if(c&&c.saveData)return;import(musJs).then(m=>m.warm()).catch(()=>{});}
let mM=null;addEventListener('popstate',()=>{if(mM&&!/^\/museum/.test(location.pathname))mM.leave();});
function openMus(){if(E.mus||E.ai||sh||mo||qT)return;const O=X.O().window,st=$('#stage'),gl=$('#gl'),ls=[bg,$('#mem'),gl].filter(Boolean),bd=document.body,wait=f=>new Promise(r=>{const g=()=>f()?r():requestAnimationFrame(g);g();});let P=null,cv=null;
 const hole=()=>{const v=new THREE.Vector3(),q=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2,c=Math.cos(a),s=Math.sin(a),e=.62;v.set(Math.sign(c)*Math.abs(c)**e*10.6,Math.sign(s)*Math.abs(s)**e*15.8,-.3);q.push(px(O.g,v));}const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);return {q,c:[(x0+x1)/2,(y0+y1)/2],S:Math.hypot(innerWidth/(x1-x0),innerHeight/(y1-y0))*1.62};};
 const plain=()=>ls.forEach(n=>{n.style.transform='';n.style.visibility='';n.style.willChange='';}),run=n=>E.ai=performance.now()+(n?1e7:-2000);
 const T=X.t();if(T<23.96||T>24.6)X.fly(24.35);
 E.mus=1;run(1);bd.classList.add('msm');mub.blur();if(E.snd)E.snd('shade');if(window.gaEv)gaEv('museum_tap',{from:'flight'});
 const door={shut:()=>wait(()=>E.shadeA>.985&&X.t()>23.9&&X.t()<24.7),
  centre:()=>hole().c,
  mount(c){cv=c;O.vm.visible=false;Object.assign(c.style,{position:'absolute',inset:'0',width:'100%',height:'100%',visibility:'visible'});st.insertBefore(c,gl);E.mus=2;if(E.snd)E.snd('shade');},
  outline(){return hole().q;},opened:()=>E.shadeA<.02,
  zoom(f){if(!P){P=hole();P.w=innerWidth;P.h=innerHeight;run(0);ls.forEach(n=>{n.style.transformOrigin='0 0';n.style.willChange='transform';});}const s=Math.pow(P.S,f),k=P.S>1?(s-1)/(P.S-1):f,x=P.c[0]+(innerWidth/2-P.c[0])*Math.min(1,k*1.6),y=P.c[1]+(innerHeight/2-P.c[1])*Math.min(1,k*1.6),tx=x-s*P.c[0],ty=y-s*P.c[1];ls.forEach(n=>n.style.transform=`matrix(${s},0,0,${s},${tx},${ty})`);return P.q.map(p=>[p[0]*s+tx,p[1]*s+ty]);},
  gone(){if(E.hush)E.hush(1);ls.forEach(n=>n.style.visibility='hidden');},
  async back(){if(E.hush)E.hush(0);ls.forEach(n=>n.style.visibility='');if(P.w!==innerWidth||P.h!==innerHeight){plain();P=null;run(1);let i=0;await wait(()=>++i>4);}st.insertBefore(cv,gl);},
  async end(cb){if(E.hush)E.hush(0);plain();if(cv){E.mus=1;run(1);if(E.snd)E.snd('shade');await wait(()=>E.shadeA>.985);}O.vm.visible=true;cb();if(cv)cv.style.visibility='hidden';E.mus=2;await wait(()=>E.shadeA<.3);bd.classList.remove('msm');E.mus=0;E.shade=0;E.ai=0;setTimeout(()=>mub.focus({preventScroll:true}),60);},
  restore(){if(E.hush)E.hush(0);plain();O.vm.visible=true;E.mus=2;}};
 import(musJs).then(m=>m.openMuseum({door,home:'Back to your seat',sound:$('#sndb')?.getAttribute('aria-pressed')==='true',close:()=>{mM=null;if(/^\/museum/.test(location.pathname))history.replaceState({},'','/');}})).then(m=>{mM=m;try{if(location.protocol!=='file:')history.pushState({},'','/museum/');}catch(e){}}).catch(e=>{console.error(e);door.restore();E.mus=0;E.ai=0;bd.classList.remove('msm');});}
mub.addEventListener('click',openMus);
function openCase(i,pt,src){if(i>=N)return openAI(i-N);if(qT)return;if(!S)return;const w=X.viewW();from=[((pt?pt[0]:innerWidth/2)/innerWidth-.5)*w,(.5-(pt?pt[1]:innerHeight/2)/innerHeight)*w/X.asp()];if(window.gaEv)gaEv('case_open',{case_study:CASES[i].k});pan=panT=i;back=document.activeElement;$('#rdb').textContent=src?'← Back to the flight':'← Back to cabin';E.rowC=i;for(let j=-2;j<3;j++)cov(i+j);build(i);qT=2;if(E.snd)E.snd('seat');document.documentElement.classList.add('lock');}
function closeCase(){if(!qT)return;qT=0;$$('.yt iframe').forEach(f=>f.replaceWith(f._b));if(E.snd)E.snd('back');E.rowC=null;}
function step(d){if(qT!==2)return;if(E.snd)E.snd('slide');panT=pan+d;qT=1;for(let j=-2;j<3;j++)cov(panT+j);}
let frz=false;function tick(dt){if(frz);else if(still){q=qT===1?2:qT;if(qT===1){pan=panT=mod(panT);build(panT);qT=2;}}
 else{if(wait>0)wait-=dt;else if(q!==qT){const was=q;q+=Math.sign(qT-q)*Math.min(Math.abs(qT-q),dt/(qT===0?.62:.85));if(qT===2&&was<1&&q>=1){q=1;wait=.22;}}
  if(qT===1&&q===1){const d=panT-pan;pan+=Math.sign(d)*Math.min(Math.abs(d),dt/.8);if(pan===panT){pan=panT=mod(panT);build(panT);wait=.12;qT=2;}}}
 const on=q>1.001;rd.style.visibility=on?'visible':'hidden';if(q===0&&!qT&&document.documentElement.classList.contains('lock')){document.documentElement.classList.remove('lock');if(back&&back.isConnected)back.focus({preventScroll:true});}
 const lv=q>=1.999;if(lv!==live){live=lv;rd.classList.toggle('live',lv);if(lv)$('#rdb').focus({preventScroll:true});}
 document.body.classList.toggle('rd',q>.05);if(on){if(live)rd.style.transform='';else{const k=scaleAt()/s2();rd.style.transform=`scale(${k.toFixed(4)})`;}rd.style.opacity=R(1,1.12,q);rd.style.backgroundColor=live?'transparent':C[secCol()];}
 rh.style.opacity=R(1.8,2,q);rh.style.visibility=q>1.8?'visible':'hidden';rail.style.visibility=live?'visible':'hidden';if(on)lastF=page.inside();}
const s1=()=>X.viewW()*(X.mob()?.54:.36)/S.sw,s2=()=>X.viewW()/S.sw,scaleAt=()=>s1()*Math.pow(s2()/s1(),R(1,2,q));
function secCol(){let c=CASES[mod(Math.round(pan))].col[0];const H=innerHeight;const f=page.first();return f||c;}
rd.addEventListener('click',e=>{const lg=e.target.closest('[data-leg]');if(lg)return toLeg(+lg.dataset.leg);const b=e.target.closest('[data-r]');if(!b)return;b.dataset.r==='full'?full():b.dataset.r==='next'?step(1):closeCase();});
rh.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.id==='rdb'?closeCase():step(+b.dataset.s);});
function seats(){if(S&&Math.abs(asp0-X.asp())<.02)return;if(S){X.scene.remove(S.g);S.g.traverse(o=>{if(o.isMesh)o.geometry.dispose();});S.items.forEach(i=>i.t.dispose());}asp0=X.asp();S=X.O().makeSeats(asp0);S.g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.userData={};}});X.u.seat=X.dots(S.g);S.g.visible=false;X.scene.add(S.g);if(page.built()>=0&&q>0)meas();}
/* called after the journey has placed its own objects */
function show(){if(!S)return;const v=q>.001&&!live;S.g.visible=v;if(q<=.001)return;const k=1-R(0,.55,q),O=X.O();for(const n in X.u)if(n!=='seat')X.u[n].r.value*=k;if(q>.3){O.window.g.visible=O.city.g.visible=E.line.visible=E.line2.visible=false;X.clouds.forEach(c=>c.visible=false);}if(q>.56)for(const o of [O.plane,O.dials,O.auto,O.towers,O.mag,O.table,O.meal,O.pass,O.bag])o.g.visible=false;if(!v)return;
 const a=R(.05,1,q),s=scaleAt()*mix(.07,1,a);X.u.seat.r.value=R(.05,.5,q);S.g.position.set(mix(from[0],0,a),mix(from[1],0,a),0);S.g.scale.setScalar(s);S.g.rotation.set(mix(-1.3,0,a),mix(.5,0,a),mix(-.2,0,a));
 const base=Math.round(pan);for(let j=-2;j<3;j++){const id=base+j,x=S.items[((id%5)+5)%5];x.a.position.x=(id-pan)*S.gap*mix(.4,1,a);x.a.position.z=0;if(x.i!==mod(id)){x.i=mod(id);drawScreen(x);}}}
/* ================= pointing at objects ================= */
const rc=new THREE.Raycaster(),mv=new THREE.Vector2(),V=new THREE.Vector3();let ptr=null,hov=null;
const px=(o,p)=>{V.copy(p);o.localToWorld(V).project(X.cam);return [(V.x*.5+.5)*innerWidth,(.5-V.y*.5)*innerHeight];};
function hit(x,y){const O=X.O();if(!O||q>0)return null;const t=X.t(),k=at(t);if(!k)return null;mv.set(x/innerWidth*2-1,1-y/innerHeight*2);rc.setFromCamera(mv,X.cam);const on=o=>o.visible&&rc.intersectObject(o,true).find(h=>h.object.visible),near=(o,ps,m)=>{let b=-1,bd=m;ps.forEach((p,i)=>{const a=px(o,p),d=Math.hypot(a[0]-x,a[1]-y);if(d<bd){bd=d;b=i;}});return b;};
 if(k==='seat'){let b=-1,bd=1e9,c=[];O.plane.rows.forEach((r,i)=>c.push(px(r,V.set(0,0,0).clone())));const g=Math.abs(c[1][0]-c[0][0]);c.forEach((p,i)=>{const d=Math.abs(p[0]-x);if(d<bd){bd=d;b=i;}});if(bd>=g*.75||Math.abs(c[b][1]-y)>=Math.max(56,g*1.5))return null;if(b<N)return {k,i:b};let j=0,jd=1e9;O.plane.exit.forEach((s,n)=>{const d=Math.abs(px(s,V.set(0,.2,.2).clone())[1]-y);if(d<jd){jd=d;j=n;}});return {k,i:N+j};}
 if(k==='dial'||k==='tower'){const it={dial:O.dials,tower:O.towers}[k].items;for(let i=0;i<it.length;i++)if(on(it[i].a))return {k,i};return null;}
 const g={plane:O.plane,auto:O.auto,mag:O.mag,dish:O.meal,pinw:O.window,pass:O.pass,bag:O.bag}[k].g,h=on(g);if(!h)return null;
 if(k==='mag'){const l=g.worldToLocal(h.point.clone());return {k,i:t<17?-1:l.x<0?0:1};}
 if(k==='dish'){const i=near(g,Object.values(O.meal.pts),170);return i<0?null:{k,i:DM[i]};}
 if(k==='pinw'){const i=near(g,O.window.pts,75);return {k,i:i<0?-1:i};}
 return {k,i:0};}
function act(h,p){if(h.k==='plane')return X.fly(1.95);if(h.k==='seat')return openCase(h.i,p);if(h.k==='mag'&&h.i<0)return X.fly(17.65);if(h.k==='pinw'&&h.i<0){E.shade=E.shade?0:1;if(E.snd)E.snd('shade');return;}if(h.k==='auto'){if(sh)return open('auto',1-sh.i,p);return open('auto',E.man?0:1,p);}open(h.k,h.i,p);}
bg.addEventListener('click',e=>{const h=hit(e.clientX,e.clientY);if(h)act(h,[e.clientX,e.clientY]);else if(sh)close();});
addEventListener('pointermove',e=>{if(glided&&performance.now()-lastS>250){if(!rest)rest=[e.clientX,e.clientY];else if(Math.hypot(e.clientX-rest[0],e.clientY-rest[1])>6)glided=false;}ptr=e.pointerType==='touch'?null:e.target===bg?[e.clientX,e.clientY]:null;});
function hover(){const h=ptr&&!sh?hit(...ptr):ptr?hit(...ptr):null;hov=h;bg.style.cursor=h?'pointer':'';E.hov=h;E.row=h&&h.k==='seat'&&!glided?h.i:null;}
/* scrolling moves the seats under a pointer that rests; only a pointer that itself moves may choose one, or the order would jump */
let glided=false,rest=null,lastS=0;addEventListener('scroll',()=>{glided=true;rest=null;lastS=performance.now();},{passive:true});
/* labels and words that open the same things */
const tap=(n,f)=>{n.classList.add('tp');n.setAttribute('role','button');n.tabIndex=0;const g=e=>{const r=n.getBoundingClientRect();f([e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2]);};n.addEventListener('click',e=>{e.stopPropagation();g(e);});n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g(e);}});};
$$('.steps li').forEach((n,i)=>tap(n,p=>open('dial',i,p)));$$('.stop').forEach((n,i)=>tap(n,p=>open('tower',i,p)));$$('.dish').forEach((n,i)=>tap(n,p=>open('dish',DM[i],p)));$$('.pinw').forEach((n,i)=>tap(n,p=>open('pinw',i,p)));$$('.bagl').forEach(n=>tap(n,p=>open('bag',0,p)));
document.addEventListener('click',e=>{const y=e.target.closest('[data-yt]');if(y){const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0&playsinline=1`;f.title=y.getAttribute('aria-label').replace('Play video: ','');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f._b=y;y.replaceWith(f);f.focus();document.dispatchEvent(new Event('ppvideo'));return;}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-open],[data-fly],[data-cs]');if(!b)return;const p=[e.clientX||innerWidth/2,e.clientY||innerHeight/2];if(b.dataset.open){const[k,i]=b.dataset.open.split(':');open(k,+i,p);}else if(b.dataset.fly){map(false);X.fly(+b.dataset.fly);}else openCase(CASES.findIndex(c=>c.k===b.dataset.cs),p,1);});
$('#case').addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();const r=e.currentTarget.getBoundingClientRect();const i=X.caseI(),O=X.O(),c=px(O.plane.rows[Math.min(i,N)],new THREE.Vector3());openCase(i,c);});
/* ================= route map ================= */
const mp=$('#map');$('#stops').innerHTML=STOPS.map((s,i)=>`<li><button type="button" data-fly="${s[0]}"><b>${s[1]}</b><span>${s[2]}</span></button></li>`).join('');let mo=false;
function map(on){if(on===mo)return;mo=on;if(E.snd)E.snd(on?'map':'back');if(on){close();const t=X.s();let c=0;STOPS.forEach((s,i)=>{if(t>=X.inv(s[0])-(s[3]??.9))c=i;});$$('#stops li').forEach((l,i)=>{l.classList.toggle('on',i===c);l.classList.toggle('past',i<c);i===c?l.firstChild.setAttribute('aria-current','location'):l.firstChild.removeAttribute('aria-current');});mp.classList.add('on');document.documentElement.classList.add('lock');$('#mapx').focus({preventScroll:true});}else{mp.classList.remove('on');document.documentElement.classList.remove('lock');$('#mapb').focus({preventScroll:true});}}
$('#mapb').addEventListener('click',()=>map(true));$$('[data-map]').forEach(b=>b.addEventListener('click',()=>map(true)));$('#mapx').addEventListener('click',()=>map(false));
addEventListener('keydown',e=>{if(e.key==='Escape'){if(mo)map(false);else if(sh)close();else if(qT)closeCase();}else if(qT===2&&live&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))step(e.key==='ArrowRight'?1:-1);});
/* the window-seat labels carry a small, changing photo, loaded shortly before they are needed */
const PEEK=[['ev-padayani-prep','ev-tholu','ev-miniature','ev-padayani-mask'],['gb-wall','gb-walk','gb-popup','gb-mitra-medal'],['tr-fuji','tr-aurora','tr-shanghai','tr-reynisfjara'],['aw-guinness','aw-hackeasy','aw-clientstar','aw-insta360']];
let pv=false;function peeks(){pv=true;$$('.pinw').forEach((n,c)=>{const o=TOUCH.pinw[c];n.querySelector('b').insertAdjacentHTML('beforeend',`<small>(${(o.ph||o.aw).length})</small>`);n.insertAdjacentHTML('afterbegin',`<span class="pv" style="--c:${c}">${PEEK[c].map((x,i)=>`<img src="${B}c/${x}.webp" alt="" draggable="false" style="--i:${i}">`).join('')}</span><i class="pl"></i><i class="pl"></i>`);});}
const hint=$('#hint');let ht='';
function frame(dt,t){if(sh){const r=SP[sh.kind];if(t<r[0]-.15||t>r[1]+.15||Math.abs(t-sh.t)>.75)close();}hover();tick(dt);const k=at(t),h=q>0||sh||mo||!k||E.ai?'':k==='seat'&&X.caseI()>=N?'Choose a seat to open its project':HINT[k]||'';if(h!==ht){ht=h;if(h)hint.textContent=h;hint.style.opacity=h?1:0;}
 const ap=(k,v)=>{E[k+'A']+=((v?1:0)-E[k+'A'])*(1-Math.exp(-dt*9));};ap('man',E.man);ap('shade',E.mus?E.mus===1:E.shade&&t>23.8&&t<24.8);if(t<23.7||t>24.85)E.shade=0;if(!mW&&t>22.4&&t<25)warmMus();if(t>9&&t<11)for(let i=0;i<3;i++)cov(i);if(t>12&&t<13.5)warmAI();if(!pv&&t>18)peeks();}
return {openBag:()=>open('bag',0,[innerWidth*.7,innerHeight*.5]),show,frame,seats,open,close,openCase,full,closeCase,step,map,paint:()=>live||(q>1.9)?lastF:null,busy:()=>live,resize:()=>{seats();if(q>0)meas();if(S)S.items.forEach(x=>{if(x.i>=0)drawScreen(x);});},
 test:(o)=>{frz=!o.free;if(o.i!=null){E.rowC=o.i;for(let j=-2;j<3;j++)cov(o.i+j);if(page.built()!==o.i)build(o.i);from=o.from||[0,0];pan=panT=o.i;}if(o.pan!=null)pan=panT=o.pan;q=qT=o.q;tick(0);if(o.y!=null){rsc.scrollTop=o.y;tick(0);}return rsc.scrollHeight;},state:()=>({q,qT,pan,sh,mo,live})};
}
