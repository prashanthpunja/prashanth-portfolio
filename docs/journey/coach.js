/* The coaching story, chapter by chapter. Edit the words here. Facts come from the live case study, the coaching whiteboard and Prezent's public pages.
   [brackets] show as "To confirm" */
export const CH=[
{n:'At a glance',c:'deep',h:'The coach, at a *glance*',p:'Prezent’s expert coaches can only be in one meeting at a time. So we made AI avatars of them. You talk to the coach, or present your deck while it listens. Then you get a review that points to the exact minute.',b:[
 ['facts',[['Role','Principal UX Designer'],['Team','Me, 2 designers and 2 product managers'],['Timeline','2025 onwards. Beta with enterprise customers'],['Tools','Figma, Figma Make, Lovable']]],
 ['one',{img:'coach-interact',alt:'A live session with the coach on video, and the transcript in a pane at the right',m:[['An AI avatar of a real coach',36,68],['The transcript, written as you talk',70.8,27],['You can type instead of speaking',70.8,92]]},'A live session']]},
{n:'The idea',c:'clay',h:'A coach you can rehearse with any *time*',p:'It started with a meeting. Prezent’s founder met Tom McCarthy, an expert coach, and they saw a gap: most people never get to sit with someone like him. An avatar could give them that access, from any part of the world.',b:[
 ['steps',[['pick','Pick a coach','An avatar of a real expert, or Astrid'],['mode','Choose a mode','Interact to talk, or Practice to present'],['deck','Bring your deck','From Prezent, or your own file'],['stage','Present','The coach listens until you stop'],['notes','Read the review','Each note sits on its minute']]],
 ['sub','The coaches people can pick'],
 ['cells4',[['Tom McCarthy','Performance coach and author. More than 2,000 training sessions.'],['Rajat Mishra','Co-founder and CEO of Prezent. Storytelling and delivery.'],['Vikram Venugopal','Led strategy and commercial work at large pharma companies.'],['Astrid','Prezent’s own AI assistant, and the default coach.']]]]},
{n:'The problem',c:'night',h:'Coaching people loved, and couldn’t *scale*',p:'Prezent already ran workshops and one-to-one sessions with expert coaches. People loved them. But a coach has only so many hours.',b:[
 ['week','One coach’s week','Everyone who has a talk to give'],
 ['four',[['hours','Hard to book','Coaches have limited hours, so mostly senior people got one.'],['late','Late and vague','Notes came after the meeting, and did not say which minute went wrong.'],['apart','Two separate places','People fixed slides in one tool, and practised somewhere else.'],['seen','It feels exposed','Senior people do not want colleagues to watch them practise.']]]]},
{n:'The real question',c:'amber',h:'“Slow down.” But at which *minute?*',p:'This is the heart of the project. Good advice is hard to use when you do not know where it belongs.',b:[
 ['vague','Slow down a bit']]},
{n:'What people practise',c:'cream',h:'What people come to *practise*',p:'The live workshops already covered many real situations. The avatar had to help with the same ones, and the review had to cover the whole talk.',b:[
 ['inout',['Sales pitches','Executive briefings','Customer meetings'],['The coach','listens to the whole talk'],['Design','Content','Delivery']],
 ['cols',[['What the workshops cover','Handling objections, resolving conflict, negotiation and accountability talks.'],['What the review covers','The slides, the words, and how you come across.'],['How we learned it','Talking to customers, testing it inside the company, and listening to users.']]]]},
{n:'Three releases',c:'deep',h:'One big idea, in three *releases*',p:'With the product managers, we split the requirements into beta, V1 and V2, so the first version could ship sooner.',b:[
 ['stair',[['Beta','Practise, and get a report',['Present a deck, with speaker notes','Insights report and downloads','Pick a coach and an audience','Session history and privacy settings']],['V1','Talk to the coach, live',['A real conversation, with a transcript','The coach and your camera beside the slides']],['V2','Make your own coach',['Your photo, voice and expertise','A library to edit, hide or delete avatars']]]],
 ['p','This was a new product, built from zero. So we started with the smaller feature, learned how people used it, and then built the bigger one.']]},
{n:'The journey',c:'cream',h:'The journey at a *glance*',p:'Pick a step to go straight to it.',b:[
 ['map',[['Set up','Before you start',''],['Interact','Interact',''],['Practice','Practice',''],['Insights','Insights',''],['Your own avatar','Create your avatar','v2']]]]},
{n:'Before you start',c:'amber',h:'Set up where people are already *looking*',p:'Coach, mode and audience sit right above the coach’s video, each with a short tooltip.',b:[
 ['one',{img:'coach-audience',alt:'The coach’s video with mode, coach and audience above it, and a list of audiences at the right',m:[['Mode, coach and audience, above the video',41,22.5],['Who you will present to',97,37],['How that person likes to hear things',97,78]]},'Choosing an audience'],
 ['p','The audience matters. The insights change to match how that person likes to receive information.'],
 ['shots',[{img:'coach-welcome',ar:'16/10',alt:'The welcome screen, with three things the coach offers and a Get Started button',cap:'A short welcome',t:'What the coach does, and that only you can see it.'},{img:'coach-select-coach',ar:'16/10',alt:'The list of coaches, each with what they are good at',cap:'Pick a coach',t:'By what they are good at, not only by name.'},{img:'coach-metrics',ar:'16/10',alt:'A profile page with sessions completed, total time and average length',cap:'See your progress',t:'Sessions, total time and average length.'}]]]},
{n:'Interact',c:'clay',h:'Interact: talk it through with the *coach*',p:'The coach greets you and asks what you are preparing for, such as a board presentation, an investor pitch or a team meeting. When the session ends you can download the transcript.',b:[
 ['demo','coachInt'],
 ['sub','The avatar that talked too much'],
 ['p','Early avatars spoke for too long. Worse, when people paused to think, the avatar took the silence as goodbye and ended the call.'],
 ['turns',[['What went wrong',[['ai','Coach talks',46],['me','You',14],['ps','You pause to think',22],['end','Call ended',18]],'A pause was read as the end.'],['What people needed',[['ai','Coach asks',18],['me','You',24],['ps','You pause to think',22],['me','You go on',20],['ai','Coach',16]],'A coach waits. Thinking time is part of practice.']]],
 ['p','We found this by talking to customers, testing it ourselves and listening to users. So we made the coach’s replies short and to the point, like a real conversation, and moved the long detail into the report.']]},
{n:'Practice',c:'deep',h:'Practice: present, while the coach *listens*',p:'Pick a deck from Prezent or upload one, and present it slide by slide. The slides stay large. The coach stays small and quiet at the side, so it feels like presenting, not like a video call.',b:[
 ['one',{img:'coach-practice-live',alt:'A deck being presented, with the coach in listening mode at the right',m:[['Your slide gets the room',28,60],['The coach listens, and does not interrupt',84,63],['Minutes left, always in view',24,93.5]]},'Presenting to the coach'],
 ['walk','From picking a deck to getting the review','The review starts as soon as you stop. While it is being made, the screen names each step it is working on.','coachPr']]},
{n:'Insights',c:'amber',h:'Now every note has a *minute*',p:'This is the answer to “slow down a bit”. You play the session back, and each note takes you to the moment it is about.',b:[
 ['pins',[['2:10','Slow down here','Delivery',7],['11:40','Say the number first','Content',39],['21:05','Too much text on this slide','Design',70]]],
 ['pair',{img:'coach-insights-overall',alt:'The overall insights, with the session audio and a list of the main notes',m:[['Play the session back',26,35],['The main things to fix',26,64]]},{img:'coach-insights-detail',alt:'The detailed insights, with the tone section open and its actions listed',m:[['One area at a time, such as tone',26.5,30],['Actions, not a score',26.5,54]]},'If a slide is the problem, it can be redesigned in Prezent.',['First, the headline','Then, the detail']]]},
{n:'Reviews',c:'clay',h:'What the reviews *changed*',p:'Each review round with the product managers ended in a clear decision. These two changed how the product feels.',b:[
 ['fixes',[['end','End is blue, not red','Red looked like a warning. Ending a rehearsal is not an error.'],['tr','The transcript opens beside the coach','It used to switch the whole layout. Now the coach stays where they were.']]],
 ['cells4',[['Audio first','The beta plays the session back as audio. Video is a bigger step, so it waits for a later release.'],['One summary','It replaced “done well” and “development areas”, so there is one list to work on.'],['Nothing lost by accident','A prompt if you leave without saving the report.'],['The one I pushed for','Presenting a deck, in the beta itself. So people get feedback on their slides too, and can fix them in AI Builder.']]]]},
{n:'Private practice',c:'night',h:'Practice stays *private*',p:'Nobody rehearses honestly if they think a colleague may watch it. So people choose what is kept, and the screen always tells the truth about it.',b:[
 ['keep','The session ends',[['Auto save is on',['It stays in your history','The report, transcript and recording can be downloaded']],['Auto delete is on',['The transcript is removed','History says “Transcript deleted”','No download buttons, because nothing is kept']]]],
 ['learn','People need to see and control what is stored before they will rehearse openly.']]},
{n:'Create your avatar',c:'cream',h:'Make your own *coach*',tag:'Third release',p:'V2 lets people turn themselves, or a leader in their company, into a coach. The flow has six short steps, and always shows where you are.',b:[
 ['one',{img:'coach-av-photo',alt:'The photo step, with a face outline over the camera and tips at the right',m:[['Six steps, one at a time',96,16.5],['An outline for the face',26.5,58],['Tips you can follow while you pose',62.5,45]]},'Step 1, the photo'],
 ['walk','Then the voice, and what they know','People read a short script aloud, choose what the coach is good at, and add files it should know. Sliders set how it behaves, so nobody has to write a prompt.','coachAv'],
 ['sub','Who can use your avatar'],
 ['p','A face and a voice are personal. So the plan for V2 asks people to confirm they have the right to use the voice, and lets them choose who sees the avatar.'],
 ['four',[['lock','Private','Only you.'],['team','Team','The people in your Prezent team.'],['firm','Company','Everyone in your organisation.'],['globe','Public','Anyone who uses Prezent.']]]]},
{n:'Next version',c:'deep',h:'Trying the next version as a *prototype*',p:'For the next version we explored a page for each coach, and a guided rehearsal. They were working AI prototypes in Lovable and Figma Make, so stakeholders could click through before we committed to Figma.',b:[
 ['demo','coachX'],
 ['learn','Working prototypes settle debates about a flow faster than static screens.']]},
{n:'Beta',c:'amber',h:'With real customers, and on a *stage*',p:'The beta went to enterprise customers. They loved having an expert whenever it suited them.',b:[
 ['photos',[['coach-offsite','At Prezent’s company offsite, our product manager showed the coach live, in front of all the employees']]],
 ['p','The clearest feedback was that the coach talked too much, for too long. Shorter replies came from that.']]},
{n:'Result',c:'night',h:'An expert, on *call*',p:'Most AI tools write the presentation. This one helps you deliver it. I have no usage numbers to share, so these are facts about the coach and the platform.',b:[
 ['proof',[['The expert','2,000+','training sessions given by the coach behind the first avatar, with clients like Cisco, Microsoft and Salesforce.'],['The review','3','areas in every report: design, content and delivery.',[3,3]],['The reach','45 of 50','top biopharma companies trust Prezent, the platform the coach lives in.',[45,50]]]],
 ['note','The coach’s sessions and clients, and the biopharma figure, are as published by Prezent on prezent.ai and PR Newswire.']]},
{n:'What comes next',c:'cream',h:'What comes *next*',b:[
 ['four',[['body','Body language','Fidgeting or raised eyebrows, in online and in-person meetings.'],['film','Video in the review','After the audio-only beta.'],['pdf','A branded transcript','A PDF that matches the insights report.'],['team','A shared library','Avatars that a whole team can use.']]]]},
{n:'Reflection',c:'deep',h:'What was hard, and what I *learned*',b:[
 ['table',['What was hard','What we did','What I learned'],[
  ['Feedback that was not generic','Pinned each note to its minute, with an action','People trust a timestamp far more than a score'],
  ['Private, but useful to come back to','Auto save and auto delete, in plain view','Control comes before honest practice'],
  ['A fast beta, with bigger features waiting','Three releases, agreed early','Working prototypes settle debates faster than static screens'],
  ['An avatar that ended calls','Short replies, with the detail in the report','A pause to think is not the end of a talk']]],
 ['p','What I would do differently: spend more time on micro-interactions, and on loading that shows progress step by step. At the start, speed, what clients expected and engineering time came first.']]}];
/* the contents list, the chapter rail and the bar use these plain names; the specific sections sit inside them */
const PARTS={'Overview':['At a glance','The idea'],'Problem':['The problem','The real question'],'Research':['What people practise'],'Process':['Three releases'],'Design':['The journey','Before you start','Interact','Practice','Insights','Reviews','Private practice','Create your avatar','Next version'],'Testing':['Beta'],'Impact':['Result'],'Next steps':['What comes next'],'Reflection':['Reflection']};
for(const c of CH)c.g=Object.keys(PARTS).find(k=>PARTS[k].includes(c.n))||c.n;
