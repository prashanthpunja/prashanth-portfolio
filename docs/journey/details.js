/* Small things for people who look closely. None of them is needed to read the page.
   1. scroll too fast and the seat-belt sign comes on  2. the captain tips his cap  3. the bag wears a tag for this visitor's own trip  4. press G for the drawing underneath */
export function makeDetails({THREE,cam,O,E,WHO,HERE,still,busy,snd,flying}){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=v=>{v=clamp(v);return v*v*(3-2*v);};
const born=performance.now();
/* ---- 1. seat-belt sign ---- */
document.body.insertAdjacentHTML('beforeend',`<div id="belt" role="status" aria-live="polite"><i><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="19" cy="9" r="5"/><path d="M14 18h10l3 13h9l5 11"/><path d="M14 18v15a5 5 0 0 0 5 5h9l3 6"/><path d="M12 20l17 11" class="b"/><rect x="24" y="26" width="8" height="7" rx="1.6" class="k"/></svg></i><p><b>Please return to your seat</b><span>We’re passing through some fast scrolling</span></p></div>`);
const belt=$('#belt');let hot=0,rough=0,off=0,rest=0;
function turbulence(dt,t,tg){const v=Math.abs(tg-t),fast=!busy()&&!flying()&&t>1.6&&t<28.4&&v>1.05;hot=clamp(hot+(fast?dt*2.6:-dt*1.6));const now=performance.now();
 if(hot>=1&&now>rest){rest=now+45000;off=now+3600;rough=1;belt.textContent&&belt.classList.add('on');snd('pa');}
 if(off&&now>off){off=0;belt.classList.remove('on');}
 rough=Math.max(0,rough-dt/2.2);if(!still&&(rough>0||cam.userData.s)){const a=rough*rough,n=now/1000;cam.userData.s=rough>0;cam.position.x=(Math.sin(n*31)+Math.sin(n*47+1))*.34*a;cam.position.y=(Math.sin(n*37+2)+Math.sin(n*53))*.42*a;cam.rotation.z=Math.sin(n*29)*.005*a;}}
/* ---- 2. the captain ---- */
const rc=new THREE.Raycaster(),m2=new THREE.Vector2(9,9);let tip=0,tipT=0,until=0,wait=0,shown=false;
addEventListener('pointermove',e=>m2.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),{passive:true});
addEventListener('pointerdown',e=>{m2.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);if(near())until=performance.now()+1700;},{passive:true});
const near=()=>{const o=O().ck;if(!o||!o.g.visible||busy())return false;rc.setFromCamera(m2,cam);return rc.intersectObject(o.man,true).length>0;};
function captain(dt,t,moving){const o=O().ck,on=o&&o.g.visible&&((t>4.94&&t<5.5)||(t>9.36&&t<9.75));if(!on){tip=tipT=0;wait=0;if(o)o.salute(0);return;}
 if(near())until=Math.max(until,performance.now()+500);else if(!moving&&!shown){wait+=dt;if(wait>1.1){shown=true;until=performance.now()+1700;}} /* someone who stops to look gets one anyway */
 tipT=performance.now()<until?1:0;tip+=Math.sign(tipT-tip)*Math.min(Math.abs(tipT-tip),dt/(tipT?.55:.7));o.salute(sm(tip));}
/* ---- 3. the bag tag ---- */
let tagged=false;function trip(t){if(tagged||t<32)return;tagged=true;const s=Math.round((performance.now()-born)/1000);HERE.then(c=>O().bag.trip(c||'',s,innerWidth<760));}
/* ---- 4. the drawing underneath ---- */
let bp=null;const hex=c=>{const m=c.match(/[\d.]+/g);return m?'#'+m.slice(0,3).map(v=>(+v|0).toString(16).padStart(2,'0')).join('').toUpperCase():c;};
function drawing(){const W=innerWidth,H=innerHeight,M=Math.min(92,Math.max(20,W*.056)),n=W<760?4:12,g=W<760?16:24,cw=(W-2*M-g*(n-1))/n;let h='';for(let i=0;i<n;i++)h+=`<i class="c" style="left:${M+i*(cw+g)}px;width:${cw}px"><b>${i+1}</b></i>`;
 const box=[];$$('.cp h2,.cp p,.cp .nums .w,.cp .btn,#ticket h2,#case b,#name h1,#name p,.q p,.q span,#hud .mp,#intro p').forEach(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);let o=1;for(let x=e;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);o*=+c.opacity;if(c.visibility==='hidden')o=0;}if(o<.5||r.width<8||r.bottom<0||r.top>H||r.right<0||r.left>W)return;
  let l=r.left,w=r.width;try{const R=document.createRange();R.selectNodeContents(e);const q=[...R.getClientRects()].filter(x=>x.width>2);if(q.length){l=Math.min(...q.map(x=>x.left));w=Math.max(...q.map(x=>x.right))-l;}}catch(_){}
  const f=e.matches('.w')&&e.querySelector('b')?getComputedStyle(e.querySelector('b')):s;box.push({l,t:r.top,w,h:r.height,f:f.fontFamily.split(',')[0].replace(/["']/g,''),z:Math.round(parseFloat(f.fontSize)),lh:Math.round(parseFloat(f.lineHeight))||'auto',wt:f.fontWeight,c:hex(f.color)});});
 box.sort((a,b)=>a.t-b.t);const used=box.map(b=>[b.l,b.t,b.l+b.w,b.t+b.h]),told={},free=q=>q[0]>4&&q[2]<W-4&&q[1]>54&&q[3]<H-120&&!used.some(u=>q[0]<u[2]&&q[2]>u[0]&&q[1]<u[3]&&q[3]>u[1]);
 box.forEach(b=>{h+=`<i class="x" style="left:${b.l}px;top:${b.t}px;width:${b.w}px;height:${b.h}px"></i>`;const txt=`${b.f} ${b.wt} ${b.z}/${b.lh} · ${b.c}`;if(!told[txt]){const tw=txt.length*7.4+20,pos=[[b.l+b.w+14,b.t+4],[Math.max(...box.filter(o=>o.t<b.t+b.h&&o.t+o.h>b.t).map(o=>o.l+o.w))+14,b.t+4],[b.l,b.t-34],[b.l,b.t+b.h+8]].find(q=>free([q[0],q[1],q[0]+tw,q[1]+26]));if(pos){told[txt]=1;used.push([pos[0],pos[1],pos[0]+tw,pos[1]+26]);h+=`<span class="t" style="left:${pos[0]}px;top:${pos[1]}px"><b>${b.f} ${b.wt}</b> ${b.z}/${b.lh} · ${b.c}</span>`;}}
  const nx=box.find(o=>o.t>=b.t+b.h-1&&Math.abs(o.l-b.l)<40);if(nx){const gap=Math.round(nx.t-b.t-b.h);if(gap>5&&gap<140)h+=`<i class="g" style="left:${b.l+10}px;top:${b.t+b.h}px;height:${gap}px"><b>${gap}</b></i>`;}});
 h+=`<i class="m" style="left:0;width:${M}px"><b>${Math.round(M)}</b></i><i class="m" style="right:0;width:${M}px"><b>${Math.round(M)}</b></i><div class="lg"><b>Drawing mode</b><span>${n} columns, ${g} gutter, ${Math.round(M)} margin</span><span class="sw">${[['Sky','#1C6DB7'],['Deep','#1848B8'],['Cream','#F0E6D3'],['Amber','#EFA744'],['Clay','#B04430'],['Night','#0F1836']].map(c=>`<em style="--c:${c[1]}">${c[0]}</em>`).join('')}</span><span>Cormorant Garamond, Pinyon Script and Inter. Press G to put it away.</span></div>`;return h;}
function blue(v){if(v===!!bp)return;if(!v){bp.remove();bp=null;return;}bp=document.createElement('div');bp.id='bp2';bp.setAttribute('aria-hidden','true');bp.innerHTML=drawing();document.body.append(bp);requestAnimationFrame(()=>bp&&bp.classList.add('on'));snd('card');}
let sig='';function follow(t){if(!bp)return;const k=t.toFixed(2)+innerWidth;if(k===sig)return;sig=k;bp.innerHTML=drawing();}
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;if((e.key==='g'||e.key==='G')&&!busy())blue(!bp);else if(e.key==='Escape'&&bp)blue(false);});
try{console.log('%cPP Air','font:300 34px "Cormorant Garamond",Georgia,serif;color:#1848B8','\nLooking under the bonnet? Press G on the page to see the drawing it was built on.');}catch(_){}
return {frame(dt,t,tg){turbulence(dt,t,tg);captain(dt,t,Math.abs(tg-t)>.02);trip(t);follow(t);},test:{belt:v=>belt.classList.toggle('on',v),tip:v=>O().ck.salute(v),trip:(c,s)=>O().bag.trip(c,s,innerWidth<760),blue}};}
