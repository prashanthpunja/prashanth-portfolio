/* The sound of the flight. Everything is synthesised here except the page turn; nothing plays until the visitor asks for it.
   makeAudio builds the instruments on any audio context (also an offline one, for tests); makeSound is the button and the wiring. */
const KF=(p,t)=>{if(t<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(t<p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]);}return p[p.length-1][1];};
const TALK=.045; /* how loud the people are: you only notice them if you listen for them */
const n2=m=>440*Math.pow(2,(m-69)/12);
/* how loud each layer is along the journey: [scroll position, level] */
const MIX={
 /* Outside, in the sky: engines and wind, and they answer to how fast you scroll. Inside the cabin (seats, magazine, meal, window): no engine, only people, very quietly.
    On the flight deck and after landing: next to nothing */
 eng:[[0,.10],[.7,.14],[1.4,.34],[2.4,.28],[4.5,.22],[4.95,.12],[5.4,.022],[9.4,.022],[9.8,0],[13.15,0],[13.75,.2],[15.3,.18],[15.85,0],[25.1,0],[25.7,.17],[28.3,.24],[28.65,.26],[28.9,.32],[29.35,.12],[30.1,0]],
 spin:[[0,.36],[.7,.42],[1.25,1],[2.4,.94],[4.4,.8],[5,.7],[5.5,.6],[9,.58],[24,.55],[27.5,.42],[28.6,.4],[28.85,.95],[29.3,.3],[29.6,.2]],
 wind:[[0,.05],[1.2,.16],[2,.28],[4.4,.22],[5.1,.01],[9.6,.008],[9.9,0],[13.2,0],[13.9,.2],[15.3,.16],[15.85,0],[25.1,0],[25.6,.24],[26.3,.14],[28.5,.2],[29.2,0]],
 cabin:[[5.1,0],[5.6,.05],[9.5,.05],[10.1,.035],[13.1,.035],[13.6,0],[15.7,0],[16.2,.035],[24.6,.035],[25.2,0]],
 talk:[[9.6,0],[10.1,1],[13.1,1],[13.6,0],[15.65,0],[16.15,1],[20.4,1],[21,1.15],[22.8,1.1],[24.4,.8],[25.1,0]],
 night:[[25.5,0],[26.4,1],[28.2,.8],[28.6,0]],
 birds:[[0,1],[.8,0]],
 pad:[[0,.5],[1.4,.35],[3,.5],[5,.3],[5.6,.22],[9.4,.2],[9.9,0],[13.2,0],[13.8,.4],[15.3,.35],[15.9,0],[25.1,0],[25.8,.4],[26.4,.7],[28.6,.4],[29.6,0]]};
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
 /* two jet engines. A jet is a steady rumble with tones riding on it: the buzz of the fan and the whine of the turbine, and both climb with the revs.
    Nothing in the noise may swell or drift by itself, and the noise may only follow the scroll a little: hiss that comes and goes is the sound of the sea */
 const eng=G(0),pk=(f,q,g)=>{const b=bq('peaking',f,q);b.gain.value=g;return b;},roar=bq('lowpass',300,.3),core=G(.85);
 ch(loop(brown),bq('highpass',42,.7),pk(88,1.1,7),pk(176,1.4,4),pk(330,1.1,6),roar,core,eng);
 const hiss=G(.05);ch(loop(pink,1.15),bq('highpass',500,.4),bq('lowpass',2600,.4),hiss,eng);
 const N=48,re=new Float32Array(N),im=new Float32Array(N);for(let k=1;k<N;k++)im[k]=(.35+.65*Math.abs(Math.sin(k*12.9898+4.1)*43758.5453%1))*Math.pow(k,-.75)*(k===18||k===19?1.7:1);const saw=ac.createPeriodicWave(re,im);
 const fan=G(0),fl0=bq('lowpass',700,.5),wg=G(0),nw=G(0),fans=[],whs=[],nbs=[];
 for(const [d,x] of [[1,-.45],[1.006,.45]]){const p=ac.createStereoPanner();p.pan.value=x;const o=ac.createOscillator();o.setPeriodicWave(saw);o.start();fans.push([o.frequency,d]);ch(o,p,fl0);
  const q=ac.createStereoPanner();q.pan.value=x*1.2;for(const [m,g] of [[1,1],[1.483,.42],[2.01,.16]]){const w=osc('sine',900);whs.push([w.frequency,m*d]);ch(w,G(g),q);}ch(q,wg);}
 for(const [m,g] of [[1,1],[1.483,.5]]){const b=bq('bandpass',900,22);nbs.push([b.frequency,m]);ch(loop(white),b,G(g*2.2),nw);} /* a little breath around the whine, so it is a machine and not a beep */
 ch(fl0,fan,eng);ch(wg,eng);ch(nw,eng);eng.connect(amb);
 const wind=G(0);ch(loop(pink),bq('highpass',90,.4),bq('lowpass',420,.4),G(.5),wind,amb);
 const cabin=G(0);ch(loop(pink,.8),bq('lowpass',900,.3),bq('highpass',110,.3),G(.8),cabin,amb);ch(osc('sine',118),G(.05),cabin);
 /* people in the cabin: one long loop of many voices at once, too soft and too far to follow */
 const talk=G(0);if(opt.murmur)fetch(opt.murmur).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>ac.decodeAudioData(a)).then(b=>{const x=ac.createBufferSource();x.buffer=b;x.loop=true;x.loopStart=.06;x.loopEnd=b.duration-.06;x.connect(talk);x.start(0,Math.random()*b.duration*.9);}).catch(()=>{});talk.connect(amb);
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
  /* a company goes by: one soft note each, a step higher every time. No rush of air */
  pass:i=>bell([392,494,587][i],2.2,.016),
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
    The cabin goes quieter under him */
 /* once the captain starts he always finishes, wherever the visitor has scrolled to: everyone on board hears the whole announcement. Only the sound button stops him */
 const SAY=[{a:1.5,b:4.2},{a:28.86,b:30.2}],vb=[null,null],said=[false,false];let vo2=null;
 (opt.voice||[]).forEach((u,i)=>fetch(u).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>ac.decodeAudioData(a)).then(b=>vb[i]=b).catch(()=>{}));
 const say=(i,end)=>{said[i]=true;F.pa();const x=ac.createBufferSource(),g=G(.95),at=now()+1.3;x.buffer=vb[i];x.connect(g);g.connect(out);x.start(at);const me=vo2={x,g,i};amb.gain.setTargetAtTime(.34,now()+.2,.3);x.onended=()=>{if(end)end();if(vo2===me){vo2=null;amb.gain.setTargetAtTime(1,now(),.7);}};};
 /* what happens where: played when you scroll past it */
 const CUE=[[1.72,'gear'],...[0,1,2,3,4,5,6,7].map(i=>[6.02+i*.19,'pen',i]),[5.5,'card'],[8.95,'lever',1],[9.72,'ding'],[10.0,'roof'],[14.3,'pass',0],[14.7,'pass',1],[15.05,'pass',2],[16.35,'card'],[16.75,'page'],[18.2,'page'],[21.15,'lid'],[23.42,'shade'],[28.58,'touch'],[30.42,'page'],[31.2,'stamp'],[33.45,'bag']];
 let last=null,thr=0,tink=0,row=-1,bird=0,quiet=1,rd=false; /* rd: a case study is open, so the flight goes silent */const T=(p,v,k=.25)=>p.setTargetAtTime(v,now(),k);
 return {F,out,hear(i,end){said[i]=true;let n=0;const go=()=>{if(vo2)vo2.i===i?(n=99,setTimeout(go,250)):setTimeout(go,250);else if(n===99)end();else if(vb[i])say(i,end);else if(n++<40)setTimeout(go,150);else end();};go();},play(n,i){if(F[n]&&!(rd&&(n==='slide'||n==='page')))F[n](i);},on(v,k=.6){const t=now();out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(v?.8:0,t,k/3);},
  tick(t,dt,o={}){rd=!!o.reading;const vel=last==null?0:Math.min(6,Math.abs(t-last)/Math.max(dt,.008));quiet+=((o.reading?0:1)-quiet)*Math.min(1,dt*3);const m=k=>KF(MIX[k],t);
   /* thrust: scroll harder and the engines spool up, in pitch first and loudness second; let go and they wind down slowly, as heavy things do */
   {const want=o.reading?0:Math.min(1,vel/1.5);thr+=(want-thr)*Math.min(1,dt/(want>thr?.45:1.9));}
   const s=m('spin')*(1+.75*thr),f0=30+44*s,wf=520+1750*s;
   T(eng.gain,m('eng')*(.72+.6*thr)*quiet,.35);T(roar.frequency,170+190*s+150*thr,.4);T(hiss.gain,.035+.05*s+.05*thr,.6);T(fl0.frequency,240+900*s*s+900*thr,.35);T(fan.gain,.05+.10*s*s+.12*thr,.35);T(wg.gain,.004+.016*Math.pow(s,2.4)+.012*thr,.35);T(nw.gain,.02+.10*s*s,.4);
   fans.forEach(x=>T(x[0],f0*x[1],.3));whs.forEach(x=>T(x[0],wf*x[1],.3));nbs.forEach(x=>T(x[0],wf*x[1],.3));
   T(talk.gain,m('talk')*TALK*quiet,.5);
   T(wind.gain,m('wind')*(.8+.35*thr)*quiet,.6);T(cabin.gain,m('cabin')*quiet);T(night.gain,m('night')*quiet);T(pad.gain,m('pad')*quiet,.3);T(duck.frequency,o.reading?1500:15000,.35);
   let c=0;CHORDS.forEach((x,i)=>{if(t>=x[0])c=i;});chord(c);
   if(last!=null&&!o.reading&&vel<5.5)for(const q of CUE)if((last<q[0]&&t>=q[0])||(q[1]!=='gear'&&q[1]!=='touch'&&q[1]!=='stamp'&&q[1]!=='pa'&&last>=q[0]&&t<q[0]&&vel<2.5))F[q[1]](q[2]);
   SAY.forEach((q,i)=>{if(!said[i]&&vb[i]&&!vo2&&!o.reading&&last!=null&&vel<4&&t>q.a&&t<q.b)say(i);});
   
   /* a fork on a plate now and then while the meal is served */
   if(t>20.7&&t<22.9&&!o.reading&&now()>tink){if(tink){const f=2100+Math.random()*1300;tone(f,.22,.0045,{a:.002,rev:.5,amb:1});tone(f*1.51,.12,.0022,{a:.002,amb:1});if(Math.random()<.4)tone(f*.94,.18,.003,{a:.002,at:.13,rev:.5,amb:1});}tink=now()+2.6+Math.random()*4;}
   if(t<.8&&now()>bird){if(bird){const f=2600+Math.random()*1500,n=2+Math.random()*4|0,p=.006*m('birds');for(let i=0;i<n;i++)tone(f*(1+Math.random()*.12),.09,p,{at:i*.13,to:f*(1.15+Math.random()*.25),rev:1.2,amb:1});}bird=now()+1.4+Math.random()*3;}
   last=t;}};}

export function makeSound({E,flip}){
 const b=document.querySelector('#sndb');if(!b)return {tick(){}};const lb=b.querySelector('span');let ac=null,A=null,on=false,want=false,ot=0;try{want=localStorage.getItem('ppSound')==='on';}catch(e){}
 /* "Hear the captain": shown only to someone flying without sound. One tap turns the sound on and he speaks */
 const hr=document.querySelector('#hear');let hearing=false;
 if(hr)hr.addEventListener('click',e=>{e.stopPropagation();if(hearing||hr.classList.contains('done'))return;hearing=true;want=false;hr.classList.add('on');hr.querySelector('span').textContent='Captain speaking';if(!on)set(true);if(self.gaEv)gaEv('hear_captain');A.hear(0,()=>{if(!hearing)return;hearing=false;hr.classList.add('done');});});
 const hearSync=()=>{if(!hr)return;if(hearing){if(on)return;hearing=false;}if(hr.classList.contains('done')!==on)hr.classList.toggle('done',on);if(!on&&hr.classList.contains('on')){hr.classList.remove('on');hr.querySelector('span').textContent='Hear the captain';}};
 const label=t=>{hearSync();const s=on?'Sound on':t<.6?'Fly with sound':'Sound off';if(lb.textContent!==s)lb.textContent=s;};
 function set(v,save=true){on=v;b.setAttribute('aria-pressed',String(v));b.classList.toggle('on',v);if(save)try{localStorage.setItem('ppSound',v?'on':'off');}catch(e){}
  if(v){if(!ac){const C=self.AudioContext||self.webkitAudioContext;if(!C){b.hidden=true;return;}ac=new C();const h=new Date().getHours(),part=h>=4&&h<12?'morning':h>=12&&h<17?'afternoon':'evening';A=makeAudio(ac,{flip,murmur:new URL('./snd/cabin-murmur.mp3',import.meta.url).href,voice:['captain-'+part,'captain-landing'].map(n=>new URL('./snd/'+n+'.mp3',import.meta.url).href)});}clearTimeout(ot);ac.resume();A.on(1);if(save&&self.gaEv)gaEv('sound_on');}else if(ac){A.on(0,.4);ot=setTimeout(()=>ac.suspend(),900);}}
 b.addEventListener('click',e=>{e.stopPropagation();want=false;set(!on);});
 /* someone who had it on last time: browsers still need one tap or key first */
 const wake=e=>{if(!want||on){off();return;}if(e.target.closest&&e.target.closest('#sndb'))return;off();set(true,false);},off=()=>['pointerup','keydown'].forEach(x=>removeEventListener(x,wake,true));if(want)['pointerup','keydown'].forEach(x=>addEventListener(x,wake,true));
 document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume();});
 E.snd=(n,i)=>{if(on&&A)A.play(n,i);};
 /* in the museum the plane is far away: nothing of the flight is heard there */
 E.hush=v=>{if(on&&A)A.on(v?0:1,v?.9:.6);};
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
