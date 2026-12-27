/* Small things for people who look closely. None of them is needed to read the page.
   1. scroll too fast and the seat-belt sign comes on  2. the captain tips his cap  3. the bag wears a tag for this visitor's own trip */
export function makeDetails({THREE,cam,O,E,still,busy,snd,flying}){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=v=>{v=clamp(v);return v*v*(3-2*v);};
const born=performance.now();
/* ---- 1. seat-belt sign ---- */
document.body.insertAdjacentHTML('beforeend',`<div id="belt" role="status" aria-live="polite"><i><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="19" cy="9" r="5"/><path d="M14 18h10l3 13h9l5 11"/><path d="M14 18v15a5 5 0 0 0 5 5h9l3 6"/><path d="M12 20l17 11" class="b"/><rect x="24" y="26" width="8" height="7" rx="1.6" class="k"/></svg></i><p><b>Please return to your seat</b><span>We’re passing through some fast scrolling</span></p></div>`);
const belt=$('#belt');let hot=0,rough=0,off=0,rest=0,hand=-1e9; /* only a visitor's own scrolling counts: never the page opening, or a jump it makes itself */
for(const e of ['wheel','touchmove','touchend','keydown'])addEventListener(e,()=>hand=performance.now(),{passive:true});
function turbulence(dt,t,tg){const v=Math.abs(tg-t),fast=performance.now()-hand<1500&&!busy()&&!flying()&&t>1.6&&t<28.4&&v>1.05;hot=clamp(hot+(fast?dt*2.6:-dt*1.6));const now=performance.now();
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
let tagged=false;function trip(t){if(tagged||t<32)return;tagged=true;const s=Math.round((performance.now()-born)/1000);O().bag.trip(s,innerWidth<760);}
return {frame(dt,t,tg){turbulence(dt,t,tg);captain(dt,t,Math.abs(tg-t)>.02);trip(t);},test:{belt:v=>belt.classList.toggle('on',v),tip:v=>O().ck.salute(v),trip:s=>O().bag.trip(s,innerWidth<760)}};}
