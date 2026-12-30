/* The redesign story, section by section, from his brief of 29 Dec 2026. Edit the words here.
   [brackets] show as "To confirm". pair: before and after, same size and same crop. A missing screen is always a labelled placeholder */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const e=s=>esc(s).replace(/\[(.+?)\]/g,'<mark class="tc">To confirm: $1</mark>').replace('{V2}','<span class="v2">V2</span>'),sc=s=>e(s).replace(/\*(.+?)\*/,'<span class="sc">$1</span>');
const I={warn:'<path d="M12 3.500 22 20.500H2z"/><path d="M12 10v5M12 17.600v.1"/>',cross:'<circle cx="12" cy="12" r="9.500"/><path d="m8.500 8.500 7 7M15.500 8.500l-7 7"/>'},ic=k=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const v2='<span class="v2">V2</span>';
import {DIAG,glyph} from './diag.js';
import {COACH} from './coachdiag.js';
export const BLOCKS=(B,ch=CH)=>{const leg=n=>ch.findIndex(c=>c.n===n);
 const frame=(s,side,ok)=>`<figure class="pf"><figcaption class="pl2">${side}${ok?'<span class="okc">✓ Chosen</span>':''}</figcaption><div class="dv on"><i></i><div><div class="vw${s.fit?' ct':''}">${s.img?`<img decoding="async" src="${B}f/${s.img}.webp" alt="${esc(s.alt)}" loading="lazy" draggable="false">`:`<p class="ph2">Placeholder: ${e(s.ph)}</p>`}${s.m.map((m,i)=>m.length>1?`<b class="mk" style="left:${m[1]}%;top:${m[2]}%" aria-hidden="true">${i+1}</b>`:'').join('')}</div></div></div>${s.m.length?`<ol class="ml">${s.m.map(m=>`<li>${e(m[0])}</li>`).join('')}</ol>`:''}</figure>`;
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
 p:t=>`<p class="tx2 md" data-rv>${e(t)}</p>`,sub:t=>`<h4 data-rv>${e(t)}</h4>`,
 one:(s,l,k='')=>`<div class="pr one ${k}" data-rv>${frame(s,l)}</div>`,
 snap:a=>`<dl class="sn">${a.map(x=>`<div data-rv>${x[2]?glyph(x[2]):''}<dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 cols:a=>`<dl class="cl n3">${a.map(x=>`<div data-rv><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 five:a=>`<dl class="cl n5">${a.map(x=>`<div data-rv>${x[2]?glyph(x[2]):''}<dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 table:(h,r)=>`<table class="tb" role="table" data-rv><thead role="rowgroup"><tr role="row">${h.map(x=>`<th scope="col" role="columnheader">${e(x)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${r.map(x=>`<tr role="row">${x.map((y,i)=>`<td role="cell" data-l="${esc(h[i])}">${e(y)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
 cards:a=>`<div class="cds n${a.length}">${a.map(x=>x[0]==='conflict'?card('cf','Conflict','warn',x[1],x[2]):card('rj','Rejected','cross',x[1],x[2])).join('')}</div>`,
 facts:a=>`<dl class="hf">${a.map(x=>`<div><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`,
 film:(n,l)=>`<figure class="fm9" data-rv><div class="fw9"><video src="${B}f/${n}.mp4" poster="${B}f/${n}.webp" muted loop playsinline preload="metadata" aria-label="${e(l)}" data-film></video></div><div class="fb9"><button type="button" data-fp aria-label="Play the video">Play</button><button type="button" data-fs aria-label="Turn sound on">Sound on</button></div></figure>`,
 said:a=>`<div class="sd9">${a.map(x=>`<figure data-rv><blockquote>${e(x[0])}</blockquote><figcaption><b>${e(x[1])}</b><span>${e(x[2])}</span></figcaption></figure>`).join('')}</div>`,
 learn:t=>`<p class="lrn" data-rv><b>What I learned</b><span>${e(t)}</span></p>`,
 tag:t=>`<p class="tx2 vt" data-rv>${v2}<span>${e(t)}</span></p>`
 };};
const MAIN=[{img:'o-home',alt:'The old AI Builder screen, with a side menu, a top bar, the prompt, its settings, an empty slide and a second panel all open together',m:[['Thirteen icons, no names',6,45],['Settings packed under the prompt',50,33],['An empty slide, before anything is made',34,74],['A second panel, open beside it',84.5,10]]},
 {img:'n-home',alt:'The new AI Builder screen: one prompt box in the middle and six icons at the side',m:[['Six icons',6,19],['One prompt box in the middle',23,45],['Ways to start, under the prompt',29,64]]},
 'We cleared the main screen, because every option was showing at once.'];
export const CH=[
{n:'The change',c:'deep',h:'The change, at a *glance*',p:'AI Builder had become a complex legacy product, with every option on one screen. Now people see what they need at each step, stay through generation, and stay in control of the result.',b:[
 ['facts',[['Role','Principal UX Designer, leading 3 designers'],['Worked with','2 product managers, head of design, sales, customer success'],['Timeline','6 months. Now live for Prezent’s business customers'],['Tools','Matomo, Tableau, Figma Make, Figma, Figma AI']]],
 ['pair',...MAIN]]},
{n:'The product',c:'clay',h:'What AI Builder *is*',p:'Prezent helps life sciences teams make presentations that follow their company’s brand. AI Builder is where a deck starts. People bring an idea or their files, and get slides they can edit.',b:[
 ['inout',['A prompt','PDF or Word','Excel or Sheets','A link'],['AI Builder','adds the brand, the audience and the sources'],['PowerPoint','Google Slides','PDF']],
 ['cols',[['Knows the field','Its AI, Astrid, is trained on life sciences language, such as trial charts and patient journeys.'],['On brand','Fonts, colours, footnotes and citations are applied for the team.'],['Private','Customer data is not used to train AI models.']]],
 ['sub','Why it started'],
 ['p','Prezent began as a service. A team in India built each deck by hand overnight, for clients in the US. Then clients began to expect an AI tool that could do it in minutes. AI Builder came from that.'],
 ['sub','Four people we designed for'],
 ['passes',[['Medical science liaison','Builds a deck for medical experts from a new publication and approved claims'],['Commercial lead','Builds a quarterly review from data files and last quarter’s deck'],['Brand manager','Converts old decks to the new brand template in one go'],['Medical writer','Turns a paper into a poster or a literature review']]],
 ['sub','Some of the companies that use Prezent'],
 ['strip',[['lg-azurity','Azurity Pharmaceuticals',190],['lg-alcon','Alcon',160],['lg-cidara','Cidara Therapeutics',160],['lg-oncohost','OncoHost',190],['lg-reckitt','Reckitt',120],['lg-4dmt','4DMT',160],['lg-menarini','Menarini Group',180],['lg-arcellx','Arcellx',180],['lg-guardant','Guardant Health',190]],'logos','Companies that use Prezent'],
 ['said',[['“I can now organize technical data in a story that is easily understood.”','Maurice Garland','Sales and Market Access, GBT'],['He was impressed by the quality of the output, and surprised to learn that AI was behind it.','Lior Alperovich','Marcom Manager, OncoHost']]],
 ['p','Customers of Prezent, speaking about the product as a whole. Product facts, logos and comments: Prezent’s public site.']]},
{n:'The problem',c:'night',h:'The *problem*',p:'The product worked, but it was hard to use and harder to extend.',b:[
 ['five',[['Overwhelming','Too many options shown at once.','many'],['Overcrowded','Everything in one place, little room to work.','pack'],['Drop-offs','Users left during generation.','leave'],['Dislikes','A high volume of negative feedback.','down'],['Not scalable','Licensed users and stakeholders wanted many more content formats.','more']]],
 ['one',{img:'o-prob',alt:'The old screen after a deck is made: twelve tools in the prompt box, the same tools as icons at the right, and a small slide',m:[['Twelve tools inside the prompt box',2.5,28],['The same tools again, as icons',93.5,34],['Little room for the slide itself',57,66]]},'The old screen, after a deck is made']]},
{n:'What we learned from',c:'amber',h:'What we learned *from*',b:[
 ['cells4',[['Analytics','Matomo and Tableau: clicks, feature usage and drop-off points.'],['Dislike feedback','The reasons users wrote.'],['Customer calls','Direct conversations.'],['Heuristic evaluation','I did this myself before the project began. It was also how I got to know the product and the company.']]],
 ['sheet','Matomo, before the redesign: what people changed after generating',['Change','Slides','Presentations'],['Layout','Files added','Visuals','Text added','Template','Audience']],
 ['table',['What users did','What it told us','What we changed'],[
  ['Left during generation','They did not know what was happening','New loader'],
  ['Used tools from the prompt box, rarely the right nav','Tools with names get used','Named right nav'],
  ['Re-edited the old prompt to change a finished deck','There was no proper place to refine','Astrid AI'],
  ['Downloaded decks to fix small things in PowerPoint','Minor edits are hard to prompt','On-slide editing {V2}']]]]},
{n:'What others do',c:'cream',h:'What people already *knew*',p:'I compared two kinds of products: tools that make decks, and AI assistants that people already use to ask for things.',b:[
 ['venn',['Deck makers',['Gamma','Beautiful.ai','Decktopus','Canva']],['Where AI Builder had to stand out',['Each client’s brand rules','Medical detail','Many heavy files at once']],['AI assistants',['ChatGPT','Google Gemini','Perplexity','Grok']]],
 ['p','The deck makers were quick and tidy, but light on brand control and medical depth. From the AI assistants we took the simplicity, and the way you just ask.']]},
{n:'Aligning early',c:'clay',h:'Agreeing early, with quick *ideas*',p:'I was new to the company, and a full change could disrupt existing users. The product manager and the head of design made the decisions with me, and they knew the product far better. So we first agreed on how far to go.',b:[
 ['route',[['1','Evidence'],['2','Key screens'],['3','Stakeholder review'],['4','Agreed direction'],['5','Detailed design']]],
 ['p','I made the first wireframes and ideas in Figma Make, so stakeholders had something real to react to. Once we agreed, I fine-tuned the screens in Figma, with help from Figma AI.'],
 ['shots',[{img:'n-wire',alt:'The first wireframe: a menu with names, and one prompt box in the middle',cap:'First wireframe',t:'Figma Make'},{img:'prezent-ld-1',alt:'An early loader idea',cap:'An idea to discuss',t:'Figma Make'},{img:'n-loader',alt:'The final loader',cap:'The final screen',t:'Figma, with Figma AI'}]]]},
{n:'The journey',c:'cream',h:'The journey at a *glance*',p:'Pick a step to go straight to it.',b:[
 ['map',[['Before generation','Before generation',''],['Storyline','Storyline','rj'],['During generation','During generation',''],['After generation','Right nav',''],['Second release','On-slide editing','v2']]]]},
{n:'Before generation',c:'deep',h:'Show only what the step *needs*',p:'The old product opened on an empty slide, before anyone had asked for anything. We removed it, and made each page show only what that step needs.',b:[
 ['pair',{img:'o-entry',alt:'The old start screen, with an empty slide under the prompt',m:[['The prompt, squeezed to the top',45,12],['An empty slide, with nothing to do on it',30,74]]},
  {img:'n-entry',alt:'The new start screen, which opens on the prompt box',m:[['The page opens on the prompt',13,38],['A few ways to start',22,60]]},
  'We removed the empty slide, because it took most of the page and gave users nothing to do.'],
 ['sub','One box was doing two jobs'],
 ['p','The same prompt box changed after a deck was made, and filled up with editing tools. It was not clear which tool was for what.'],
 ['pile',[['Before a deck is made','Three options in the box',['Select Model','Add Context','Add Layout']],['After a deck is made','Twelve tools, in the same box',['Add context','Change audience','Edit Storyline','Switch template','Edit node count','Change layout','Replace visuals','Select chart','View sources','Select voice','Review speaker notes','Edit slide count']]]],
 ['pair',{img:'o-prompt',alt:'The old prompt box after a deck is made, with twelve editing tools inside it',m:[['Twelve tools, added after generation',2,20],['Set-up and editing in one box',57,28]]},
  {img:'n-prompt',alt:'The new prompt box, with files, a person and a template tagged in it',m:[['Set-up only: files, people, template',10,26],['No editing tools. They now sit beside the slide',48,47]]},
  'The prompt box now has one job: asking. Once the deck is made it goes away, and the tools sit beside the slide.']]},
{n:'Left nav',c:'amber',h:'From thirteen icons to *six*',p:'The old menu had thirteen icons with no names, so users had to open it to check what was there. It also stayed fixed on inner pages and took up space.',b:[
 ['pair',{img:'o-left',alt:'The old left menu, thirteen icons in five groups',m:[['Thirteen items, in five groups',8,12],['No names until it is opened',8,75]]},
  {img:'n-left',alt:'The new left menu, opened, with six items and their names',m:[['Six items left',25,17],['Names show when the menu opens',25,50]]},
  'We grouped related items and merged overlapping features, so there is less to remember.'],
 ['p','Merging features was a major call, so we took it to stakeholders.'],
 ['sub','Show the names, or hide them?'],
 ['pair',{img:'n-names',alt:'Option A: nine icons with a name under each',m:[['A name under every icon',10,20],['A longer menu, always on screen',10,75]]},
  {img:'n-icons',alt:'Option B: six icons, names hidden',m:[['Few enough to learn quickly',8,22],['Quiet beside the main work',8,60]]},'',['Option A: names always visible','Option B: names hidden'],1],
 ['cards',[['conflict',[['Tension','Hidden names were one of the problems in the old menu. Always showing them made the menu heavier.'],['Options','A: names always visible. B: icons only, with names when the menu opens.'],['What we decided','B. Once we had merged the items, only six icons were left, so the names no longer had to be on screen all the time.'],['Trade-off','A new user may need to open the menu once or twice to learn it.']]]]]]},
{n:'Top nav',c:'night',h:'One menu instead of *two*',p:'The top nav held only tertiary actions, but it took space on every screen. We removed it and merged it into the left nav.',b:[
 ['pair',{img:'o-top',alt:'The old top bar with search and seven actions, and a second row of icons below it',m:[['Search and seven small actions',62,4.5],['A second row of icons below',19,16]]},
  {img:'n-top',alt:'The new screen without a top bar, with three new icons at the right',m:[['The bar is gone',45,5],['Three new icons, only before a deck is made',83,5]]},
  'We removed the bar, because the space mattered more to the main work.'],
 ['one',{img:'n-menu',alt:'The profile menu at the bottom of the left nav, with fingerprint, audience and language',m:[['Fingerprint, audience and language, now in the profile menu',39,45]]},'Where the actions went','sm'],
 ['cards',[['conflict',[['Tension','Not everyone agreed with this change at first, because engineering time was limited.'],['My position','These were tertiary actions. The space mattered more to the user’s main work.'],['What we decided','We made the case for the extra working space, and the change went ahead.'],['Trade-off','Fingerprint, audience and language are now one click deeper.']]]]]]},
{n:'Storyline',c:'cream',h:'The idea that did not *ship*',p:'The old product showed the storyline only after the whole deck was made. To change the plan, users had to generate the deck again. I wanted to bring the storyline forward.',b:[
 ['flow',[['How it worked',[['Prompt'],['Storyline and visuals together','cost'],['Rearrange the storyline'],['Generate again','back']],'Every change to the plan paid for the visuals again.'],['What I proposed',[['Prompt'],['Storyline only'],['User approves'],['Visuals','cost']],'Visuals take the most time and credits, so they come last.']]],
 ['one',{img:'x-story',alt:'The Storyline screen: a card for each slide with its content, and a layout for the open one',m:[['One card for each slide',2.5,23],['The expected layout',69.5,43],['Edit or regenerate one slide',46,71]]},'Proposed, not shipped'],
 ['cards',[['rejected',[['What I proposed','Approve the storyline first, and make the visuals after.'],['Why','Less generation time, fewer edits, and fewer credits used.'],['Why it was rejected','Senior stakeholders did not want to add a step for users, and wanted to keep pace with competitors. They preferred to help users write a better prompt.'],['What we did instead','We improved the prompt library.']]]]],
 ['learn','For a first result, people do not want to spend time. They want to see something quickly, and they put in effort only after they have something to react to.'],
 ['sub','A better start, instead of an extra step'],
 ['p','The prompt library sits on the first screen. Users choose a ready prompt and adapt it, so the first deck comes out closer to what they need.'],
 ['one',{img:'n-library',alt:'The prompt library open beside the prompt box, with ready prompts to pick from',m:[['Ready prompts, sorted by need',67.4,38],['The files that go with it',67.4,60],['Generate, or change it first',92,66]]},'The prompt library']]},
{n:'During generation',c:'deep',h:'A wait people can *follow*',p:'The old loader showed playful lines, like “Forging a title that grabs attention”. They were the same for everyone, and people still left. The new one is personal: it names the work being done on the user’s own files.',b:[
 ['pair',{img:'o-loader',alt:'The old loader: a progress bar, a time and nine playful lines',m:[['A percentage and a time',62,35],['Nine playful lines, not about their work',40,55]]},
  {img:'n-loader',alt:'The new loader, with the current step open and the next steps listed',m:[['What is being done with their files',29,38],['The next steps, folded',29,60],['A way to stop',44,84]]},
  'We show the real work on their content, because users did not know what was happening. How long it takes depends on what they ask for.'],
 ['sub','What I explored'],
 ['shots',[{img:'x-lo1',alt:'A loader with one changing line and an illustration',cap:'A changing line and a picture'},{img:'x-lo2',alt:'A loader that shows a short fact to learn',cap:'Short learning tidbits'},{img:'x-lo3',alt:'A loader with a presentation quiz',cap:'A quiz'}]],
 ['p','We dropped these. The team wanted something simple and fast, and a quiz or tidbits needed extra effort. So I tried four ways to show the real steps.'],
 ['options',[['prezent-ld-0','Current step expanded'],['prezent-ld-1','Current step only'],['prezent-ld-2','Forward focus'],['prezent-ld-3','Compact disclosure']],3],
 ['p','We chose compact disclosure. Finished steps fold into one line, so the panel stays short while the current step stays in view.']]},
{n:'Right nav',c:'amber',h:'One place for every *tool*',p:'After a deck was made, the same tools sat in two places: in the prompt bar with names, and at the right as icons only. People used the ones with names.',b:[
 ['pair',{img:'o-right',alt:'The old right side: the tools with names in the prompt box, and the same tools as icons at the edge',m:[['Tools with names, in the prompt bar',2.5,26],['The same tools again, as icons',92,22]]},
  {img:'n-right',alt:'The new right panel, where every tool has its name under the icon',m:[['The tool in use is highlighted',91,14],['Every tool shows its name',91,48]]},
  'The prompt bar is gone after generation. The tools stay at the right, with their names, in a panel called Smart Tools.'],
 ['sub','Same tools, shorter names'],
 ['wires',[['Change audience','Audience'],['Switch template','Template'],['Edit node count','Nodes'],['Change layout','Layout'],['Replace visuals','Visuals'],['Select chart','Chart'],['View sources','Sources'],['Select voice','Voice'],['Review speaker notes','Notes']],['Layout','Visuals','Nodes','Chart','Template','Audience','Voice','Notes','Sources'],'Old prompt bar','Smart Tools']]},
{n:'Astrid AI',c:'night',h:'Refining by *conversation*',p:'To change a finished deck, people went back and re-edited their original prompt. So we introduced Astrid AI, a dedicated chat inside the product.',b:[
 ['pair',{img:'o-refine',alt:'The old screen after a deck is made, with the first prompt still at the top',m:[['The first prompt, edited again',5.5,20],['One like and dislike, for the whole deck',74,35]]},
  {img:'n-refine',alt:'Astrid AI, a chat panel beside the finished deck',m:[['The request stays in view',69,22],['Like and dislike, for this reply',72,51.5],['A box to ask for the next change',65.5,88]]},
  'We gave refining its own chat, because there was no proper place for it.'],
 ['ab',[['Before','Generation-led','One deck was treated as the finish line.'],['After','Refinement-led','Users keep shaping the deck through chat and editing tools.']]],
 ['shots',[{img:'n-suggest',alt:'Astrid AI suggests three things to do next with the deck',cap:'Next steps',t:'Astrid suggests what to do next.'},{img:'prezent-az-followup-4',alt:'Astrid AI asks what to change in the presentation',crop:78,cap:'Clarifying questions',t:'Astrid asks when it needs more information.'},{img:'n-undo',alt:'The undo button under one reply from Astrid AI',cap:'Human in the loop',t:'Users stay in control. Any change can be undone.'},{img:'prezent-az-followup-5',alt:'Like and dislike buttons under one reply from Astrid AI',crop:42,cap:'Feedback per output',t:'Like and dislike once covered the whole deck, so nobody could tell what went wrong. Now each response has its own.'}]]]},
{n:'Viewing slides',c:'clay',h:'Two ideas about *slides*',p:'I also explored how people move through a finished deck, and how they add to it. Neither idea shipped.',b:[
 ['paging',['My idea: one long scroll','Slides can stop halfway, so it is hard to tell which one you are on.'],['What stayed: one slide at a time','Press the next key, as in PowerPoint, and the next full slide appears.']],
 ['shots',[{img:'x-scroll',ar:'1436/800',alt:'The scrolling idea: one slide, its speaker notes, and the top of the next slide below',cap:'Idea 1: scroll through all slides'},{img:'x-add',ar:'1436/800',alt:'The add slide idea: a Generate Slide box open between two slides',cap:'Idea 2: add a slide between two others'}]],
 ['cards',[['rejected',[['What I proposed','All slides in one scrolling list.'],['Why it was rejected','Stakeholders wanted it to work like a presentation: one frame, one slide, and a quick key for the next one.']]],['rejected',[['What I proposed','A plus button between slides, to make a new one right there.'],['Why it was rejected','People do not want to go to a spot and add a slide by hand. They list the slides in the first prompt, or ask in the chat.']]]]],
 ['learn','Every manual step has to earn its place. If people can simply ask for it, they will not go looking for a button.']]},
{n:'When AI gets it wrong',c:'cream',h:'When the AI gets it *wrong*',p:'AI output is hard to predict, and accuracy matters in life sciences. So Astrid checks before it acts, and says plainly when something is missing. Prezent says Astrid has over 100 skills, each tested by experts in the field.',b:[
 ['check',[['Is the file there?','No','Astrid says that no file is attached.','Yes'],['Is there enough detail?','No','Astrid asks a question, so the person stays in charge.','Yes'],['Did it work?','No','The screen says what may be wrong, and offers to try again.','Yes'],['The deck, with its sources']]],
 ['shots',[{img:'n-nofile',alt:'Astrid says that a file was mentioned but is not attached, with an Upload button',cap:'Something is missing',t:'Astrid says so, and offers to upload it or start fresh.'},{img:'n-failed',alt:'The screen when a presentation could not be generated, with a Regenerate button',cap:'It fails',t:'One button to try again.'},{img:'n-sources',alt:'The Sources panel, listing where the data on a slide came from',cap:'Can I trust it?',t:'Sources can be added as footnotes or notes.'}]]]},
{n:'On-slide editing',c:'clay',h:'Small fixes, on the *slide*',tag:1,p:'Small text or formatting changes are hard to describe in a prompt. So people downloaded the deck and finished it in PowerPoint.',b:[
 ['pair',{img:'o-down',alt:'The old editor, where the download button was the way to make small fixes',m:[['Download, then fix it in PowerPoint',66,15]]},
  {img:'n-slideedit',alt:'Editing text on the slide, with formatting tools and the Refine this section box',m:[['Formatting tools beside the text',4,55],['Refine this section, with AI',50,11]]},
  'We added editing on the slide, because small changes are quicker to make than to describe.'],
 ['cols',[['Text and font','Change the words and how they look.'],['Colour and notes','Edit both without leaving the slide.'],['Regenerate','Select any text and ask for a new version.']]]]},
{n:'Better context',c:'cream',h:'Bring in better *context*',tag:1,p:'We added more than 25 MCP connectors, so users can bring content from the tools they already use. MCP is a shared standard that lets an AI product read from other apps.',b:[
 ['hub',25,'More than 25 connected apps, feeding one deck'],
 ['one',{img:'n-apps',alt:'The plus menu in the prompt box, with Add from My Apps as the last choice',m:[['Connected apps, beside files, links and screenshots',28,85]]},'Everything to add, in one menu','sm']]},
{n:'Checked with users',c:'amber',h:'Checked with users *first*',p:'This was a major change for existing users. So our team, with sales and product managers, showed it to them before the main release.',b:[
 ['phases',{a:['Before release',[['Alpha and beta','Shown to users early'],['A big change','We made sure they were comfortable with it']]],s:['Signed off','by users'],b:['After',[['What they asked for','New features, more than fixes'],['Where it went','Into the next versions']]]}],
 ['cells',[['Handed over','Developers received working prototypes next to the Figma files, so interactions, states and edge cases were clear from day one.'],['Tested by QA','QA checked every release against the prototype before it reached customers.']]]]},
{n:'Impact',c:'deep',h:'What *changed*',p:'Each result sits beside the work it belongs to.',b:[
 ['imp',[['Refining by chat','80%','of AI Editor users refine through chat, averaging 2.4 turns per deck.',[8,10]],['Smart Tools, the right panel','+15%','feature adoption, and 35% fewer dislikes.'],['Time to a good deck','Less','For two reasons: a prompt library that gives people a better start, and updated data models in the backend.']]],
 ['sub','What Prezent’s customers saved'],
 ['nums',[['OncoHost','395 hrs','saved every year'],['Workday','$675K+','saved rebranding 23,000 slides'],['Cold Chain Technologies','70%','less time on presentations'],['Cisco','50%','less time building slides']]],
 ['p','These are results for the whole product, as published by Prezent, not from this redesign alone.'],
 ['quote','Exceptional design expertise. Strong product thinking. Fabulous team player. Prashanth was instrumental in revamping the user experience of Prezent Vivo, transforming complex workflows into intuitive and seamless experiences.','Sachin Kamath, Director of Product Management, Prezent. Managed Prashanth directly']]},
{n:'Shown in the US',c:'clay',h:'Shown to life sciences *teams*',p:'Prezent presented the product to life sciences teams at Articulate 2026, its event at the Museum of the American Revolution in Philadelphia.',b:[
 ['photos',[['prezent-articulate-2','From Prezent’s 2026 look-back video'],['prezent-articulate','The room during a session. Photo: Prezent']]]]},
{n:'Built to scale',c:'amber',h:'Built to hold more *formats*',p:'A shared set of tokens, components and patterns keeps the builder and the editor consistent. The simpler structure leaves room for more formats.',b:[
 ['one',{img:'prezent-formats',fit:1,alt:'One prompt box with tabs for presentation, poster, literature review, brochure, diagram and flowchart',m:[['One prompt box, for every format',3,48],['Formats sit side by side',3,33]]},'One shared flow'],
 ['cells4',[['Foundations','Colour, type, spacing and tokens.'],['Components','Reusable buttons, inputs, controls and patterns.'],['Variants and states','Default, active, disabled and loading.'],['Responsive layout','Grid, breakpoints and layout rules.']]],
 ['sw',[['#043561','Navy'],['#01213C','Deep navy'],['#ECF6FD','Tint'],['#F3F7FC','Mist'],['#D5D7DA','Border'],['#CDD7DF','Disabled']]]]},
{n:'Dark theme',c:'deep',h:'Also in *dark*',p:'The same tokens carry the whole editor into a dark theme.',b:[['split','t-dark','t-light','Dark','Light']]},
{n:'What comes next',c:'cream',h:'What comes *next*',p:'Life sciences teams asked for more than presentations. The same pattern now makes other formats too. Here is a glimpse, from Prezent’s public site.',b:[
 ['strip',[['fm-poster','Poster'],['fm-review','Literature review'],['fm-brochure','Brochure'],['fm-diagram','Diagram'],['fm-flow','Flowchart'],['fm-doc','Document'],['fm-info','Infographic']],'pic','Other formats made in the same builder'],
 ['cols',[['More formats','Videos and interactive apps.'],['Personal to a group','Fingerprints for a whole leadership team or review committee.'],['Less repeat work','Reusable agents for decks people make every quarter or month.']]]]},
{n:'Reflection',c:'night',h:'What worked, and what did *not*',p:'Not every idea made it. These are the ones I pushed for, and what happened next.',b:[
 ['table',['The bet','What happened','What we did next'],[
  ['Storyline before the visuals','Rejected. It added a step','Improved the prompt library'],
  ['A quiz or tidbits while waiting','Dropped. Too much extra effort','Showed the real steps'],
  ['All slides in one scroll','Rejected. Easy to lose your place','One slide, one key'],
  ['Adding a slide between two others','Rejected. Too manual','Ask in the prompt or chat'],
  ['Merging the menu down to six items','Shipped','Hid the names']]],
 ['cells4',[['Watch the workaround','Re-edited prompts and PowerPoint downloads showed us what to build.'],['Fix the count, then the label','We argued about names. Having fewer items mattered more.'],['Show a result first','People give more effort once they see something.'],['What I would do differently','Give more time to the small moments, like micro-interactions and smoother progressive loading. Speed, client needs and engineering time came first.']]]]}];
/* the contents list, the chapter rail and the bar use these plain names; the specific sections sit inside them */
const PARTS={'Overview':['The change','The product'],'Problem':['The problem'],'Research':['What we learned from','What others do'],'Process':['Aligning early'],'Design':['The journey','Before generation','Left nav','Top nav','Storyline','During generation','Right nav','Astrid AI','Viewing slides','When AI gets it wrong','On-slide editing','Better context'],'Testing':['Checked with users'],'Impact':['Impact','Shown in the US'],'Design system':['Built to scale','Dark theme'],'Next steps':['What comes next'],'Reflection':['Reflection']};
for(const c of CH)c.g=Object.keys(PARTS).find(k=>PARTS[k].includes(c.n))||c.n;
/* the trailer sits in the 1 minute version, straight after the cover */
const FILM={prezent:['43','trailer','A 43-second trailer. The old screen fills up with tools, people leave, the menu drops from thirteen items to six, three ideas are marked not shipped, and the new product appears, followed by the results.'],coach:['45','coach-trailer','A 45-second trailer. Someone rehearses alone and is only told to slow down a bit. An expert coach has few free hours, so the coach becomes an AI avatar. It talks, listens to a deck being presented, and gives a review of the session.']};
export const trailer=k=>`<section class="rv9" data-c="night"><h3>Watch it in ${FILM[k][0]} <span class="sc">seconds</span></h3>${BLOCKS(new URL('./',import.meta.url).href).film(FILM[k][1],FILM[k][2])}</section>`;
