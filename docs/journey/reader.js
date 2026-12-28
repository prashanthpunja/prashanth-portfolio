/* The flight's case studies, opened from the minimal site. The page itself comes from page.js, so both sites always show the same thing.
   Everything lives in a shadow root: the minimal site's styles cannot leak in, and these cannot leak out. */
import {CASES} from './data.js';
import {makePage,N} from './page.js';
import {makePaper} from './paper.js';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,V=new URL(import.meta.url).search;
const C={sky:'#1C6DB7',deep:'#1848B8',cream:'#F0E6D3',amber:'#EFA744',night:'#0F1836',clay:'#B04430'},rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
/* the order he chose for the minimal site, 26 Dec 2026: the same as its case study list, so Next follows the list */
const ORDER=['prezent','coach','supply','credit','dairy','iot','farm','energy','fitness','dash'],MIN=[...CASES].sort((a,b)=>(ORDER.indexOf(a.k)+99)%99-(ORDER.indexOf(b.k)+99)%99);
export function makeReader({list=MIN,body=null,css2='',id='reader',w=null}={}){
const host=document.createElement('div');host.id=id;host.style.cssText='position:fixed;inset:0;z-index:9000;visibility:hidden';
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<link rel="stylesheet" href="${new URL('./case.css'+V,import.meta.url).href}"><style>#rd:not(.live) #rdsc{overflow-y:auto}#rd,#rdh,#rdr{transition:opacity .3s}#rdh{transition:transform .35s cubic-bezier(.2,.7,.2,1),opacity .3s}.off{opacity:0!important}#paint{position:absolute;inset:0;width:100%;height:100%;display:block}</style>${css2?`<link rel="stylesheet" href="${css2}">`:''}
<canvas id="paint" aria-hidden="true"></canvas><div id="rd" class="live off" role="dialog" aria-modal="true"><div id="rdsc" tabindex="-1"></div></div>
<div id="rdh" class="off"><button type="button" id="rdb">← Back</button><span id="rdt"></span><span class="pn"><button type="button" data-s="-1">← Prev</button><button type="button" data-s="1">Next →</button></span></div><nav id="rdr" class="off" aria-label="Chapters"></nav>`;
const $=s=>root.querySelector(s),rd=$('#rd'),rsc=$('#rdsc'),rh=$('#rdh'),rail=$('#rdr'),cv=$('#paint');rd.style.visibility=rh.style.visibility=rail.style.visibility='inherit';
const css=Promise.all([...root.querySelectorAll('link')].map(l=>new Promise(r=>{l.onload=l.onerror=r;})));
/* ---- the painted colour and its tide of dots, the same as behind the flight ---- */
const gb=cv.getContext('webgl',{antialias:false,alpha:true,premultipliedAlpha:true}),paper=gb&&makePaper(gb);let dpr=1;
function size(){dpr=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);if(gb)paper.size(cv.width,cv.height);}
let drawn=0;function tide(a,b,k,over){if(!gb){cv.style.background=C[k>.5?b:a];cv.style.opacity=over?k:1;return;}
 const n=performance.now();if(k>0&&k<1&&n-drawn<12)return;drawn=n; /* a fast screen (120 a second) does not need the paint that often */
 paper.draw(rgb(C[a]),rgb(C[b]),k,{d:Math.max(4,6.2*dpr*Math.min(1.2,Math.max(.8,innerHeight/900)))*1.5,over});}
/* ---- opening, moving between projects, closing ---- */
const page=makePage({rd,rsc,rh,rail,title:$('#rdt'),still,list,body,w:w||{back:()=>'Back to all work',next:'Next project',row:(i,n)=>`Project ${i+1} of ${n}`,full:['The full story','The full <span class="sc">story</span>','chapters']}});
let on=false,out=false,at=-1,mv=null,hooks={},raf=0,back=null;const parts=[rd,rh,rail],show=v=>parts.forEach(p=>p.classList.toggle('off',!v));
const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
function run(){raf=0;if(!on)return;const f=page.inside();if(mv){const k=Math.min(1,(performance.now()-mv.t0)/mv.ms);if(!mv.half&&k>=mv.at){mv.half=true;mv.mid&&mv.mid();}tide(mv.a,mv.b,mv.rev?1-ease(k):ease(k),mv.over);if(k>=1){const e=mv.end;mv=null;e&&e();}}else tide(f.a,f.b,f.k,false);raf=requestAnimationFrame(run);}
const kick=()=>{if(!raf&&on)raf=requestAnimationFrame(run);},go=o=>{mv={t0:performance.now(),half:false,...o,ms:still?1:o.ms};kick();};
const others=v=>{for(const n of document.body.children)if(n!==host&&n.id!=='gaBar'&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE')n.inert=v;};
const find=k=>list.findIndex(c=>c.k===k);
async function open(k,o={}){const i=find(k);if(i<0)return false;hooks=o;if(!host.isConnected)document.body.append(host);await css;if(out)gone();size();const c=list[i].col[0];
 if(on&&at===i)return true;if(on){step(i,true);return true;}
 back=document.activeElement;on=true;at=i;host.style.visibility='visible';document.documentElement.style.overflow='hidden';others(true);page.build(i);show(false);
 if(o.instant){show(true);kick();$('#rdb').focus({preventScroll:true});}
 else go({a:c,b:c,over:true,ms:780,at:.62,mid:()=>{show(true);$('#rdb').focus({preventScroll:true});}});return true;}
function step(i,quiet){if(!on||out||mv)return;i=(((i%list.length)+list.length)%list.length);const from=page.first()||list[at].col[0],to=list[i].col[0];at=i;show(false);rh.classList.remove('off');
 go({a:from,b:to,over:false,ms:620,at:.55,mid:()=>{page.build(i);show(true);}});if(!quiet&&hooks.change)hooks.change(list[i].k);}
const gone=()=>{on=out=false;mv=null;at=-1;host.style.visibility='hidden';};
function close(quiet){if(!on||out)return;out=true;const c=page.first()||list[at].col[0];root.querySelectorAll('.yt iframe').forEach(f=>f._b&&f.replaceWith(f._b));show(false);others(false);document.documentElement.style.overflow='';
 mv=null;go({a:c,b:c,over:true,rev:true,ms:560,at:0,end:()=>{gone();if(back&&back.isConnected)back.focus({preventScroll:true});}});if(!quiet&&hooks.close)hooks.close();}
const state=()=>({on,k:at<0?'':list[at].k});
rd.addEventListener('click',e=>{const y=e.target.closest('[data-yt]');if(y){const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0&playsinline=1`;f.title=y.getAttribute('aria-label').replace('Play video: ','');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f._b=y;y.replaceWith(f);f.focus();document.dispatchEvent(new Event('ppvideo'));return;}});
rd.addEventListener('click',e=>{const g=e.target.closest('[data-leg]');if(g)return page.toLeg(+g.dataset.leg);const b=e.target.closest('[data-r]');if(!b)return;b.dataset.r==='full'?page.full():b.dataset.r==='next'?step(at+1):close();});
rh.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.id==='rdb'?close():step(at+ +b.dataset.s);});
addEventListener('keydown',e=>{if(!on||out||e.altKey||e.metaKey||e.ctrlKey)return;const t=root.activeElement;if(t&&t.tagName==='INPUT')return;if(e.key==='Escape')close();else if(e.key==='ArrowRight'||e.key==='ArrowLeft')step(at+(e.key==='ArrowRight'?1:-1));else return;e.preventDefault();e.stopImmediatePropagation();},true);
addEventListener('resize',()=>{if(on){size();page.meas();}});
return {open,close,state,find};}
const main=makeReader();export const open=main.open,close=main.close,state=main.state,find=main.find;
export {N};
