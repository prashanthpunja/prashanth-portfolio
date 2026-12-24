/* AI explorations: side projects on the minimal site only. Same reader and painted pages as the case studies, different story:
   no company and no results to claim. One full-length page each: the problem, how it works (animated, in groups), the look and who it is for,
   who did what, the rules, where it stands. */
import {makeReader} from '../journey/reader.js';
import {addDemos,demoHTML} from '../journey/full.js';
const HERE=new URL('./',import.meta.url).href,B=HERE+'i/',light=c=>c==='cream'||c==='amber',cl=n=>light(n)?'ink':'',I=n=>new URL(B).pathname+n+'.webp';
/* type samples: a few letters of each prototype's own fonts */
document.head.insertAdjacentHTML('beforeend','<style>'+[['ax-playfair','playfair'],['ax-dmsans','dmsans'],['ax-fredoka','fredoka'],['ax-nunito','nunito'],['ax-atkinson','atkinson']].map(f=>`@font-face{font-family:"${f[0]}";src:url(${HERE}t/${f[1]}.woff2) format("woff2");font-display:swap}`).join('')+'</style>');
const ph='390/844';
addDemos({
aiSa1:{ui:'phone',ar:ph,s:[[I('sa1'),'It opens by taking the pressure off',[50,46.3]],[I('sa2'),'First, who are you helping?',[72.7,91.9]],[I('sa3'),'Then, what needs attention?',[72.7,91.9]],[I('sa4'),'“Not sure” is always a fine answer',[72.7,91.9]],[I('sa5'),'The plan, in the order that is safe']]},
aiSa2:{ui:'phone',ar:ph,s:[[I('sa5'),'Every step opens into a checklist',[23.9,48.7]],[I('sa6'),'What to keep, and whom to tell',[51.5,48.7]],[I('sa7'),'Mark it ready, and see what is left']]},
aiBe1:{ui:'phone',ar:ph,s:[[I('be1'),'Tap what would help, right in the picture',[80.5,43.3]],[I('be2'),'A quiet corner, and a door without steps',[54.5,49.8]],[I('be3'),'That is all the setup there is',[50,78.1]],[I('be4'),'Places, with the best fit first']]},
aiBe2:{ui:'phone',ar:ph,s:[[I('be5'),'What the place has, and who confirmed it',[45,66]],[I('be6'),'The words for the call, in English or Hindi',[50,93.3]],[I('be7'),'Saved, with the time and the entrance']]},
aiBe3:{ui:'web',ar:'1600/1000',s:[[I('be8'),'The plan remembers what is left to ask',[53.8,70.7]],[I('be9'),'Asked, so the family can go']]},
aiFs1:{ui:'web',ar:'1280/800',s:[[I('fs1'),'The way in, with the citizens of 2127 below',[50,45.8]],[I('fs2'),'One question, one tap',[53.9,65.6]],[I('fs3'),'Ten worlds to like, from lakes to space',[53.9,74.3]],[I('fs4'),'AI writes a small quest from those choices']]},
aiFs2:{ui:'phone',ar:ph,s:[[I('fs5'),'A job in 2127, with a mission and tools']]}});
let home='Back to all work'; /* the flight says "Back to cabin" */
export const AI=[
{k:'sahaara',n:'Sahaara',col:['deep','cream'],by:'Codex',
 t:'When you lose someone close, what do you do next?',
 dl:[['Made by','Me, with Codex'],['The brief','Fix one public service journey, and make it work. Build What Moves India, 2026'],['Status','Working prototype, made-up data']],
 url:'https://sahaara-after-loss-navigator.prashanthpunjadesign.chatgpt.site/',
 p:'When you lose a parent or someone close, your mind stops working. There is grief, there is anger, and there is a list of things nobody ever explained. Even searching for the right office feels too hard.',
 d:'Sahaara does the thinking for you. Answer five questions, or open a ready-made plan, and get one checklist: what to do, whom to contact and which papers to keep.',
 wk:[['Getting started','Five short questions shape the plan. A family in a hurry can skip them and open a ready-made one.','aiSa1'],['Inside the plan','Phone, papers, bank, insurance, pension, property. Each step says what to keep ready, and can be ticked off.','aiSa2'],['The right doors','Seven official links sit behind the plan, from the death certificate to unclaimed money, so nobody has to search for them.','=sa8']],
 look:{h:'Quiet, for a <span class="sc">heavy week</span>',ld:'The person using this is often a son or daughter who has just lost a parent. So the page stays calm and asks for very little.',c:[['#164536','Deep green'],['#27614E','Leaf'],['#DCE9DF','Mint'],['#D39A00','Gold'],['#FBFCF8','Paper']],f:[['ax-playfair','Playfair Display','One thing at a time'],['ax-dmsans','DM Sans','for the plain words under it']],
  pt:[['Green, not red','No alarms and no countdowns. Nothing on it says hurry.'],['One question on a screen','A big heading and three or four choices, never a full form.'],['Words you would say at home','Short lines that a tired person can follow.']]},
 me:['Which problem to solve. The theme was open, and I chose the days after a death','The person comes first, then the paperwork','One safe next step at a time','A ready-made plan for people who cannot answer questions yet','More care when a child under 18 is involved'],
 ai:['The working site, from the first question to the plan','A plan that changes with the answers','A checklist inside every step, a progress count and a print version'],
 rules:[['Never ask for an OTP','Not a password, a PIN, an Aadhaar or a PAN number either.'],['“Not sure” is an answer','A family can get a plan without knowing every account or policy.'],['Know when to stop','A child, a disputed will or a pushy lender means: pause and get help.'],['Prepare, don’t decide','It never says who inherits, or what a family will get.']],
 o:'A working prototype with made-up data. The local steps and links cover Karnataka today. The next step is the same plan for Delhi and other cities.',
 num:[['5','questions before the plan'],['7','official links behind it'],['0','names, IDs or documents asked for']]},
{k:'belong',n:'Belong',col:['clay','cream'],by:'Claude',
 t:'Will this place work for my child?',
 dl:[['Made by','Me, with Claude'],['The brief','Make a health and wellness app people can use every day. Build Karega India, 2026'],['Status','Second version, made-up places']],
 url:'/lab/belong/',
 p:'Most apps are made for everyone else. When a child needs extra support, the family has to search the same ordinary sites every time, then work out alone what will really suit them.',
 d:'Belong starts from the child’s needs. Schools, activities and everyday places in one app, each showing what it has, who confirmed it and what to ask before the trip.',
 wk:[['Choosing what helps','No forms and no profile. The picture on the first screen is the setup: tap the ramp, the quiet corner or the people.','aiBe1'],['Checking a place','Every fact says where it came from. What nobody knows yet becomes a question to ask on the phone.','aiBe2'],['Planning the day','The plan keeps the time, the entrance and the calls still to make. On a laptop it sits beside the needs.','aiBe3']],
 dr:{h:'First draft, <span class="sc">second draft</span>',ld:'AI made a working first version quickly. It also looked like every other app. I went through it the way I would review a designer’s work, then had it rebuilt.',
  sh:[['v1-home','First version, made with Codex'],['places','Second version, rebuilt with Claude']],
  ls:[['The best idea was hidden','Who had confirmed what was tucked away inside each place’s card.','Now every place says it in the list.'],['It broke its own promise','It said “no child profile”, then “Good morning, Anagha”.','Now there is no name anywhere.'],['One script for every place','It asked about things the place had already confirmed.','Now it asks only what nobody knows yet.'],['One icon for three things','Sports, therapy and hospitals shared the same drawing.','Now there are four needs, each found in the picture.']]},
 look:{h:'Easy, for a <span class="sc">busy parent</span>',ld:'Parents use it, often in a hurry and with a child beside them. It has to be read at a glance.',c:[['#14284B','Navy'],['#1C6A5E','Teal'],['#E9775F','Coral'],['#F6E3B4','Sun'],['#FBF6EA','Cream']],f:[['ax-atkinson','Atkinson Hyperlegible','Know before you go'],['ax-atkinson','the same letters, in one size smaller','drawn for people with low vision']],
  pt:[['Colours from one picture','Everything on the screen is painted from the opening illustration.'],['Letters made to be read','The typeface keeps look-alikes such as 1, l and I apart.'],['Never colour alone','Each fact has a colour, a drawing and words.']]},
 me:['Which problem to solve. The theme was open, and I chose outings for a child who needs extra support','Start from the need, never from a diagnosis','Three levels of trust: the place said it, parents said it, nobody knows yet','Which parts of the first version had to go','No name and no child profile'],
 ai:['Codex built the first working app and the opening picture','Claude rebuilt the screens around that picture','Both wrote the code, I reviewed the result'],
 rules:[['Say who confirmed it','A fact from the place and a fact from a parent never look the same.'],['Admit what is missing','“Nobody has told us yet” is better than a guess.'],['Never label the child','It asks what would help, not what is wrong.'],['Everything in one place','A school, a play hour and a library, found the same way.']],
 o:'A second version you can use from start to end. The places are made up, and no family has used it for a real visit.',
 num:[['4','needs to choose from'],['3','levels of trust for every fact'],['2','languages for the phone call']]},
{k:'futurespark',n:'FutureSpark',col:['amber','deep'],by:'Emergent',
 t:'How do you choose a job you have never heard of?',
 dl:[['Made by','Me, with Emergent'],['The brief','Something for children at Makkala Hubba, the children’s part of BLR Hubba'],['Status','Working prototype, shown here as screens']],
 url:'',
 p:'I grew up knowing a handful of jobs: engineer, doctor, lawyer, whatever the neighbours’ children did. Many of us picked one, then found out years later that it was never ours.',
 d:'FutureSpark starts with what a child likes, shows work they may never have heard of, and ends with a picture of them doing it in the Bengaluru of 2127.',
 wk:[['Finding what they like','An age, then ten worlds to pick from. AI turns those picks into a small quest set in Bengaluru.','aiFs1'],['What they take home','A card with their face in a job of the future, its mission and its tools. It can be saved, printed or shared.','aiFs2']],
 look:{h:'Loud, because <span class="sc">children are</span>',ld:'Made for a noisy festival. It looks like a toy, and every answer is a button worth pressing.',c:[['#FF5E5B','Coral'],['#FFB800','Mango'],['#00C2D1','Teal'],['#9BC53D','Leaf'],['#FF8E3C','Orange'],['#FFF9E6','Cream']],f:[['ax-fredoka','Fredoka','Which worlds spark you?'],['ax-nunito','Nunito','round letters for the small print too']],
  pt:[['Colours that shout back','Coral, mango, teal and leaf, held by thick black outlines.'],['Buttons like toys','They are fat, tilted and have a hard shadow, so they ask to be pushed.'],['One thing on each screen','An eight-year-old never has to wonder where to look.']]},
 me:['Which problem to solve. The theme was open, and I chose jobs nobody has heard of yet','Show what is out there, never tell a child what to become','Start from likes, not from marks','Futures that grow out of real places, like Cubbon Park, Hebbal and Silk Board','End with a picture, because a child remembers a picture'],
 ai:['Emergent built the working app and its four steps','AI writes a new quest from the worlds each child picks','AI paints the picture and names the job'],
 rules:[['Open doors, don’t choose one','It is one future out of many, and a child can spark another.'],['The photo is a choice','A child can skip it and still finish.'],['Tap, don’t type','An eight-year-old should not need a keyboard.'],['Start from home','The future is Bengaluru, not a city from a film.']],
 o:'A working prototype for a children’s festival. Jobs will have changed long before 2127, and that is the point: the list was never short.',
 num:[['10','worlds to pick from'],['4','steps from hello to the future'],['8 to 12','the ages it is made for']]}];
const still1=(n,alt)=>`<figure class="dm sm phone"><div class="dv on fon"><i></i><div><div class="vp" style="aspect-ratio:${ph}"><img src="${I(n)}" alt="${alt}" loading="lazy" style="position:absolute;inset:0;width:100%"></div></div></div><figcaption><span class="cap">${alt}</span></figcaption></figure>`;
const open=(c,g)=>c.url?`<a class="btn${g?' g':''}" href="${c.url}" target="_blank" rel="noopener">Open the prototype ↗</a>`:'';
const wk=w=>`<div class="wk${/^aiBe3|^aiFs1/.test(w[2])?' ww':' wf'}" data-rv><div><h4>${w[0]}</h4><p>${w[1]}</p></div>${w[2][0]==='='?still1(w[2].slice(1),'Official links, checked in August 2026'):demoHTML(w[2],'')}</div>`;
function body(c,nx,i,n){const [a,b]=c.col,b1=a==='amber'?'cream':'amber',nb=nx.col[0],lk=c.look,lc=a==='amber'?'cream':c.dr?'sky':'sky';
return `<section class="rc ${cl(a)}" data-c="${a}"><img src="${B}${c.k}-cover.webp" alt="Screens from ${c.n}"><div class="tx"><p class="k">AI exploration ${i+1} of ${n} · Side project</p><h2>${c.t}</h2><dl>${c.dl.map(d=>`<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('')}</dl>${c.url?`<div class="ac">${open(c)}</div>`:''}</div></section>
<section class="rb ${cl(b1)}" data-c="${b1}"><div><h3>The problem</h3><p>${c.p}</p></div><div><h3>My answer</h3><p>${c.d}</p></div></section>
<section class="fl hw ${cl(b)}" data-c="${b}"><h3>How it <span class="sc">works</span></h3>${c.wk.map(wk).join('')}</section>
${c.dr?`<section class="fl drf" data-c="deep"><h3>${c.dr.h}</h3><p class="ld">${c.dr.ld}</p><div class="drg"><div class="drp">${c.dr.sh.map(m=>`<figure><div><img src="${B}${c.k}-${m[0]}.webp" alt="${m[1]}" loading="lazy"></div><figcaption>${m[1]}</figcaption></figure>`).join('<span class="ar" aria-hidden="true">→</span>')}</div><ol>${c.dr.ls.map(l=>`<li data-rv><b>${l[0]}</b><span>${l[1]}</span><span class="now">${l[2]}</span></li>`).join('')}</ol></div></section>`:''}
<section class="fl look ${cl(lc)}" data-c="${lc}"><h3>${lk.h}</h3><p class="ld">${lk.ld}</p><div class="lkg"><div class="spec" data-rv><p class="a" style="font-family:${lk.f[0][0]}">${lk.f[0][2]}</p><p class="b" style="font-family:${lk.f[1][0]}">${lk.f[1][2]}</p><p class="nmf">${lk.f[0][1]}${lk.f[1][1].length<14?' and '+lk.f[1][1]:''}</p><ul>${lk.c.map(x=>`<li><i style="background:${x[0]}"></i><span>${x[1]}</span></li>`).join('')}</ul></div><dl>${lk.pt.map(x=>`<div data-rv><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div></section>
<section class="fl duo ink" data-c="${a==='amber'?'amber':'cream'}"><h3>Me and <span class="sc">the machine</span></h3><div class="hm"><div><h4>What I decided</h4><ul>${c.me.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>What AI did</h4><ul>${c.ai.map(x=>`<li>${x}</li>`).join('')}</ul></div></div></section>
<section class="rw" data-c="night"><h3>Rules I <span class="sc">set</span></h3><ol>${c.rules.map(o=>`<li><b>${o[0]}</b><span>${o[1]}</span></li>`).join('')}</ol></section>
<section class="rl ${cl(a)}" data-c="${a}"><h3>Where it <span class="sc">stands</span></h3><p class="big">${c.o}</p><div class="nm">${c.num.map(o=>`<div><b>${o[0]}</b><span>${o[1]}</span></div>`).join('')}</div><div class="ac">${open(c)}<button type="button" class="btn${c.url?' g':''}" data-r="back">${home}</button></div></section>
<section class="rn ${cl(nb===a?'cream':nb)}" data-c="${nb===a?'cream':nb}"><button type="button" data-r="next"><span class="k">Next exploration</span><b>${nx.n}</b><span class="g">With ${nx.by} →</span></button><img src="${B}${nx.k}-cover.webp" alt="" loading="lazy"></section>`;}
const R=makeReader({list:AI,body,id:'aireader',css2:new URL('./ai.css'+new URL(import.meta.url).search,import.meta.url).href,w:{back:()=>home,next:'Next exploration',row:(i,n)=>`AI exploration ${i+1} of ${n}`,full:['','','']}});
export const openAI=(k,o={})=>{home=o.home||'Back to all work';return R.open(k,o);},closeAI=R.close,state=R.state;
