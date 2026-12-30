/* Drawings for the coaching case study. One idea runs through them: feedback has to point at a minute */
const S=(w,h,b,c='',l='')=>`<svg class="${c}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}>${b}</svg>`,A='fill="var(--ac)" stroke="none"';
export const G2={
 hours:`<rect x="26" y="8" width="68" height="64" rx="6"/><path d="M26 24h68M42 4v8M78 4v8"/>${[0,1,2,3].map(i=>[0,1,2].map(j=>`<rect x="${33+i*14}" y="${30+j*13}" width="10" height="9" rx="2" ${i===2&&j===1?'':A}/>`).join('')).join('')}`,
 late:`<path d="M6 60h108"/><path d="M18 60V46M36 60V52M54 60V46M72 60V52M90 60V46"/><rect x="50" y="8" width="58" height="26" rx="8" ${A}/><path d="M64 34l-6 9 14-9" ${A}/><path d="M62 18h34M62 25h20" stroke="#16213E"/>`,
 apart:`<rect x="6" y="18" width="46" height="34" rx="4"/><path d="M14 28h16M14 35h12"/><rect x="34" y="27" width="11" height="17" rx="2" ${A}/><path d="M60 8v64" stroke-dasharray="4 5"/><rect x="82" y="14" width="16" height="28" rx="8" ${A}/><path d="M76 34c0 18 28 18 28 0M90 48v12M81 60h18"/>`,
 seen:`<rect x="38" y="42" width="44" height="30" rx="4"/><path d="M60 42V30M48 30h24"/><g ${A}><circle cx="16" cy="18" r="6"/><circle cx="104" cy="18" r="6"/><circle cx="16" cy="52" r="6"/><circle cx="104" cy="52" r="6"/></g><path d="M26 20l12 8M94 20l-12 8M27 52h5M93 52h-5"/>`,
 pick:`<rect x="6" y="18" width="30" height="44" rx="5"/><rect x="45" y="10" width="30" height="60" rx="5" ${A}/><rect x="84" y="18" width="30" height="44" rx="5"/><path d="M52 41l6 6 11-13" stroke="#16213E"/>`,
 mode:`<path d="M8 14h40a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H26L14 54V44H8a6 6 0 0 1-4-6V20a6 6 0 0 1 4-6z"/><rect x="66" y="26" width="48" height="34" rx="4" ${A}/><path d="M90 60v12M78 72h24"/>`,
 deck:`<rect x="30" y="8" width="72" height="42" rx="4"/><rect x="18" y="20" width="72" height="48" rx="4" fill="var(--bg)"/><path d="M28 34h26M28 43h18"/><rect x="62" y="32" width="20" height="26" rx="2" ${A}/>`,
 stage:`<rect x="50" y="6" width="20" height="36" rx="10" ${A}/><path d="M40 32c0 26 40 26 40 0M60 52v18M46 70h28"/><path d="M26 20c-8 9-8 21 0 30M94 20c8 9 8 21 0 30M14 12c-13 15-13 33 0 46M106 12c13 15 13 33 0 46" opacity=".6"/>`,
 notes:`<path d="M8 54h104"/><path d="M8 48v12M112 48v12"/><g ${A}><circle cx="34" cy="54" r="6"/><circle cx="66" cy="54" r="6"/><circle cx="92" cy="54" r="6"/></g><path d="M34 48V26M66 48V12M92 48V32"/><rect x="24" y="16" width="20" height="10" rx="3"/><rect x="56" y="4" width="20" height="10" rx="3"/><rect x="82" y="22" width="20" height="10" rx="3"/>`,
 body:`<path d="M44 72V40c0-6 8-6 8 0V20c0-6 8-6 8 0v16-22c0-6 8-6 8 0v22-14c0-6 8-6 8 0v30c0 12-6 20-6 20z"/><g ${A}><circle cx="26" cy="24" r="5"/><circle cx="96" cy="24" r="5"/></g><path d="M20 40c6-4 8-4 12 0M90 40c6-4 8-4 12 0"/>`,
 pdf:`<path d="M34 6h34l18 18v50H34z"/><path d="M68 6v18h18"/><rect x="42" y="14" width="18" height="8" rx="2" ${A}/><path d="M42 36h34M42 45h34M42 54h22"/>`,
 team:`<rect x="6" y="10" width="32" height="28" rx="5"/><rect x="44" y="10" width="32" height="28" rx="5" ${A}/><rect x="82" y="10" width="32" height="28" rx="5"/><rect x="6" y="44" width="32" height="28" rx="5" ${A}/><rect x="44" y="44" width="32" height="28" rx="5"/><rect x="82" y="44" width="32" height="28" rx="5" stroke-dasharray="4 4"/><path d="M98 52v12M92 58h12"/>`,
 lock:`<rect x="36" y="34" width="48" height="38" rx="6" ${A}/><path d="M44 34V24a16 16 0 0 1 32 0v10"/><path d="M60 48v10" stroke="#16213E"/>`,
 firm:`<path d="M10 72h100"/><rect x="28" y="10" width="34" height="62" rx="3"/><rect x="62" y="30" width="30" height="42" rx="3" ${A}/><path d="M36 22h6M48 22h6M36 34h6M48 34h6M36 46h6M48 46h6"/><path d="M71 42h12M71 53h12" stroke="#16213E"/>`,
 globe:`<circle cx="60" cy="40" r="31"/><path d="M29 40h62M60 9c-19 18-19 44 0 62M60 9c19 18 19 44 0 62"/><circle cx="78" cy="24" r="6" ${A}/><circle cx="46" cy="54" r="6" ${A}/>`,
 film:`<rect x="14" y="8" width="92" height="50" rx="6"/><path d="M52 22l20 11-20 11z" ${A}/><path d="M14 70h92"/><circle cx="46" cy="70" r="5" ${A}/>`};
export const COACH=(e,glyph)=>{
 const steps=(a,c)=>`<ol class="${c}">${a.map((x,i)=>`<li data-rv>${S(120,80,G2[x[0]],'gl')}<b>${e(x[1])}</b><span>${e(x[2])}</span></li>`).join('')}</ol>`;
 const track=`<div class="tkr"><i></i>${[0,10,20,30].map(m=>`<span style="left:${m/30*100}%">${m}:00</span>`).join('')}</div>`;
 return {
 steps:a=>steps(a,'st5'),four:a=>steps(a,'st4'),
 /* one expert, and everyone who would like an hour */
 week:(a,b)=>`<figure class="wkx" data-rv><div class="cal"><h5>${e(a)}</h5><div aria-hidden="true">${['Mon','Tue','Wed','Thu','Fri'].map(d=>`<b>${d}</b>`).join('')}${Array.from({length:25},(_,i)=>`<i class="${i===13?'':'f'}" style="--d:${((i*7)%25)*.05}s"></i>`).join('')}</div></div><div class="que"><h5>${e(b)}</h5><div aria-hidden="true">${Array.from({length:40},(_,i)=>`<i class="${i<3?'f':''}" style="--d:${(i%10)*.04}s"></i>`).join('')}</div><p><span><i class="f"></i>Gets an hour</span><span><i></i>Rehearses alone</span></p></div><figcaption>A drawing of the problem, not data.</figcaption></figure>`,
 /* the same talk twice: a comment about all of it, then notes pinned to a minute */
 vague:q=>`<figure class="tlx vg" data-rv><blockquote>${e(q)}</blockquote><div class="qs" aria-hidden="true">${[12,31,47,66,88].map((x,i)=>`<b style="left:${x}%;--d:${i*.13}s">?</b>`).join('')}</div>${track}<figcaption>A 30-minute talk, and one comment about all of it.</figcaption></figure>`,
 pins:a=>`<figure class="tlx pnx" data-rv><ol>${a.map((x,i)=>`<li style="left:${x[3]}%;--d:${.3+i*.35}s"><b>${x[0]}</b><strong>${e(x[1])}</strong><span>${e(x[2])}</span></li>`).join('')}</ol>${track}<figcaption>The same 30-minute talk, with example notes.</figcaption></figure>`,
 /* what came when */
 stair:a=>`<ol class="sta">${a.map((x,i)=>`<li data-rv style="--i:${i}"><b>${x[0]}</b><h5>${e(x[1])}</h5><ul>${x[2].map(y=>`<li>${e(y)}</li>`).join('')}</ul></li>`).join('')}</ol>`,
 /* who talks, and for how long */
 turns:a=>`<div class="trn">${a.map(r=>`<div data-rv><h5>${e(r[0])}</h5><ol>${r[1].map((x,i)=>`<li class="${x[0]}" style="--w:${x[2]};--d:${(i*.22).toFixed(2)}s"><span>${e(x[1])}</span></li>`).join('')}</ol><p>${e(r[2])}</p></div>`).join('')}</div>`,
 /* small redrawn screens: what the review changed */
 fixes:a=>{const V='<rect x="14" y="14" width="292" height="172" rx="10" fill="#fff" stroke="#16213E"/>',
  D={end0:V+'<rect x="34" y="34" width="252" height="92" rx="6" fill="#C9DCE4" stroke="none"/><rect x="110" y="142" width="100" height="28" rx="14" fill="#B3261E" stroke="none"/><text x="160" y="161">End</text>',
   end1:V+'<rect x="34" y="34" width="252" height="92" rx="6" fill="#C9DCE4" stroke="none"/><rect x="110" y="142" width="100" height="28" rx="14" fill="#01305E" stroke="none"/><text x="160" y="161">End</text>',
   tr0:V+'<rect x="34" y="34" width="70" height="44" rx="6" fill="#C9DCE4" stroke="none"/><g fill="#D5DCE8" stroke="none"><rect x="122" y="36" width="120" height="16" rx="6"/><rect x="164" y="60" width="122" height="16" rx="6" fill="#1848B8"/><rect x="122" y="84" width="132" height="16" rx="6"/><rect x="186" y="108" width="100" height="16" rx="6" fill="#1848B8"/><rect x="122" y="132" width="120" height="16" rx="6"/></g><path d="M69 88v34M60 113l9 9 9-9" stroke="#8E1B14" stroke-dasharray="4 4"/>',
   tr1:V+'<rect x="34" y="34" width="164" height="132" rx="6" fill="#C9DCE4" stroke="none"/><path d="M212 14v172" stroke="#A9B2C4"/><g fill="#D5DCE8" stroke="none"><rect x="222" y="36" width="58" height="14" rx="5"/><rect x="238" y="58" width="56" height="14" rx="5" fill="#1848B8"/><rect x="222" y="80" width="62" height="14" rx="5"/><rect x="246" y="102" width="48" height="14" rx="5" fill="#1848B8"/><rect x="222" y="124" width="58" height="14" rx="5"/></g>'};
  return `<div class="fx2">${a.map(x=>`<figure data-rv><div>${S(320,200,D[x[0]+0],'mini')}${S(40,16,'<path d="M2 8h34M29 2l7 6-7 6"/>','ar')}${S(320,200,D[x[0]+1],'mini')}</div><figcaption><b>${e(x[1])}</b><span>${e(x[2])}</span></figcaption></figure>`).join('')}<p>Redrawn, to show only what changed.</p></div>`;},
 /* what happens to a rehearsal */
 keep:(s,a)=>`<div class="kp" data-rv><div class="k0">${e(s)}</div>${a.map((x,i)=>`<div class="k1 ${i?'del':'sav'}"><span class="tg" aria-hidden="true"><i></i></span><h5>${e(x[0])}</h5><ul>${x[1].map(y=>`<li>${e(y)}</li>`).join('')}</ul></div>`).join('')}</div>`,
 proof:a=>`<dl class="im prf">${a.map(x=>`<div data-rv><dt>${e(x[0])}</dt><dd><b>${e(x[1])}</b>${x[3]?`<span class="dt50" aria-hidden="true">${Array.from({length:x[3][1]},(_,i)=>`<i class="${i<x[3][0]?'f':''}"></i>`).join('')}</span>`:''}<span>${e(x[2])}</span></dd></div>`).join('')}</dl>`
 };};
