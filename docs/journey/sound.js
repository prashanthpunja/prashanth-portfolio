/* The sound of the flight. Everything is synthesised here except the page turn; nothing plays until the visitor asks for it.
   makeAudio builds the instruments on any audio context (also an offline one, for tests); makeSound is the button and the wiring. */
const KF=(p,t)=>{if(t<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(t<p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]);}return p[p.length-1][1];};
const n2=m=>440*Math.pow(2,(m-69)/12);
/* how loud each layer is along the journey: [scroll position, level] */
const MIX={
 eng:[[0,.10],[.7,.14],[1.4,.34],[2.4,.27],[4.5,.19],[5,.26],[5.5,.09],[9.5,.12],[10,.2],[10.8,.15],[13,.15],[13.7,.24],[15.4,.2],[16.4,.08],[23,.1],[25.4,.17],[28.3,.24],[28.65,.26],[28.9,.32],[29.35,.12],[30.1,0]],
 spin:[[0,.36],[.7,.42],[1.25,1],[2.4,.94],[4.4,.8],[5,.92],[5.5,.6],[9,.58],[24,.55],[27.5,.42],[28.6,.4],[28.85,.95],[29.3,.3],[29.6,.2]],
 wind:[[0,.05],[1.2,.16],[2,.3],[4.4,.24],[5.2,.015],[10,.02],[10.45,.16],[10.8,.22],[13,.2],[14,.25],[15.4,.2],[16.2,.015],[24.8,.015],[25.4,.28],[26.3,.14],[28.5,.2],[29.2,0]],
 cabin:[[5.1,0],[5.6,.15],[9.5,.15],[9.8,.2],[10.05,.18],[10.45,.05],[15.8,.04],[16.3,.16],[24.6,.16],[25.3,0]],
 night:[[25.5,0],[26.4,1],[28.2,.8],[28.6,0]],
 hall:[[0,0]],belt:[[0,0]], /* after landing it is quiet: only the things you touch make a sound */
 birds:[[0,1],[.8,0]],
 pad:[[0,.5],[1.4,.35],[3,.55],[5,.4],[10,.5],[25.2,.45],[26.4,.75],[28.6,.4],[29.6,0]]};
const CHORDS=[[0,[50,57,64,66]],[2.8,[45,52,59,61]],[5.3,[47,54,57,62]],[7.9,[43,50,59,66]],[9.8,[50,57,62,66]],[13.6,[45,57,61,64]],[16,[40,55,59,66]],[18.6,[43,55,59,62]],[20.4,[50,57,59,66]],[23.1,[47,54,62,66]],[25.3,[43,50,57,59]],[28.5,[45,52,57,64]],[29.7,[38,50,57,62]],[32.8,[50,57,64,66]]];
export function makeAudio(ac,opt={}){
 const now=()=>ac.currentTime,out=ac.createGain(),duck=ac.createBiquadFilter(),cmp=ac.createDynamicsCompressor(),amb=ac.createGain(),fx=ac.createGain();out.gain.value=0;duck.type='lowpass';duck.frequency.value=15000;cmp.threshold.value=-16;cmp.ratio.value=5;cmp.attack.value=.004;cmp.release.value=.25;
 amb.connect(duck);duck.connect(out);{const w=ac.createBiquadFilter();w.type='lowpass';w.frequency.value=4600;w.Q.value=.3;fx.connect(w);w.connect(out);}out.connect(cmp);cmp.connect(ac.destination);
 const sr=ac.sampleRate,buf=(sec,f)=>{const b=ac.createBuffer(2,sec*sr,sr);for(let c=0;c<2;c++)f(b.getChannelData(c));return b;};
 const seam=d=>{const n=sr*.25|0,L=d.length;for(let i=0;i<n;i++){const k=i/n;d[L-n+i]=d[L-n+i]*(1-k)+d[i]*k*.999;}};
 const white=buf(3,d=>{for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}),brown=buf(6,d=>{let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.4;}seam(d);}),pink=buf(6,d=>{let a=0,b=0,c=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;a=.99765*a+w*.099;b=.963*b+w*.2965;c=.57*c+w*1.0527;d[i]=(a+b+c+w*.1848)*.16;}seam(d);});
 const ir=buf(2.6,d=>{for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2);}),rev=ac.createConvolver(),rg=ac.createGain();rev.buffer=ir;rg.gain.value=.5;rev.connect(rg);rg.connect(duck);
 const loop=(b,r=1)=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=r;s.start(0,Math.random()*2);return s;},bq=(t,f,q=.7)=>{const b=ac.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b;},G=v=>{const g=ac.createGain();g.gain.value=v;return g;},osc=(t,f)=>{const o=ac.createOscillator();o.type=t;o.frequency.value=f;o.start();return o;};
 const ch=(...n)=>{for(let i=0;i<n.length-1;i++)n[i].connect(n[i+1]);return n[n.length-1];};
 /* engines: roar, low harmonics, a thin turbine whine */
 const eng=G(0),roar=bq('lowpass',260,.4),s1=osc('sawtooth',56),s2=osc('sawtooth',84.5),wh=osc('sine',900),wh2=osc('triangle',1352),wg=G(.012);ch(loop(brown),roar,G(1.25),eng);const lo=bq('lowpass',210,.6);s1.connect(lo);s2.connect(lo);ch(lo,G(.075),eng);wh.connect(wg);ch(wh2,G(.5),wg);wg.connect(eng);eng.connect(amb);
 const wind=G(0),wf=bq('bandpass',520,.55);ch(loop(pink),bq('lowpass',1900,.3),wf,G(1.2),wind,amb);const wl=osc('sine',.13);ch(wl,G(170),wf.frequency);
 const cabin=G(0);ch(loop(pink,.8),bq('lowpass',900,.3),bq('highpass',110,.3),G(.8),cabin,amb);ch(osc('sine',118),G(.05),cabin);
 const hall=G(0),mf=bq('bandpass',480,1.1),ma=G(.55);ch(loop(pink,.7),mf,ma,hall);for(const f of [3.1,4.7,2.3]){ch(osc('sine',f),G(.14),ma.gain);}ch(loop(brown,.7),bq('lowpass',400),G(.35),hall);hall.connect(amb);ch(hall,G(.7),rev);
 const belt=G(0),bt=G(.5);ch(loop(brown,1.3),bq('lowpass',170),bt,belt,amb);ch(osc('triangle',5.2),G(.3),bt.gain);
 const night=G(0),cr=G(0);{const o=osc('sine',4300),o2=osc('sine',4660);ch(o,G(.006),cr);ch(o2,G(.004),cr);ch(osc('square',17),G(.5),cr.gain);ch(cr,night);ch(loop(brown,.6),bq('lowpass',300),G(.16),night);}night.connect(amb);ch(night,G(.4),rev);
 const pad=G(0),pf=bq('lowpass',850,.4);ch(pf,pad,amb);ch(pad,G(.9),rev);ch(osc('sine',.05),G(260),pf.frequency);
 let vo=null,cord=-1;function chord(i){if(i===cord)return;cord=i;const t=now();if(vo){const v=vo;v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0,t,1.1);v.o.forEach(o=>o.stop(t+7));}const g=G(0);g.gain.setTargetAtTime(.05,t,1.3);const o=[];CHORDS[i][1].forEach((m,j)=>{for(const d of [-4,5]){const x=ac.createOscillator();x.type=j?'triangle':'sine';x.frequency.value=n2(m);x.detune.value=d+j;const p=ac.createStereoPanner();p.pan.value=(j-1.5)*.35*(d>0?1:-1);x.connect(p);p.connect(g);x.start();o.push(x);}});g.connect(pf);vo={g,o};}
 /* ---- single sounds ---- */
 const tone=(f,dur,v,o={})=>{const t=now()+(o.at||0),x=ac.createOscillator(),g=G(0);x.type=o.type||'sine';x.frequency.setValueAtTime(f,t);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0001,t+dur);x.connect(g);g.connect(o.amb?amb:fx);if(o.rev){const r=G(o.rev);g.connect(r);r.connect(rev);}x.start(t);x.stop(t+dur+.05);};
 const puff=(dur,v,type,f,o={})=>{const t=now()+(o.at||0),s=ac.createBufferSource(),b=bq(type,f,o.q||.8),g=G(0);s.buffer=o.b||white;s.loop=true;b.frequency.setValueAtTime(f,t);if(o.to)b.frequency.exponentialRampToValueAtTime(o.to,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.005));g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(b);b.connect(g);let e=g;if(o.pan){const p=ac.createStereoPanner();p.pan.setValueAtTime(-o.pan,t);p.pan.linearRampToValueAtTime(o.pan,t+dur);g.connect(p);e=p;}e.connect(fx);if(o.rev){const r=G(o.rev);e.connect(r);r.connect(rev);}s.start(t,Math.random()*1.5);s.stop(t+dur+.05);};
 /* a soft glassy note: slow start, few partials, long tail */
 const bell=(f,dur,v,p=[1,2,3.01])=>p.forEach((m,i)=>tone(f*m,dur/(1+i*.9),v/(1+i*3.2),{rev:.9,a:.02+i*.01}));
 let flip=null;if(opt.flip)fetch(opt.flip).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>ac.decodeAudioData(a)).then(b=>flip=b).catch(()=>{});
 const F={
  /* cabin chime: the mellow two-note one, far away */
  ding:()=>{tone(587,2.2,.034,{rev:1,a:.03});tone(294,1.6,.010,{a:.04});tone(494,2.8,.034,{at:.62,rev:1,a:.03});tone(247,2,.010,{at:.62,a:.04});},
  /* the cabin's own two-note call, close by and through its small speaker: someone is about to speak */
  pa:()=>{for(const [f,at,d] of [[587.3,0,1.5],[466.2,.52,2.4]]){tone(f,d,.13,{at,a:.006,rev:.5});tone(f*2,d*.55,.024,{at,a:.004});tone(f*3.01,d*.3,.007,{at,a:.003});}puff(1.1,.007,'bandpass',1500,{at:1.5,q:.5,a:.25,b:pink});},
  gear:()=>{puff(1.1,.030,'lowpass',260,{a:.35,b:brown});tone(62,.45,.10,{to:42,at:.9,a:.02});},
  tick:i=>{puff(.05,.022,'bandpass',1300+i*60,{q:1.5,a:.008});tone(330+i*22,.35,.010,{rev:.6,a:.012});},
  /* a pen on paper: a short stroke down, a longer one up, the dial's soft note under it */
  pen:i=>{puff(.06,.034,'bandpass',2100,{to:2700,q:.9,a:.012,b:pink});puff(.12,.040,'bandpass',2500,{to:3600,q:.8,at:.075,a:.03,b:pink});tone(330+i*22,.35,.008,{at:.05,rev:.6,a:.012});},
  lever:on=>{puff(.06,.06,'lowpass',1100,{a:.006});tone(110,.16,.07,{to:78,a:.008});if(on!==0)tone(523,.9,.010,{at:.14,rev:.9,a:.03});},
  roof:()=>puff(1.6,.030,'bandpass',500,{to:1100,q:.5,a:.6,rev:.4,b:pink}),
  row:()=>puff(.05,.010,'bandpass',1000,{q:1.2,a:.01}),
  pass:i=>puff(1.4,.045+.01*i,'bandpass',300,{to:760,q:.6,a:.55,pan:.7,rev:.4,b:pink}),
  page:()=>{if(flip){const x=ac.createBufferSource(),g=G(.20);x.buffer=flip;x.connect(bq('lowpass',4200)).connect(g);g.connect(fx);x.start();}else puff(.35,.03,'bandpass',1800,{a:.14,q:.6,b:pink});},
  medal:i=>{bell([523,587,784][i],2.4,.021);puff(.5,.012,'bandpass',900,{a:.2,q:.6,b:pink});},
  lid:()=>{bell(392,3,.022);puff(.8,.018,'lowpass',900,{a:.3,b:pink});},
  dish:()=>{bell(659,1.3,.017);puff(.05,.02,'lowpass',900,{a:.01});},
  shade:()=>{puff(.6,.035,'bandpass',480,{to:760,q:.8,a:.2,b:pink});puff(.09,.05,'lowpass',340,{at:.55,a:.012});},
  touch:()=>{puff(.45,.030,'bandpass',900,{to:560,q:1.2,a:.05,b:pink});tone(52,.8,.16,{to:34,at:.03,a:.02});puff(2,.09,'lowpass',180,{at:.08,a:.12,b:brown});},
  /* a rubber stamp on paper on a wooden desk: the handle, the desk under it, the ink letting go */
  stamp:()=>{puff(.03,.05,'bandpass',1500,{q:.9,a:.002});tone(172,.09,.10,{to:120,a:.002});tone(78,.2,.13,{to:56,a:.004});puff(.16,.012,'bandpass',2300,{at:.17,q:.7,a:.05,b:pink});},
  /* a case set down softly, then its two latches */
  bag:()=>{tone(82,.24,.09,{to:58,a:.01});puff(.16,.03,'lowpass',420,{a:.012});for(const at of [.42,.58]){puff(.025,.028,'bandpass',2100,{at,q:1.4,a:.002});tone(at<.5?620:560,.05,.012,{at,a:.002});}},
  card:()=>puff(.28,.022,'bandpass',1500,{to:2100,q:.6,a:.1,b:pink}),
  seat:()=>{puff(1.2,.050,'bandpass',260,{to:760,q:.6,a:.6,b:pink,rev:.4});tone(440,1.1,.009,{at:1.0,rev:.9,a:.05});tone(659,1.3,.008,{at:1.14,rev:.9,a:.05});},
  slide:()=>puff(1.0,.040,'bandpass',380,{to:560,q:.6,a:.45,b:pink,pan:.4}),
  back:()=>puff(.9,.040,'bandpass',700,{to:260,q:.6,a:.25,b:pink,rev:.3}),
  map:()=>{puff(.4,.020,'bandpass',1300,{a:.18,q:.6,b:pink});tone(440,.9,.009,{rev:.9,a:.04});}};
 /* the captain, over the cabin speaker: once on the way up (the greeting fits the visitor's own time of day) and once on the ground.
    He speaks when someone has settled on that scene, the cabin goes quieter under him, and he stops if they move on */
 const SAY=[{a:1.5,b:2.95,lo:.7,hi:4.5},{a:28.86,b:29.7,lo:28.1,hi:31}],vb=[null,null],said=[false,false];let vo2=null;
 (opt.voice||[]).forEach((u,i)=>fetch(u).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>ac.decodeAudioData(a)).then(b=>vb[i]=b).catch(()=>{}));
 const hush=()=>{if(!vo2)return;const v=vo2;vo2=null;v.g.gain.cancelScheduledValues(now());v.g.gain.setTargetAtTime(0,now(),.12);try{v.x.stop(now()+.6);}catch(e){}amb.gain.setTargetAtTime(1,now(),.5);};
 const say=i=>{said[i]=true;F.pa();const x=ac.createBufferSource(),g=G(.95),at=now()+1.3;x.buffer=vb[i];x.connect(g);g.connect(out);x.start(at);const me=vo2={x,g,i};amb.gain.setTargetAtTime(.34,now()+.2,.3);x.onended=()=>{if(vo2===me){vo2=null;amb.gain.setTargetAtTime(1,now(),.7);}};};
 /* what happens where: played when you scroll past it */
 const CUE=[[1.72,'gear'],...[0,1,2,3,4,5,6,7].map(i=>[6.02+i*.19,'pen',i]),[5.5,'card'],[8.95,'lever',1],[9.72,'ding'],[10.0,'roof'],[14.3,'pass',0],[14.7,'pass',1],[15.05,'pass',2],[16.35,'card'],[16.75,'page'],[18.2,'page'],[21.15,'lid'],[23.42,'shade'],[25.62,'pa'],[28.58,'touch'],[30.42,'page'],[31.2,'stamp'],[33.45,'bag']];
 let last=null,row=-1,bird=0,quiet=1,rd=false; /* rd: a case study is open, so the flight goes silent */const T=(p,v,k=.25)=>p.setTargetAtTime(v,now(),k);
 return {F,out,play(n,i){if(F[n]&&!(rd&&(n==='slide'||n==='page')))F[n](i);},on(v,k=.6){const t=now();out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(v?.8:0,t,k/3);},
  tick(t,dt,o={}){rd=!!o.reading;const vel=last==null?0:Math.min(6,Math.abs(t-last)/Math.max(dt,.008));quiet+=((o.reading?0:1)-quiet)*Math.min(1,dt*3);const m=k=>KF(MIX[k],t);
   T(eng.gain,m('eng')*.75*quiet);const s=m('spin');T(s1.frequency,34+34*s,.35);T(s2.frequency,51+51.5*s,.35);T(wh.frequency,420+1180*s,.45);T(wh2.frequency,633+1772*s,.45);T(wg.gain,.001+.004*Math.pow(s,3),.4);T(roar.frequency,120+260*s,.3);
   T(wind.gain,(m('wind')+(t<5||t>10.1&&t<15.6||t>25.2&&t<29?Math.min(.16,vel*.05):0))*quiet);T(cabin.gain,m('cabin')*quiet);T(hall.gain,m('hall')*quiet);T(belt.gain,m('belt')*quiet);T(night.gain,m('night')*quiet);T(pad.gain,m('pad')*quiet,.3);T(duck.frequency,o.reading?1500:15000,.35);
   let c=0;CHORDS.forEach((x,i)=>{if(t>=x[0])c=i;});chord(c);
   if(last!=null&&!o.reading&&vel<5.5)for(const q of CUE)if((last<q[0]&&t>=q[0])||(q[1]!=='gear'&&q[1]!=='touch'&&q[1]!=='stamp'&&q[1]!=='pa'&&last>=q[0]&&t<q[0]&&vel<2.5))F[q[1]](q[2]);
   SAY.forEach((q,i)=>{if(!said[i]&&vb[i]&&!vo2&&!o.reading&&last!=null&&vel<2.2&&t>q.a&&t<q.b)say(i);});if(vo2&&(o.reading||t<SAY[vo2.i].lo||t>SAY[vo2.i].hi))hush();
   if(o.row!=null&&t>11.2&&t<13.1){if(row>=0&&o.row!==row&&!o.reading)F.row();row=o.row;}else row=-1;
   if(t<.8&&now()>bird){if(bird){const f=2600+Math.random()*1500,n=2+Math.random()*4|0,p=.006*m('birds');for(let i=0;i<n;i++)tone(f*(1+Math.random()*.12),.09,p,{at:i*.13,to:f*(1.15+Math.random()*.25),rev:1.2,amb:1});}bird=now()+1.4+Math.random()*3;}
   last=t;}};}

export function makeSound({E,flip}){
 const b=document.querySelector('#sndb');if(!b)return {tick(){}};const lb=b.querySelector('span');let ac=null,A=null,on=false,want=false,ot=0;try{want=localStorage.getItem('ppSound')==='on';}catch(e){}
 const label=t=>{const s=on?'Sound on':t<.6?'Fly with sound':'Sound off';if(lb.textContent!==s)lb.textContent=s;};
 function set(v,save=true){on=v;b.setAttribute('aria-pressed',String(v));b.classList.toggle('on',v);if(save)try{localStorage.setItem('ppSound',v?'on':'off');}catch(e){}
  if(v){if(!ac){const C=self.AudioContext||self.webkitAudioContext;if(!C){b.hidden=true;return;}ac=new C();const h=new Date().getHours(),part=h>=4&&h<12?'morning':h>=12&&h<17?'afternoon':'evening';A=makeAudio(ac,{flip,voice:['captain-'+part,'captain-landing'].map(n=>new URL('./snd/'+n+'.mp3',import.meta.url).href)});}clearTimeout(ot);ac.resume();A.on(1);if(save&&self.gaEv)gaEv('sound_on');}else if(ac){A.on(0,.4);ot=setTimeout(()=>ac.suspend(),900);}}
 b.addEventListener('click',e=>{e.stopPropagation();want=false;set(!on);});
 /* someone who had it on last time: browsers still need one tap or key first */
 const wake=e=>{if(!want||on){off();return;}if(e.target.closest&&e.target.closest('#sndb'))return;off();set(true,false);},off=()=>['pointerup','keydown'].forEach(x=>removeEventListener(x,wake,true));if(want)['pointerup','keydown'].forEach(x=>addEventListener(x,wake,true));
 document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume();});
 E.snd=(n,i)=>{if(on&&A)A.play(n,i);};
 if(self.__music!==0)makeMusic();
 return {tick(t,dt,o){label(t);if(on&&A&&ac.state==='running')A.tick(t,dt,o);}};}

/* In-flight music: only inside a case study, only when asked for. Two original instrumentals; the choice lasts until "Off" or the page closes */
const CH=[['window-seat','Window seat','Slow felt piano'],['night-flight','Night flight','Lo-fi keys and soft drums']];
export function makeMusic(){
 const m=document.querySelector('#mus');if(!m)return;const b=m.querySelector('#musb'),p=m.querySelector('#musp'),au=new Audio();au.loop=true;au.preload='none';let cur=-1,raf=0,ac=null,g=null;
 p.innerHTML='<h2>In-flight <span class="sc">music</span></h2><div role="radiogroup" aria-label="In-flight music">'+[['','Off','Read in silence'],...CH].map((c,i)=>`<button type="button" role="radio" aria-checked="${i===0}" data-i="${i-1}"><i aria-hidden="true"></i><b>${c[1]}</b><span>${c[2]}</span></button>`).join('')+'</div>';
 const fade=(v,then)=>{cancelAnimationFrame(raf);const a=g?g.gain.value:au.volume,t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/700),x=a+(v-a)*k;if(g)g.gain.value=x;else au.volume=x;k<1?raf=requestAnimationFrame(f):then&&then();};raf=requestAnimationFrame(f);};
 const paint=()=>{p.querySelectorAll('button').forEach(x=>x.setAttribute('aria-checked',String(+x.dataset.i===cur)));m.classList.toggle('on',cur>=0);b.querySelector('span').textContent=cur<0?'Music':CH[cur][1];};
 const play=()=>{if(!ac&&(self.AudioContext||self.webkitAudioContext)){try{ac=new (self.AudioContext||self.webkitAudioContext)();g=ac.createGain();g.gain.value=0;ac.createMediaElementSource(au).connect(g);g.connect(ac.destination);}catch(e){g=null;}}if(ac)ac.resume();const u=new URL('./snd/'+CH[cur][0]+'.mp3',import.meta.url).href;const go=()=>{if(au.src!==u)au.src=u;au.play().then(()=>fade(.8)).catch(()=>{cur=-1;paint();});};au.paused?go():au.src===u?fade(.8):fade(0,go);};
 const stop=()=>fade(0,()=>au.pause());
 const open=v=>{m.classList.toggle('open',v);p.hidden=!v;b.setAttribute('aria-expanded',String(v));};
 b.addEventListener('click',e=>{e.stopPropagation();open(p.hidden);});
 p.addEventListener('click',e=>{e.stopPropagation();const x=e.target.closest('button');if(!x)return;cur=+x.dataset.i;paint();cur<0?stop():play();});
 p.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();const l=[...p.querySelectorAll('button')];l[(l.indexOf(document.activeElement)+d+l.length)%l.length].focus();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){e.stopPropagation();open(false);b.focus();}},true);
 document.addEventListener('click',e=>{if(!m.contains(e.target))open(false);});
 new MutationObserver(()=>{const rd=document.body.classList.contains('rd');if(rd===m._rd)return;m._rd=rd;if(!rd){open(false);if(!au.paused)stop();}else if(cur>=0)play();}).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('ppvideo',()=>{if(cur>=0){cur=-1;paint();stop();}}); /* a video with its own sound takes over */
 document.addEventListener('visibilitychange',()=>{if(cur>=0&&m._rd)document.hidden?au.pause():au.play().catch(()=>{});});
}
