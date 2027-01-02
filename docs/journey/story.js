/* The redesign story, section by section, from his brief of 29 Dec 2026. Edit the words here.
   [brackets] show as "To confirm". pair: before and after, same size and same crop. A missing screen is always a labelled placeholder */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const e=s=>esc(s).replace(/\[(.+?)\]/g,'<mark class="tc">To confirm: $1</mark>').replace('{V2}','<span class="v2">V2</span>'),sc=s=>e(s).replace(/\*(.+?)\*/,'<span class="sc">$1</span>');
const I={warn:'<path d="M12 3.500 22 20.500H2z"/><path d="M12 10v5M12 17.600v.1"/>',cross:'<circle cx="12" cy="12" r="9.500"/><path d="m8.500 8.500 7 7M15.500 8.500l-7 7"/>'},ic=k=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const v2='<span class="v2">V2</span>';
/* the video's buttons: play or pause with its word, sound as a speaker only */
const fi=d=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,spk='<path d="M4 9.5v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>';
export const BTN={play:fi('<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/>')+'<span>Play</span>',pause:fi('<path d="M8.500 6v12M15.500 6v12" stroke-width="3.500"/>')+'<span>Pause</span>',muted:fi(spk+'<path d="m16 9.500 5 5M21 9.500l-5 5"/>'),sound:fi(spk+'<path d="M15.500 9.200a4 4 0 0 1 0 5.600M18.300 6.500a7.800 7.800 0 0 1 0 11"/>')};
import {DIAG,glyph} from './diag.js';
import {COACH} from './coachdiag.js';
const wi=d=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const WHO={deal:wi('<path d="M4 27h24M7 22v-5M14 22v-9M21 22V9M6 11l7-6 6 3 8-6M22 2h5v5"/>'),brand:wi('<path d="M16 4 4 10l12 6 12-6zM4 16l12 6 12-6M4 22l12 6 12-6"/>'),pen:wi('<path d="M6 26l1.5-6L21 6.500a3 3 0 0 1 4.500 4.500L12 24.500zM18.500 9l4.500 4.500M17 27h10"/>'),med:wi('<path d="M8 4H5v8a6 6 0 0 0 12 0V4h-3M11 18v3a7 7 0 0 0 14 0v-4"/><circle cx="25" cy="14" r="3"/>')};
export const BLOCKS=(B,ch=CH)=>{const leg=n=>ch.findIndex(c=>c.n===n);
 const frame=(s,side,ok)=>`<figure class="pf${/^o-/.test(s.img||'')?' bad':''}"><figcaption class="pl2">${side}${ok?'<span class="okc">✓ Chosen</span>':''}</figcaption><div class="dv on"><i></i><div><div class="vw${s.fit?' ct':''}">${s.img?`<img decoding="async" src="${B}f/${s.img}.webp" alt="${esc(s.alt)}" loading="lazy" draggable="false">`:`<p class="ph2">Placeholder: ${e(s.ph)}</p>`}${s.m.map((m,i)=>m.length>1?`<b class="mk" style="left:${m[1]}%;top:${m[2]}%" aria-hidden="true">${i+1}</b>`:'').join('')}</div></div></div>${s.m.length?`<ol class="ml">${s.m.map(m=>`<li>${e(m[0])}</li>`).join('')}</ol>`:''}</figure>`;
 const card=(k,label,icon,rows,tag)=>`<article class="cd ${k}" data-rv><h4>${ic(icon)}<span>${label}</span>${tag?v2:''}</h4><dl>${rows.map(r=>`<div><dt>${e(r[0])}</dt><dd>${e(r[1])}</dd></div>`).join('')}</dl></article>`;
 return {...DIAG(e),...COACH(e),strip:(a,k,l)=>DIAG(e).strip(n=>`${B}f/${n}.webp`,a,k,l),
 pair:(b,a,cap,l=['Before','After'],ok)=>`<div class="pr" data-rv><div class="pg">${frame(b,l[0])}${frame(a,l[1],ok)}</div>${cap?`<p class="pc">${e(cap)}</p>`:''}</div>`,
 shots:a=>`<div class="shs n${a.length}">${a.map(x=>`<figure class="pf" data-rv><div class="dv on"><i></i><div><div class="vw${x.crop?' zr':''}" style="${x.crop?`--oy:${x.crop}%;`:''}${x.ar?`aspect-ratio:${x.ar}`:''}">${x.img?`<img decoding="async" src="${B}f/${x.img}.webp" alt="${esc(x.alt)}" loading="lazy" draggable="false">`:`<p class="ph2">Placeholder: ${e(x.ph)}</p>`}</div></div></div><figcaption class="shc"><b>${e(x.cap)}</b>${x.t?`<span>${e(x.t)}</span>`:''}</figcaption></figure>`).join('')}</div>`,
 map:a=>`<ol class="mp">${a.map(x=>`<li data-rv><button type="button" data-leg="${leg(x[1])}"><b>${x[0]}</b>${x[2]==='rj'?`<span class="mr">${ic('cross')}Rejected</span>`:x[2]==='v2'?v2:''}</button></li>`).join('')}</ol>`,
 tomap:(n,o)=>`<div class="tm" data-rv><div><h5>Before</h5><p>${e(o)}</p></div><div><h5>After</h5><ul>${n.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`,
 imp:a=>`<dl class="im">${a.map(x=>`<div data-rv><dt>${e(x[0])}</dt><dd><b>${e(x[1])}</b>${x[3]?DIAG(e).dots(...x[3]):''}<span>${e(x[2])}</span></dd></div>`).join('')}</dl>`,
 sw:a=>`<ul class="sws" data-rv aria-label="Colour tokens in the design system">${a.map(x=>`<li><i style="background:${x[0]}"></i>${x[1]}</li>`).join('')}</ul>`,
 nums:a=>`<div class="nm2">${a.map(x=>`<div data-rv><span>${e(x[0])}</span><b>${e(x[1])}</b><span>${e(x[2])}</span></div>`).join('')}</div>`,
 cells4:a=>`<dl class="cl n4">${a.map(x=>`<div data-rv><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 rowfacts:a=>`<dl class="fq">${a.map(x=>`<div data-rv><dt>${e(x[0])}</dt><dd class="${x[1]}">${x[2].map(y=>x[1]==='who'?`<p>${WHO[y[0]]}<span>${e(y[1])}</span></p>`:`<p><b>${e(y[0])}</b><span>${e(y[1])}</span></p>`).join('')}</dd></div>`).join('')}</dl>`,
 p:t=>`<p class="tx2 md" data-rv>${e(t)}</p>`,sub:t=>`<h4 data-rv>${e(t)}</h4>`,
 one:(s,l,k='')=>`<div class="pr one ${k}" data-rv>${frame(s,l)}</div>`,
 snap:a=>`<dl class="sn">${a.map(x=>`<div data-rv>${x[2]?glyph(x[2]):''}<dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 cols:a=>`<dl class="cl n3">${a.map(x=>`<div data-rv><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 five:a=>`<dl class="cl n5">${a.map(x=>`<div data-rv>${x[2]?glyph(x[2]):''}<dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 table:(h,r)=>`<table class="tb" role="table" data-rv><thead role="rowgroup"><tr role="row">${h.map(x=>`<th scope="col" role="columnheader">${e(x)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${r.map(x=>`<tr role="row">${x.map((y,i)=>`<td role="cell" data-l="${esc(h[i])}">${e(y)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
 cards:a=>`<div class="cds n${a.length}">${a.map(x=>x[0]==='conflict'?card('cf','Conflict','warn',x[1],x[2]):card('rj','Rejected','cross',x[1],x[2])).join('')}</div>`,
 facts:a=>`<dl class="hf">${a.map(x=>`<div><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 film:(n,l)=>`<figure class="fm9" data-rv><div class="fw9"><video src="${B}f/${n}.mp4" poster="${B}f/${n}.webp" muted loop playsinline preload="metadata" aria-label="${e(l)}" data-film></video></div><div class="fb9"><button type="button" data-fp aria-label="Play the video">${BTN.play}</button><button type="button" data-fs aria-label="Turn sound on" title="Turn sound on">${BTN.muted}</button></div></figure>`,
 said:a=>`<div class="sd9">${a.map(x=>`<figure data-rv><blockquote>${e(x[0])}</blockquote><figcaption><b>${e(x[1])}</b><span>${e(x[2])}</span></figcaption></figure>`).join('')}</div>`,
 /* feedback from a person: a speech bubble, with who said it under the tail */
 quote:(q,w)=>{const [n,...r]=w.split(', ');return `<figure class="fbk" data-rv><blockquote><p>“${e(q)}”</p></blockquote><figcaption><i aria-hidden="true">${n.split(' ').map(x=>x[0]).join('')}</i><span><b>${e(n)}</b><span>${e(r.join(', '))}</span></span></figcaption></figure>`;},
 /* his own FigJam map, shown as it is; it scrolls sideways on a phone */
 real:(n,w,h,mw,alt,cap)=>`<figure class="iar" data-rv><div tabindex="0" role="group" aria-label="${esc(cap)}"><img src="${B}f/${n}.webp" width="${w}" height="${h}" style="--mw:${mw}px" alt="${esc(alt)}" loading="lazy" decoding="async"></div><figcaption>${e(cap)}</figcaption></figure>`,
 /* the design system, drawn from Prezent's own colours and buttons */
 dsys:()=>{const I2=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,dl=I2('<path d="M12 4v11M7 10l5 5 5-5M4 19h16"/>'),fb=I2('<path d="M4 4h16v12H8l-4 4z"/>'),pl=I2('<path d="M12 5v14M5 12h14"/>'),st='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 3l1.6 5.4L17 10l-5.4 1.6L10 17l-1.6-5.4L3 10l5.4-1.6zM18 15l.7 2.3L21 18l-2.3.7L18 21l-.7-2.3L15 18l2.3-.7z"/></svg>',
  b=(k,t,i)=>`<span class="dsb ${k}">${i}${t}</span>`,C=[['#043561','Navy'],['#01213C','Deep navy'],['#ECF6FD','Tint'],['#F3F7FC','Mist'],['#D5D7DA','Border'],['#CDD7DF','Disabled']],
  R=[['Primary','p','Download',dl,'dis','Disabled'],['Secondary','s','Feedback',fb,'dis','Disabled'],['Tertiary','t','Create new',pl,'dis','Disabled'],['Icon','i','',st,'act','Active']],G=(k,n)=>`<figure class="dsg ${k}"><div><i></i><b></b><u></u></div><figcaption>${n}</figcaption></figure>`;
  return `<div class="dsy"><div class="dsp" data-rv><h5>Foundations</h5><ul class="dsc">${C.map(c=>`<li><i style="background:${c[0]}"></i><b>${c[1]}</b><span>${c[0]}</span></li>`).join('')}</ul><div class="dst"><b>Heading</b><span>Body text for the main content</span><small>Caption for small details</small></div></div>
  <div class="dsp" data-rv><h5>Components</h5><div class="dsr">${b('p','Download',dl)}${b('s','Feedback',fb)}${b('t','Create new',pl)}${b('i','',st)}</div><img src="${B}f/ds-prompt.webp" alt="The prompt box, with a tab for each format" loading="lazy" decoding="async"><img src="${B}f/ds-chips.webp" alt="Chips for ways to start, such as Build deck from scratch and Convert template" loading="lazy" decoding="async"></div>
  <div class="dsp" data-rv><h5>Variants and states</h5><table><thead><tr><td></td><th scope="col">Default</th><th scope="col">Hover</th><th scope="col">Disabled or active</th></tr></thead><tbody>${R.map(r=>`<tr><th scope="row">${r[0]}</th><td>${b(r[1],r[2],r[3])}</td><td>${b(r[1]+' hov',r[2],r[3])}</td><td>${b(r[1]+' '+r[4],r[2],r[3])}</td></tr>`).join('')}</tbody></table></div>
  <div class="dsp" data-rv><h5>Responsive layout</h5><div class="dsl">${G('w','Wide')}${G('m','Medium')}${G('n','Narrow')}</div><p>Grid, breakpoints and layout rules, so the same parts fit every width.</p></div></div>`;},
 learn:t=>`<p class="lrn" data-rv><b>What I learned</b><span>${e(t)}</span></p>`,
 tag:t=>`<p class="tx2 vt" data-rv>${v2}<span>${e(t)}</span></p>`
 };};
const MAIN=[{img:'o-home',alt:'The old AI Builder screen, with a side menu, a top bar, the prompt, its settings, an empty slide and a second panel all open together',m:[['Thirteen icons, no names',6,45],['Settings packed under the prompt',50,33],['An empty slide, before anything is made',34,74],['A second panel, open beside it',84.5,10]]},
 {img:'n-home',alt:'The new AI Builder screen: one prompt box in the middle and six icons at the side',m:[['Six icons',6,19],['One prompt box in the middle',23,45],['Ways to start, under the prompt',29,64]]},
 'We cleared the main screen, because every option was showing at once.',['Before: the main screen','After: the main screen']];
export const CH=[
{n:'The product',c:'clay',h:'What AI Builder *is*',p:'Prezent helps life sciences teams make presentations that follow their company’s brand. AI Builder is its generative AI (GenAI) tool, where a deck starts. People bring an idea or their files, and get slides they can edit.',b:[
 ['inout',['A prompt','PDF or Word','Excel or Sheets','A link'],['AI Builder','adds the brand, the audience and the sources'],['PowerPoint','Google Slides','PDF']],
 ['rowfacts',[
  ['Why it started','then',[['By hand, overnight','Prezent began as a service. A team in India built each deck for clients in the US.'],['With AI, in minutes','Then clients began to expect a tool that could do it. AI Builder came from that.']]],
  ['Who we designed for','who',[['deal','Sales leads'],['brand','Brand managers'],['pen','Medical writers'],['med','Medical experts who explain new research to doctors']]],
  ['Who uses Prezent','num',[['150+','life sciences companies, over five years'],['45 of 50','top biopharma companies are among them']]]]],
 ['strip',[['lg-azurity','Azurity Pharmaceuticals',190],['lg-alcon','Alcon',160],['lg-cidara','Cidara Therapeutics',160],['lg-oncohost','OncoHost',190],['lg-reckitt','Reckitt',120],['lg-4dmt','4DMT',160],['lg-menarini','Menarini Group',180],['lg-arcellx','Arcellx',180],['lg-guardant','Guardant Health',190]],'logos','Companies that use Prezent']]},
{n:'The problem',c:'night',h:'The *problem*',p:'The product worked, but it was hard to use and harder to extend.',b:[
 ['five',[['Overwhelming','Too many options shown at once.','many'],['Overcrowded','Everything in one place, little room to work.','pack'],['Low adoption','The right menu was rarely used.','few'],['Dislikes','A high volume of negative feedback.','down'],['Not scalable','Licensed users and stakeholders wanted many more content formats.','more']]],
 ['one',{img:'o-prob',alt:'The old screen after a deck is made: twelve tools in the prompt box, the same tools as icons at the right, and a small slide',m:[['Twelve tools inside the prompt box',2.5,28],['The same tools again, as icons',93.5,34],['Little room for the slide itself',57,66]]},'The old screen, after a deck is made']]},
{n:'What we learned from',c:'amber',h:'What we learned *from*',b:[
 ['cells4',[['Analytics','Matomo: clicks, feature usage and adoption.'],['Dislike feedback','The reasons users wrote.'],['Customer calls','Direct conversations.'],['Heuristic evaluation','I did this myself before the project began. It was also how I got to know the product and the company.']]],
 ['sheet','Matomo, before the redesign',['What people changed after generating','Slides','Presentations'],['Layout','Files added','Visuals','Text added','Template','Audience'],['How long does a deck take, from the first prompt to download?','Which step takes the most time?','Which edit tools do people use after the first draft, and how often?','Which part of Add context is used most?','How many people start from the prompt guide?','Which tools in Settings get used?']],
 ['table',['What users did','What it told us','What we changed'],[
  ['Did not wait for the deck to finish','They did not know what was happening','New loader'],
  ['Used tools from the prompt box, rarely the right nav','Tools with names get used','Named right nav'],
  ['Re-edited the old prompt to change a finished deck','There was no proper place to refine','Astrid AI'],
  ['Downloaded decks to fix small things in PowerPoint','Minor edits are hard to prompt','On-slide editing']]],
 ['sub','What other tools taught us'],
 ['p','I also compared deck makers, like Gamma and Beautiful.ai, and AI assistants, like ChatGPT and Gemini. From the assistants we took the simplicity: you just ask. That fed into two parts of the redesign: one clear prompt box to start, and a chat to refine the deck.']]},
{n:'The structure',c:'deep',h:'Mapping the whole *product*',p:'After the heuristic evaluation, I mapped every page, step and tool in FigJam. It let me analyse all the features and set the whole system in place, so I could start the redesign.',b:[
 ['real','ia-map',3098,1462,1500,'The information architecture. The landing page leads to Create with Astrid AI, then to presentations, posters, brochures and videos. A presentation goes from the prompt to the storyline, to the slides and the chat','My information architecture, in FigJam'],
 ['sub','Two groups for every tool'],
 ['real','ia-tools',1217,148,1010,'Two rows of tools. Overall deck edits: context, storyline, audience, template, voice, view sources, slide count, feedback, settings, tutorials, storyline. Slide level edits: AI editor, node count, layout, replace visuals, change chart, speaker notes','A closer look at the same map'],
 ['p','Some tools change the whole deck, and some change one slide. The Generate Storyline step was my idea. It did not ship, and the reason comes later in the story.']]},
{n:'Aligning early',c:'clay',h:'Rapid prototypes, made with *AI*',p:'After the research, ideas started with AI. I made realistic rapid prototypes, so the two product managers and the head of design could see the change and approve the direction early.',b:[
 ['route',[['1','Research'],['2','Ideas with AI'],['3','Rapid prototype'],['4','Stakeholder approval'],['5','Fine-tuning']]],
 ['cells4',[['First wireframes','Figma Make and Lovable, for realistic screens to approve.'],['Loader ideas','Quick rounds with AI, so we could compare them side by side.'],['Fine-tuning','Figma’s own AI agent, on the canvas, for the final screens.'],['Later versions','Claude, once it became part of how we work.']]],
 ['p','Tools: Figma Make, Lovable, Figma AI, Claude and Matomo.']]},
{n:'Design system',c:'amber',h:'A design system, before the *screens*',p:'Once the direction was agreed, we set up the shared parts first. More formats were coming, so the same tokens, components and patterns had to work in all of them.',b:[
 ['dsys'],
 ['sub','The same tokens, in dark'],
 ['split','t-dark','t-light','Dark','Light']]},
{n:'The system',c:'cream',h:'One rule for every *step*',p:'New formats were coming, so fixing one screen at a time was not enough. We worked to one rule for the whole product: show only what this step needs. The three decisions that follow all come from it.',b:[
 ['table',['Step','What people need','What they see'],[
  ['Before a deck is made','To say what they want','One prompt box'],
  ['While it is being made','To know what is happening','The real steps'],
  ['After it is made','To change it easily','Named tools and a chat'],
  ['Any new format','To start the same way','The same box and parts']]]]},
{n:'One clear screen',c:'deep',h:'Decision 1: one clear *screen*',p:'The old product showed everything at once. Now each page shows only what that step needs, and it opens on one question: what would you like to create?',b:[
 ['sub','The main screen, cleared'],
 ['pair',...MAIN],
 ['sub','One box was doing two jobs'],
 ['p','The same prompt box filled up with twelve editing tools after a deck was made. It was not clear which tool was for what.'],
 ['pair',{img:'o-prompt',alt:'The old prompt box after a deck is made, with twelve editing tools inside it',m:[['Twelve tools, added after generation',2,20],['Set-up and editing in one box',57,28]]},
  {img:'n-prompt',alt:'The new prompt box, with files, a person and a template tagged in it',m:[['Set-up only: files, people, template',10,26],['No editing tools. They now sit beside the slide',48,47]]},
  'The prompt box now has one job: asking. Once the deck is made it goes away, and the tools sit beside the slide.',['Before: the prompt box','After: the prompt box']],
 ['sub','Content from the tools they already use'],
 ['p','People had to get content from other tools. Now they can add it from the prompt box.'],
 ['hub',25,'More than 25 MCP connectors, feeding one deck'],
 ['one',{img:'n-apps',alt:'The plus menu in the prompt box, with Add from My Apps as the last choice',m:[['Connected apps, beside files, links and screenshots',28,85]]},'Everything to add, in one menu','sm'],
 ['sub','From thirteen icons to six'],
 ['p','The old menu had thirteen icons with no names. We grouped related items and merged features that overlapped. That was a major call, so we took it to stakeholders.'],
 ['pair',{img:'o-left',alt:'The old left menu, thirteen icons in five groups',m:[['Thirteen items, in five groups',8,12],['No names until it is opened',8,75]]},
  {img:'n-left',alt:'The new left menu, opened, with six items and their names',m:[['Six items left',25,17],['Names show when the menu opens',25,50]]},
  'Six items are left, so there is less to remember.',['Before: the side menu','After: the side menu']],
 ['sub','Show the names, or hide them?'],
 ['pair',{img:'n-names',alt:'Option A: nine icons with a name under each',m:[['A name under every icon',10,20],['A longer menu, always on screen',10,75]]},
  {img:'n-icons',alt:'Option B: six icons, names hidden',m:[['Few enough to learn quickly',8,22],['Quiet beside the main work',8,60]]},'',['Option A: names always visible','Option B: names hidden'],1],
 ['cards',[['conflict',[['Tension','Hidden names were one of the problems in the old menu. Always showing them made the menu heavier.'],['Options','A: names always visible. B: icons only, with names when the menu opens.'],['What we decided','B. Once we had merged the items, only six icons were left, so the names no longer had to be on screen all the time.'],['Trade-off','A new user may need to open the menu once or twice to learn it.']]]]],
 ['sub','No top bar'],
 ['p','The top bar held small actions, but took space on every screen. Not everyone agreed to remove it, because engineering time was limited. We made the case for the extra room, and it went. Fingerprint, audience and language are now one click deeper.'],
 ['one',{img:'n-menu',alt:'The profile menu at the bottom of the left nav, with fingerprint, audience and language',m:[['Fingerprint, audience and language, now in the profile menu',39,45]]},'Where the actions went','sm']]},
{n:'Storyline',c:'cream',h:'The idea that did not *ship*',p:'The old product showed the storyline only after the whole deck was made. To change the plan, users had to generate the deck again. I wanted to bring the storyline forward.',b:[
 ['flow',[['How it worked',[['Prompt'],['Storyline and visuals together','cost'],['Rearrange the storyline'],['Generate again','back']],'Every change to the plan paid for the visuals again.'],['What I proposed',[['Prompt'],['Storyline only'],['User approves'],['Visuals','cost']],'Visuals take the most time and credits, so they come last.']]],
 ['one',{img:'x-story',alt:'The Storyline screen: a card for each slide with its content, and a layout for the open one',m:[['One card for each slide',2.5,23],['The expected layout',69.5,43],['Edit or regenerate one slide',46,71]]},'Proposed, not shipped'],
 ['cards',[['rejected',[['What I proposed','Approve the storyline first, and make the visuals after.'],['Why','Less generation time, fewer edits, and fewer credits used.'],['Why it was rejected','Senior stakeholders did not want to add a step for users, and wanted to keep pace with competitors. They preferred to help users write a better prompt.']]]]]]},
{n:'During generation',c:'deep',h:'Decision 2: a wait people can *follow*',p:'The old loader showed playful lines, like “Forging a title that grabs attention”. They were the same for everyone, and people still did not know what was happening. The new one is personal: it names the work being done on the user’s own files.',b:[
 ['pair',{img:'o-loader',alt:'The old loader: a progress bar, a time and nine playful lines',m:[['A percentage and a time',62,35],['Nine playful lines, not about their work',40,55]]},
  {img:'n-loader',alt:'The new loader, with the current step open and the next steps listed',m:[['What is being done with their files',29,38],['The next steps, folded',29,60],['A way to stop',44,84]]},
  'We show the real work on their content, because users did not know what was happening. How long it takes depends on what they ask for.',['Before: the loader','After: the loader']],
 ['sub','What I explored'],
 ['shots',[{img:'x-lo1',alt:'A loader with one changing line and an illustration',cap:'A changing line and a picture',t:'Not chosen'},{img:'x-lo2',alt:'A loader that shows a short fact to learn',cap:'Short learning tidbits',t:'Not chosen'},{img:'x-lo3',alt:'A loader with a presentation quiz',cap:'A quiz',t:'Not chosen'},{img:'n-loader',alt:'The final loader, with the current step open and the finished steps folded',cap:'The real steps',t:'Final'}]],
 ['p','I made these quickly with AI. The team wanted something simple and fast, and a quiz or tidbits needed extra effort. In the final one, finished steps fold into one line, so the current step stays in view.']]},
{n:'Refining the deck',c:'night',h:'Decision 3: refining, beside the *slide*',p:'The first deck is rarely the last one. But tools were hard to find, and to ask for a change people had to edit their first prompt again.',b:[
 ['ab',[['Before','Generation-led','One deck was treated as the finish line.'],['After','Refinement-led','Users keep shaping the deck through chat and editing tools.']]],
 ['sub','One place for every tool'],
 ['pair',{img:'o-right',alt:'The old right side: the tools with names in the prompt box, and the same tools as icons at the edge',m:[['Tools with names, in the prompt bar',2.5,26],['The same tools again, as icons',92,22]]},
  {img:'n-right',alt:'The new right panel, where every tool has its name under the icon',m:[['The tool in use is highlighted',91,14],['Every tool shows its name',91,48]]},
  'People used the tools that had names. So every tool now has a short name, in one panel called Smart Tools.',['Before: the editing tools','After: the editing tools']],
 ['sub','Astrid AI: just ask for the change'],
 ['pair',{img:'o-refine',alt:'The old screen after a deck is made, with the first prompt still at the top',m:[['The first prompt, edited again',5.5,20],['One like and dislike, for the whole deck',74,35]]},
  {img:'n-refine',alt:'Astrid AI, a chat panel beside the finished deck',m:[['The request stays in view',69,22],['Like and dislike, for this reply',72,51.5],['A box to ask for the next change',65.5,88]]},
  'We gave refining its own chat, because there was no proper place for it.',['Before: asking for a change','After: asking for a change']],
 ['shots',[{img:'n-suggest',alt:'Astrid AI suggests three things to do next with the deck',cap:'Next steps',t:'Astrid suggests what to do next.'},{img:'prezent-az-followup-4',alt:'Astrid AI asks what to change in the presentation',crop:78,cap:'Clarifying questions',t:'Astrid asks when it needs more information.'},{img:'n-undo',alt:'The undo button under one reply from Astrid AI',cap:'Human in the loop',t:'Users stay in control. Any change can be undone.'},{img:'prezent-az-followup-5',alt:'Like and dislike buttons under one reply from Astrid AI',crop:42,cap:'Feedback per output',t:'Like and dislike once covered the whole deck, so nobody could tell what went wrong. Now each response has its own.'}]],
 ['sub','Small fixes, on the slide'],
 ['pair',{img:'o-down',alt:'The old editor, where the download button was the way to make small fixes',m:[['Download, then fix it in PowerPoint',66,15]]},
  {img:'n-slideedit',alt:'Editing text on the slide, with formatting tools and the Refine this section box',m:[['Formatting tools beside the text',4,55],['Refine this section, with AI',50,11]]},
  'Small changes are quicker to make than to describe.',['Before: small fixes','After: small fixes']]]},
{n:'Viewing slides',c:'clay',h:'Two more ideas that did not *ship*',p:'I also explored how people move through a finished deck, and how they add to it. Stakeholders rejected both, for good reasons.',b:[
 ['shots',[{img:'x-scroll',ar:'1436/800',alt:'The scrolling idea: one slide, its speaker notes, and the top of the next slide below',cap:'Rejected: all slides in one scroll',t:'Slides could stop halfway. It should work like PowerPoint: one slide at a time, and a key for the next.'},{img:'x-add',ar:'1436/800',alt:'The add slide idea: a Generate Slide box open between two slides',cap:'Rejected: a plus button between slides',t:'People do not want to go to a spot and add a slide by hand. They ask for it in the prompt or the chat.'}]]]},
{n:'When AI gets it wrong',c:'cream',h:'When the AI gets it *wrong*',p:'AI output is hard to predict, and accuracy matters in life sciences. So Astrid checks before it acts, and says plainly when something is missing.',b:[
 ['check',[['Is the file there?','No','Astrid says that no file is attached.','Yes'],['Is there enough detail?','No','Astrid asks a question, so the person stays in charge.','Yes'],['Did it work?','No','The screen says what may be wrong, and offers to try again.','Yes'],['The deck, with its sources']]],
 ['shots',[{img:'n-nofile',alt:'Astrid says that a file was mentioned but is not attached, with an Upload button',cap:'Something is missing',t:'Astrid says so, and offers to upload it or start fresh.'},{img:'n-failed',alt:'The screen when a presentation could not be generated, with a Regenerate button',cap:'It fails',t:'One button to try again.'},{img:'n-sources',alt:'The Sources panel, listing where the data on a slide came from',cap:'Can I trust it?',t:'Sources can be added as footnotes or notes.'}]]]},
{n:'Checked with users',c:'amber',h:'Checked with users *first*',p:'This was a major change for existing users. So our team, with sales and product managers, showed it to them before the main release.',b:[
 ['phases',{a:['Before release',[['Alpha and beta','Shown to users early'],['A big change','We made sure they were comfortable with it']]],s:['Signed off','by users'],b:['After',[['What they asked for','New features, more than fixes'],['Where it went','Into the next versions']]]}],
 ['cells',[['Handed over','Developers received working prototypes next to the Figma files, so interactions, states and edge cases were clear from day one.'],['Tested by QA','QA checked every release against the prototype before it reached customers.']]]]},
{n:'Impact',c:'deep',h:'What *changed*',p:'People now dislike fewer results and shape their deck by chat, and more clients have joined.',b:[
 ['imp',[['Slides people get','35%','fewer dislikes after the redesign.'],['Refining by chat','80%','of AI Editor users refine through chat, averaging 2.4 turns per deck.',[8,10]],['After the release','+30%','new clients, and more enterprise users, in the months after the release.']]],
 ['sub','What Prezent’s customers saved'],
 ['nums',[['OncoHost','395 hrs','saved every year'],['Workday','$675K+','saved rebranding 23,000 slides'],['Cold Chain Technologies','70%','less time on presentations'],['Cisco','50%','less time building slides']]],
 ['p','These are results for the whole product, as published by Prezent, not from this redesign alone.'],
 ['sub','Shown to life sciences teams'],
 ['p','Prezent presented the product at Articulate 2026, its event in Philadelphia.'],
 ['photos',[['prezent-articulate-2','From Prezent’s 2026 look-back video'],['prezent-articulate','The room during a session. Photo: Prezent']]]]},
{n:'V2',c:'clay',h:'It scaled to more *formats*',tag:'Later version',p:'Teams asked for more than presentations. In V2, the same prompt box and the same parts grew to make other formats too.',b:[
 ['strip',[['fm-poster','Poster'],['fm-review','Literature review'],['fm-brochure','Brochure'],['fm-diagram','Diagram'],['fm-flow','Flowchart'],['fm-doc','Document'],['fm-info','Infographic']],'pic','Other formats, made in the same builder'],
 ['p','V2 is a project of its own, so I do not go into it here. It shows how far this redesign could scale.']]},
{n:'Reflection',c:'night',h:'What worked, and what did *not*',p:'Not every idea made it. These are the ones I pushed for, and what happened next.',b:[
 ['table',['The bet','What happened','What we did next'],[
  ['Storyline before the visuals','Rejected. It added a step','Improved the prompt library'],
  ['A quiz or tidbits while waiting','Dropped. Too much extra effort','Showed the real steps'],
  ['All slides in one scroll','Rejected. Easy to lose your place','One slide, one key'],
  ['Adding a slide between two others','Rejected. Too manual','Ask in the prompt or chat'],
  ['Merging the menu down to six items','Shipped','Hid the names']]],
 ['cells4',[['Watch the workaround','Re-edited prompts and PowerPoint downloads showed us what to build.'],['Fix the count, then the label','We argued about names. Having fewer items mattered more.'],['Show a result first','People give more effort once they see something.'],['What I would do differently','Give more time to the small moments, like micro-interactions and smoother progressive loading. Speed, client needs and engineering time came first.']]],
 ['quote','Exceptional design expertise. Strong product thinking. Fabulous team player. Prashanth was instrumental in revamping the user experience of Prezent Vivo, transforming complex workflows into intuitive and seamless experiences.','Sachin Kamath, Director of Product Management, Prezent. Managed Prashanth directly']]}];
/* the contents list, the chapter rail and the bar use these plain names; the specific sections sit inside them */
const PARTS={'Overview':['The product'],'Problem':['The problem'],'Research':['What we learned from'],'Process':['The structure','Aligning early'],'Design system':['Design system'],'Strategy':['The system'],'Design':['One clear screen','Storyline','During generation','Refining the deck','Viewing slides','When AI gets it wrong'],'Testing':['Checked with users'],'Impact':['Impact'],'V2':['V2'],'Reflection':['Reflection']};
for(const c of CH)c.g=Object.keys(PARTS).find(k=>PARTS[k].includes(c.n))||c.n;
/* the trailer sits in the 1 minute version, straight after the cover */
const FILM={prezent:['43','trailer','A 43-second trailer. One prompt box fills up with tools, people get lost, and the menu drops from thirteen items to six. One rule follows: show only what this step needs. Before generating, there is one prompt box. After generating, there is a chat, named tools and small fixes on the slide. Then three ideas that did not ship, and the results.'],coach:['45','coach-trailer','A 45-second trailer. Someone rehearses alone and is only told to slow down a bit. An expert coach has few free hours, so the coach becomes an AI avatar. It talks, listens to a deck being presented, and gives a review of the session.']};
export const trailer=k=>`<section class="rv9" data-c="night"><h3>Watch it in ${FILM[k][0]} <span class="sc">seconds</span></h3>${BLOCKS(new URL('./',import.meta.url).href).film(FILM[k][1],FILM[k][2])}</section>`;
