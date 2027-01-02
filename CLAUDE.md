# Portfolio rules (prashanthpunja.com)

## How the site is laid out (since 23 Dec 2026)
- `/` is the flight journey: `docs/index.html` + `docs/journey/`. Build it from the preview folder with `python3 tools/build_flight.py <folder>`; do not hand-edit only one of them.
- `/minimal/` is the static (minimal) site: `docs/minimal/index.html`. Everything below that says "static version", "static template" or "the `/` view" means this page.
- `/work/<slug>` and `/life/<album>` open the minimal site through `docs/_redirects`. Never break these; they have been shared.
- The old flight is kept at `/minimal/?flight`.
- Backup of the homepage before the switch: branch `backup/minimal-homepage-2026-12-23`. To go back, restore `docs/index.html` from it and delete `docs/_redirects`.
- Case studies are the same on both sites since 24 Dec 2026, drawn from one place: `docs/journey/page.js` (the page), `data.js` (the short story), `full.js` and `cases.js` (the full story). The flight opens them from its seats; the minimal site opens them through `docs/journey/reader.js` inside a shadow root, with `case.css` cut from the flight's own styles by `build_flight.py`. Change them there, never in `docs/minimal/index.html`: the case study text still inside that file is only used for the project cards.
- Backup of the minimal site with its own case studies: branch `backup/minimal-before-new-case-studies-2026-12-24`.
- His phone number appears only in the résumé PDF. Never put it on a page.
- The last screen of the flight is a baggage belt that never stops (`docs/journey/belt.js`), since 24 Dec 2026. Every bag opens something, the belt slows under a pointer and waits while a bag is open. The résumé button and the links above it stay still, and must cover everything that is on the belt, so nobody has to chase a bag. The postcard is `docs/journey/postcard.js`; its pictures load only near the end of the flight.
- The photography museum "Looking out" (since 25 Dec 2026) stands on the clouds outside the window seat's window. The floating museum with the label "Walk-in photo museum" pulls the shade, then the camera goes out through the window and in at the door; scrolling walks through five rooms. It is a side door, never part of the main scroll. Code and files: `docs/museum/` (`museum.js`, `data.js` with the 25 photos, rooms and paths, `lm/` baked light, `geo/`, `ph/` photos, `tx/` signs). `openMus()` in `touch.js` is the window; `openMuseum({door, home, close, list})` is made so the minimal site can use it too. Upright screens have their own path (`KEYS_TALL`) that stops square in front of each photo. The rooms are made with Blender in `tools/museum/` (`bake.sh`, `extbake.py`, then `assets.py`; paths inside point to the work folder). Photos are only his own, without him in them, never one credited to a friend. One exception, his ask on 30 Dec 2026: `eif`, the Eiffel Tower photo that won first place in Insta360's Most Creative category, in the room "From above" with an award stamp beside it (our own stamp, the company name in plain letters, never its logo redrawn; no prize money). It is also in Awards & honours. Its stop on the walk was added in `data.js` by hand, so do not write that file over from `assets.py`. A place that is empty in `texts.py` is not known: ask him, never guess. The photo files are copies from Instagram until he sends the originals.
- Before pushing a change to the flight or the museum run `python3 tools/check_museum.py` (4 minutes); it must end with `ALL GOOD`.
- In the seat map the scroll decides the order. A pointer that only rests on the page must never choose a seat (`glided` in `touch.js`).
- The seat card in the flight shows what the minimal card shows: client and tag, one line on what was solved (`t` in data.js), then three short stats (`st`). Never the project name and the line together (his choice, 31 Dec 2026). Exit row projects keep name and line, they have no stats. Change a stat or title in both places.
- AI Builder stats (his words, 31 Dec 2026): 35% fewer dislikes first, then 80% refine by chat, then +30% new clients. Never "+15% feature adoption". The logo strip has no Pause word and no line under it.
- The postcard front is a close-up of his plane's tail in the sky (`docs/journey/e/tail.webp`), since 27 Dec 2026: he asked why anyone would keep a photo of him. The floating home (`home.webp`, `home-in-the-sky.webp`) is no longer used anywhere.
- Every address in `docs/minimal/index.html` starts with `/`: the page is served from `/minimal/`, `/work/…`, `/life/…` and `/ai/…`, so `files/x.pdf` breaks. The live server answers a missing file with a normal web page, so nothing looks wrong: run `python3 tools/check_links.py`.
- The same three projects are the flight's exit row (since 24 Dec 2026): `EXIT` in `docs/journey/data.js`, three coloured seats behind a curtain after row 10, never a class (business, economy), because a class would rank them. They open the pages below over the flight, and the button says "Back to cabin".
- The passport photo is `docs/journey/e/passport.webp`, printed in ink from his real photo `docs/img/id-photo.jpg`. Do not redraw his face.
- The jet lands on the magazine cover in one straight line, along the way its nose points (`landing()` in `app.js`). It never bends or slides sideways near the page.
- No loader, tag or postcard says where the visitor flies from (since 26 Dec 2026): a guessed city is often wrong, and many visitors are in Bengaluru already. They only say where the flight goes: Bengaluru. Never "Your desk", a detected city, "Impact" or another made-up place.
- Sound never plays unasked. "Hear the captain" on the welcome screen shows only while sound is off; the "Fly with sound" button stays in its corner (he chose this on 25 Dec 2026).
- The captain's two announcements always play to the end, wherever the visitor scrolls. Only the sound button stops them.
- Check flight changes at 820x1180 too: upright tablets use the phone's composition (`#tabcss`, and `size()` in `app.js`).
- The résumé bag has a small red cloth tie with a gold edge on its carry handle (not the trolley bar, never a bow), the way Indian families mark their bags.
- The postcard asks "Where did you fly in from?" and puts that state's stamp on the card (since 27 Dec 2026). The visitor picks; the site never guesses. `docs/journey/stamps.js` draws all 28 states, 8 union territories and "Outside India": flat art in the flight's colours, one landmark each, no maps. Keep every one of them, so nobody is left out. Each stamp brings a design thought (`THOUGHTS` in `postcard.js`): his own lines, never a famous quote.
- The "Not mine" bag shows a different line on each visit (`JOKES` in `belt.js`). Every line is something you would see by opening the bag, and about designers.
- AI explorations (since 24 Dec 2026) on the minimal site: section `#s-ai`, pages `/ai/sahaara`, `/ai/belong`, `/ai/futurespark` (`docs/ai/ai.js`, `ai.css`), drawn by the case study reader (`makeReader`) with their own page order. Each is one full-length page: no short version, no "Read the full case study" button. They are side projects: say "the brief", never "competition" or a client, and claim no results. Their names go in `docs/_redirects` one by one. Each says how long it took (his own numbers, 27 Dec 2026: Sahaara within a week, Belong and FutureSpark up to 10 days, an hour or two a day). Cover facts sit in two even columns. Sahaara is shown as a website inside the page (`sw1`–`sw8`, 1280×800), Belong as a phone app; the covers keep both.
- The seat-belt warning in the flight (`details.js`) counts only the visitor's own scrolling (wheel, touch, keys). The film clock in `loop()` must never go negative: a first frame with an old time set it off on opening the page.
- Never label people in these pages: write what a child needs ("extra support"), not a condition.
- Belong's second version is served from `docs/lab/belong/`. FutureSpark is used by a child with a parent beside them to help (his words, 29 Dec 2026), so its bigger words are not a fault. FutureSpark has no "Open" button until it has a link that does not go to sleep.
- Check the last screen at the true end of the scroll (story time 35), not only at 34.4: the jet is still moving in between.
- Sound (`docs/journey/sound.js`) is live and always starts off; it plays only after the visitor presses the button (for someone who left it on last time, after their first tap).
- Painted colours in the flight must keep small text at 4.5:1 in their lightest patches, not just on the colour code.
- Hidden cases must be hidden in both places: `HIDE_CASES` in the minimal site and `HIDE` in `docs/journey/data.js`.
- Before pushing a layout change, run the site with `npx wrangler dev` and check `/`, `/minimal/` and `/work/prezent`.

Standing rules from Prashanth. Follow them on every change.

## Honest design review (never skip)
- Do not simply agree. Judge every suggestion, piece of feedback and idea from Prashanth as an expert UX and UI designer first.
- If it is right, do it. If it is not, stop before building and tell him: what the problem is, who it hurts (visitor, recruiter, brand), and what to do instead. Then let him decide.
- If part of it is right, do that part and flag the rest. Say so too when an earlier choice, his or Claude's, was wrong.
- Never invent or round up a number, a result or a quote to make something look better.

## Nightly check (every night, between 10 and 11 pm India time)
- A scheduled task runs `sh tools/nightly.sh` on the latest `main`. Since 25 Dec 2026 he wants it short, 5 to 10 minutes: links, addresses, and that every case study and AI page opens. Never run it while he is working on the site; wait and try later. The full checks (museum, sharpness) run before pushes that need them, or with `sh tools/nightly.sh all`.
- Then look at the live site: the last deploy succeeded, the main pages load, and the résumé is a real PDF.
- Fix clear bugs at the root (broken link, missing file, script error, soft picture with a bigger original at hand), rerun the check that failed, commit and push, and confirm the deploy.
- Do not change design, wording, numbers or photos at night. Write those down as suggestions for him.
- Tell him in a few plain lines: what was checked, what was broken, what was fixed, what needs him. If all is well, say so in one line.

## Contrast (never skip)
- Every tag, badge, chip, pill, label or button must meet WCAG AA contrast:
  4.5:1 for normal text, 3:1 for large text (18.5px+, or 14px+ bold).
- Set BOTH background and text colour explicitly on tags, with `!important`
  when the tag sits inside `#cs` or another area with inherited colour rules,
  so a parent style can never repaint the text (example of the bug: the
  "Selected" pill showed dark text on blue).
- After adding or restyling any tag, check it in a rendered screenshot and run
  a contrast check on the computed colours before deploying.
- Coloured pills and badges (e.g. "Chosen", "Final", "Selected") always use
  WHITE text on a dark blue fill (`#2846AE` or darker). Never dark or navy
  text on blue, and never a light-blue or mid-blue fill that fails 4.5:1 on
  black or on a photo. Check the computed colours, not just the look.
- Exception: screens that reproduce a real product's UI (e.g. the Prezent
  design-system buttons) keep the product's real colours.

## Images
- Side-by-side images in a row must have equal heights (photo grids use a
  fixed aspect ratio with object-fit: cover).
- Phone screens in one set share one frame size; long screens scroll inside
  the frame with the bottom button fixed.
- Never upscale low-res screenshots into big frames without telling Prashanth;
  ask for higher-res originals.

## Process
- Commit and push to main automatically after each finished change (no need to ask). The only exception: when he asks for a mockup or preview, show it and do not commit or push until he approves.
- Ask before deleting or rearranging anything substantial.
- Check both versions when content changes, and say if one was left as it is.
- Lastlap finance stays hidden (`HIDE_CASES`) until he says "last lap finance app".

## Header (static version)
- The header shows the monogram alone, without its blue tile: cream (#FFFBF0) over the sky, ink (#16213E) over paper. The tile stays for the favicon and app icon only.
- Nav pill holds Work, About and Contact only (in that order); Résumé is not in the nav. The action pill holds only the single gold "Interactive portfolio" chip.
- Never leave the name showing on the landing view, and never put Résumé in the action pill or the nav.

## Project cards (static version)
- The heading, the 1 to 10 counter, the arrows and one whole card must fit on one screen, from 640 px tall up. The picture gives up height; the words do not shrink.
- The note under each number is two lines at most, at every width. The short versions live in `CW2`; the case studies keep the full sentence.

## Flight sound
- The loud announcement chime (`pa` in `sound.js`) belongs to the captain only: at the welcome and at the Bengaluru landing. Never on the passenger reviews or anywhere else, because a chime heard twice stops being noticed.
- The magazine hand: thumb on the cover, four fingers behind it, arm above the seat pocket. Nothing in the hand may cross the page at any point of the scroll; measure it, do not trust one still.
- Engines are a steady low rumble with a turbine whine on top. Never let hiss swell with the scroll or drift by itself: that sounds like the sea. Scroll speed moves the pitch first, the loudness second.

## Overlays and album panels
- Every overlay (album, lightbox, travel viewer) is a floating panel over a dimmed backdrop. The page stays visible behind it. Never a full-page takeover.
- Static site overlays use the site palette: backdrop rgba(16,24,48,.55) with blur, panel #FBF9F4, radius 22px, shadow 0 30px 70px rgba(42,64,120,.18). Text: kicker #3557C8, title #16213E, body #4A5875. Dark overlay colours belong to the flight view only.
- The close button sits at the panel's top-right edge, on the same line as the kicker. It is never pinned to the viewport corner.
- Overlay text, including photo captions, meets 4.5:1 contrast. Captions sit on a solid scrim.
- Before pushing an overlay change, measure it in a rendered check at 1440 and 390 widths: backdrop visible, panel box and shadow, close button aligned to the panel edge, descriptions and captions visible. Fix the rule, not the symptom. Remove conflicting overrides instead of stacking new ones.

## Design-system conflicts
- If a request would break something outside the change asked for, or go against the design system (palette, shadow tokens, type, spacing, contrast), flag it and ask Prashanth before making the change. Do not decide it alone.

## Static website content
- Nothing travel-related appears on the static website template (the `/` view): no travel album, trip map, country or city counters, travel captions or travel photos.
- Exception: the existing Travel card in the static Off the clock section, and its album, stay as they are. Do not change them.
- A travel section is fine in the interactive flight view (`/?flight`), where Prashanth can explore travel.
- If a change would add travel content there, or an existing travel item is found on the static view, flag it to Prashanth and ask before changing it.

## Case study pages
- Narrower grid since 27 Dec 2026 (his choice). `case.css` and `ai.css` use three units, `--u` (1px), `--vu` (1vw) and `--hu` (1vh), and above 1360px wide they shrink together to 90%, so the page keeps its exact design in the home page's column. Write every new size as `calc(N*var(--u))`, never bare px or vw. At 1360px and below nothing changes.
- His rule: when a grid or width changes, scale the design and never rearrange it. Titles, line breaks and proportions stay as they were. Compare line counts against the live page before showing him. Show layouts as PNG, not PDF.
- The painted background of the flight and the case studies comes from one file, `paper.js`. It paints the paper texture once per size and reuses it; never go back to working out the noise in every frame, which made scrolling stick on his iPad (28 Dec 2026).
- He said no to a "My part" line on the case study's first screen: that screen stays clean, with only the title, Role, Time and Team. Every case study has the "1 min version | Full case study" switch in its bar, and the end slide with its button stays. The full version must hold everything the 1 minute one says. A project too small for two versions (Dashboards; `ONE` in `page.js`) is one page with no switch.
- "What I designed" lists only what the client's users got. How the work was made (the design system built with AI, prototypes, tools) belongs in Process, never in the solution (28 Dec 2026).
- Never put a CSS `drop-shadow` filter on anything that moves in the case studies: iPad Safari can paint its whole square as a white box (28 Dec 2026). Draw the shadow as a shape inside the SVG.
- `case.css` is written by `tools/build_flight.py` from the flight's own `index.html`, so change case study styles there, never only in `case.css`. The flight's page and the minimal site's reader must stay the same.
- AI coach (27 Dec 2026): releases are called Beta, V1 and V2, never 8.0 or 9.0. Its three figures are published by Prezent (2,000+ sessions by the first avatar's coach, 45 of the top 50 biopharma) or counted from the design (3 areas); they are not usage results. Do not animate the real coach's face.
- A chapter that runs just past one screen must fit one screen (his rule, 27 Dec 2026). `fit()` in `page.js` does it on every resize by making only the gaps smaller (`.fit`, `.fit2` in `case.css`); chapters over about 1.3 screens keep flowing.
- Every case study has the same frame on both sites: Back, title, Prev/Next at the top (steps aside while scrolling down, returns on the way up or at rest), chapters down the right edge in the full story.
- A case study opens two ways: from its card, and from its shared link (`/work/<slug>`). Both must work, and Back, Esc and the browser's back button must return to the page behind.
- The old case study layouts must never come back. Before pushing any case study change, run `python3 tools/check_cases.py`; it must print `ok` for every line (20 links, 10 cards).

## Sharpness (both sites): nothing may look pixelated
- Before every push that touches pictures, the 3D scenes or a layout, run `python3 tools/check_sharpness.py`. It measures both sites at 2x, desktop and phone, and must end with no `SOFT` line. (`--desktop` or `--phone` runs one half.)
- The 3D picture may drop its resolution only while it is moving, never below 1x, and must be back at the screen's full sharpness (up to 2x) as soon as the scroll rests. Never add a permanent quality drop.
- Every picture needs about twice as many pixels as the size it is shown at, and no more. Aim for that size at the lowest file weight that still looks clean (WebP, quality 76 to 82). Do not fix softness by sending a much larger file; anything over 350 KB needs a reason.
- Never stretch a small original. If the original is too small, flag it to Prashanth, say which picture and what size is needed, and ask him before doing anything else. Only pictures he has been told about go in `tools/known_soft.json`.

## Since 25 Dec 2026, evening
- Last screen of the flight: the visible links are only Download résumé, Email, LinkedIn and Fly again. Instagram, YouTube and Postcard stay as links for keyboards (`a.kb`), because their bags carry them. Every bag except the résumé (it has its ribbon) has one travel sticker, all in the same navy and cream (`STICK` in `belt.js`).
- Case studies have two clearly separate versions. The cover says "Short version. The full case study is at the end." as plain text, never a link that scrolls. "How it landed" ends the short version. Then one yellow slide, "The full case study", is always there: it says that was the short version, gives the reading time once, has the button "Read the full case study" and lists the chapters (`mid` in `page.js`). Under it a small glimpse of the next project (`.rx`), whose big page (`.rn`) only comes after the full story. Never use "Continue reading": people think they were already in the full case study.
- Framed screens in case studies are really turned in space (`.dv` in the flight's `index.html`), so the dark side reads as the edge of a device. Never put that side on a frame that faces the viewer straight.
- Photography on the minimal site: `/life/photography`, five strips of film, one for each room (down the page on phones), nothing moves, drawn by `docs/museum/museum.js` (`openMuseum({list:true})`), with one button into the museum. The 3D library loads only when someone walks in.
- The museum has its own link, `/museum/` (`docs/museum/index.html`, with `share.jpg` for previews in chats): it opens straight into the walk. The flight and the minimal site show that address while someone is inside.
- The way into the museum (since 25 Dec 2026) is a wingsuit jump from the window seat, seen through the visitor's own eyes: `docs/museum/suit.js` draws only their arms and the PP Air wings with the logo and an altimeter. Never Prashanth's character, never the back of a head: the visitor is the one who flies. The full jump (`FLY`) plays every time someone goes to the museum (since 26 Dec 2026), always with a Skip button at the top right. `SHORT` is used for the way back and by the checks (sessionStorage `ppQuick`).
- Night at the museum follows the visitor's clock, 7 pm to 6 am: the doors are shut, and they choose "Sneak in with a torch" or "Wait for morning". Inside, "Lights off / Lights on" switches at any time. For testing: `/museum/?night`, `?day`. On touch screens the torch finds the photo in front by itself, and follows a finger.
- Museum on a phone (31 Dec 2026): the message inside is "Swipe up to walk" with a moving arrow ("Scroll to walk" on a computer). It stays until the first room, then "Tap a photo to see it big" stays until a photo is opened or the room is over. The morning lasts about 6 seconds; on a phone the view turns left, because the sun rises beside the museum and a narrow screen misses it. After dark it asks torch or morning at every visit.
- The museum ends as soon as the visitor is out in the sky: "Leave the museum" shows at once (the same words wherever they came from; no room name out there), the Back button at the top steps aside, and there is no scroll left over after it.
- The window seat: four albums, each a small pile of prints with its name, the number of photos and an arrow; they change only while pointed at. The museum floats outside the same window (`#mub`, picture `journey/c/mus-out.webp`), bigger than the albums, with the same cream label, "Walk-in photo museum", and no cloud under it; there is no separate button for it and no list of names in the text, and it is never called "live".
- Museum sound: wind only while flying. The plane goes silent once the visitor is through the window (`E.hush` in `sound.js`). A light tone at the entrance, then each room has its own sound; never a steady hiss under everything.
- With reduced motion there is no flight and no walk to the door; at night the question still comes.
- A case study's short version ends with "How it landed". Then one slide says "That was the short version", gives the length of the full one, a button and the chapters, and fits one screen with the next project under it, its whole mockup showing and never cut off (`.rx`, `--rx`). Do not head that slide "The full case study": it has not started yet.
- Whose eyes: where Prashanth talks about himself he can be in the picture; where someone looks at his work, or does something, it is the visitor's own view and he is not in it.
- Dropped ideas for the museum: the light table (25 Dec 2026).
- Minimal site banner (since 26 Dec 2026): facts first, at a glance: role at Prezent.ai, 9.5+ years, earlier companies, city, then "See my work" and "Download résumé". No list of fields: he found it crowded. Clouds never cover the words, and nothing in the banner waits for a scroll to appear.
- Minimal site (since 26 Dec 2026): it reads like a résumé with projects, so little to play with. No postcard form; contact is email and links. Experience is three lines. Menu: Work, AI explorations, About, Beyond design, Contact.
- Museum hang, changed 26 Dec 2026 without a new bake: the glacier is on the end wall of From above, the monk took its place, and Echoes in nature is in Quiet, because a beach on the wall over the beach floor was repetitive. The table `SW` in `museum.js` maps the baked frames to the new pictures and labels; after a new bake with `tools/museum/assets.py`, put the change in `texts.py` and remove `SW`.
- Minimal site, 26 Dec 2026: Experience and Education are one section (`#s-exp`), same rows. The rock under the house is stone grey on purpose (he found the orange one too loud); the shoes stay plain white, no logo.
- Minimal site order (he asked, 26 Dec 2026): work, AI, experience and education, skills, postcards, then who am I, KGF to Bengaluru and life outside design together, then contact. "Postcards" is now "Kind words" (27 Dec 2026): twelve quotes as plain notes on the ink blue of his portrait (`#1848B8`), four columns, no dragging, no buttons, on phones they swipe sideways. He wants nearly all the quotes kept, never cut to a few.
- Minimal case studies (approved 26 Dec 2026): no carousel. The first four are cards two by two (`.cw-grid`), the other six are rows with a small thumbnail (`.cw-list`), so all ten show without clicking. The page has one ending: the question in the sky footer holds the contact links (`#s-contact` is inside `#sFoot`). No separate contact section, no "Let's connect", no "Back to top" button (the corner arrow does it).
- Do not describe him with "turning complex into simple" or "worth simplifying" on either site: he finds it tired (26 Dec 2026). The flight opens with plain facts: Principal UX Designer; 9.5 years, based in Bengaluru; B2B SaaS, B2C, Enterprise.
- Minimal case study order (his, 26 Dec 2026): prezent, coach, supply, credit, dairy, iot, farm, energy, fitness, dash. Set in two places: `CASE_FIRST` fallback in `docs/minimal/index.html` and `ORDER` in the flight's `reader.js`. The flight keeps its seat order.
- The chapter line at the right of a full case study (`#rdr`) must show in all ten. It once depended on a route or stamp drawing being in the case, so several had none (fixed 26 Dec 2026 in `page.js`).
- AI Builder was shortened again on 30 Dec 2026 (evening), after he went through it section by section: 17 sections instead of 25. Order: what the product is, problem, research, information architecture (`ia` in `story.js`, redrawn from his Figma file; the dashed storyline step did not ship), aligning early with AI prototypes, design system, one rule for every step, three numbered decisions (the first opens with the main screen before and after), ideas that did not ship, when AI gets it wrong, user check, second release, impact with the other formats, reflection. The long version is in git at 4ebd10d. The design system is drawn in code (`dsys` in `story.js`), and a person's quote at the end is a speech bubble (`quote` there, class `fbk`). Prezent's new design uses Inter; the old one used Lato.
- AI Builder and AI coach were replaced on 30 Dec 2026, on his word, by the redesign versions. The words are in `story.js` (AI Builder) and `coach.js` (coach); the drawings are in `diag.js` and `coachdiag.js`; the blocks both share are at the top of `story.js`. Their styles hold only inside `.rz` sections, so the other eight keep their look. Each has a silent video in its 1 minute version (`film:true` in `data.js`). The old versions are not in the site any more; they are saved in a private artifact, "Old case studies", and in git at `5cce9d9`.
- In these two: chapter names in the rail are plain words (Overview, Problem, Research...); the story ends on Reflection, and the dark theme sits beside the design system. Customer savings (OncoHost, Workday, Cold Chain, Cisco) are back in Impact on his word (30 Dec 2026), smaller than his own design results and with a line saying they are for the whole product, as published by Prezent. The Matomo rows are real but the numbers are hidden. The overnight service is told only as "Why it started" in The product, never as this project's problem. Client names inside screens are blurred. The coach's timeline notes are examples and say so.
- Both Prezent case studies were updated again on 31 Dec 2026, after he reviewed them row by row. AI Builder: his real FigJam map is shown (`real` in `story.js`, `ia-map.webp`), on-slide editing and MCP connectors belong to the main release, V2 means the other formats, and Impact has an adoption card with no number (he chose no numbers). AI coach: 13 sections instead of 19; the design system is not mentioned; the screens in Decision 1 follow the real order (landing page, pick a coach, choose an audience); the profile screens sit in "Make your own coach"; the coach pop-up card is removed and must not come back.
- Number dots on screens: navy when they explain a feature, red only on an old screen where they point at a problem (`.bad`, set for pictures named `o-...`).
- Words he wants used: "conversational AI" in the coach's title, with "voice AI" and "AI avatar" in its text; "GenAI" at the start of AI Builder, not in its card title.
- Client content in Prezent screens (his rule, 31 Dec 2026): no client name and no client slide may be readable in any picture or video, also in thumbnails and in files no page uses. Blur it. The logo strip is fine. He may replace the blurred parts with sample data later. The AI Builder video is made from the blurred pictures too.
- New class names for a case study must be checked in the flight too: it shares one page with the case studies, and names such as `.pn`, `.tl` and `.q` were already taken there (30 Dec 2026).
- Opening paragraphs of chapters keep one line length everywhere, about 70 characters. If one is long, cut the words to three lines; never widen one paragraph.
- The career screen in the flight names his industries in the line under the heading, not as a list.
- Minimal banner since 27 Dec 2026 (his choice): plain paper, no sky or clouds, his real portrait printed in blue dots (`docs/cs/portrait-dots.webp`), which clears to the photo (`portrait-photo.webp`) on hover or tap. No "I love" bubble. His name is small and the big line is "I design for people on their busiest day." (his choice; never name particular kinds of users there, it made his work look narrow). The Interactive portfolio button carries his plane, side on, with no box behind it (`docs/cs/jet-mini.webp`; its whites are a little deeper so it holds on cream). The portrait comes from his 720 px LinkedIn picture; redo both files when he sends the original.
- Minimal site, process and skills (27 Dec 2026): two different things, never mixed. Skills, tools and industries stand still, side by side in one table right after Experience and Education (`.tk3`); never a moving line, because people want to read them together. The process is its own section after that: eight numbered steps in the words of the flight's checklist, and the line "It’s not a fixed process. The time I have and what the project needs decide which steps I take, and how deep I go."
- Minimal site carries no flight words or flight pictures (27 Dec 2026), because people come there for quick facts. The exception is anything that leads to the flight, such as the Interactive portfolio button or a notice about it: flight words and the plane are fine there. Case study pages and their thumbnails stay as they are.
- Flight order (his, 27 Dec 2026): hello, welcome, "Today's route", my career flown, my process, AI, case studies and AI side projects, partners issue, meal, window, reviews, passport, belt. "The view so far" is gone. The scenes still live on scene time `t`; the order comes from the story clock `s` in `app.js` (`clk`, `inv`). KEYS, GAPS, BG and PACE are in `s`; words, stops and `data-fly` are in `t`.
- The plane never stands still while someone scrolls between welcome, route, career and the cockpit, and it glides level on to the magazine cover: no circle (he asked).
- Minimal About (27 Dec 2026): "Where I’m from" is a small row of three places inside About, not a section of its own. No summary line beside its title (he took it out).
- Minimal footer (his pick, 27 Dec 2026): contact on cream, email as plain text with a copy icon (never a filled button), then a slim blue strip with his plane landed, wheels down (`docs/cs/jet-landed.webp`), one white cloud inside the blue (he disliked a pale blue one, and white disappears on cream, so no cloud crosses the edge) and an outlined "Interactive portfolio" button to `/` (same name as the top button; "The full one is a flight" was unclear to him). Banner: greeting and name both Inter, the big line and the role both Cormorant.
- In that footer the plane rolls in from the left as the last bit of the page is scrolled and brakes to a stop with its nose near the centre (his idea, 27 Dec 2026). Scroll sets the distance, easing keeps it smooth; with reduced motion it is simply parked.
- Minimal landing page: content rises into place tied to the scroll, like the case studies (`rise()`), since 27 Dec 2026. New blocks must be added to its list `Q`. The first screen and the end of the page are always complete.
- Flight reviews (27 Dec 2026): Sachin Kamath of Prezent comes first, because it is his current company. No note on the meal tray: he decided against it.
- Minimal process steps fill with blue one by one as they are scrolled past (never only the last one filled).
- The fin of the plane has no hinge line (it looked like a crack) and goes down into the body. `docs/cs/jet-landed.webp`, `jet-mini.webp` and `e/jet.webp` match.
- Minimal skills never name a tool: tools have their own column.
- Flight: the plane always moves nose first (27 Dec 2026). After the towers it leaves on the right and comes in again from the left, and the cockpit window opens in the middle. Never let it slide backwards.
- Flight, out of the cabin: every cabin seat turns into the aircraft's own seat on the way up (`morph` in `objects.js`), and the clouds are there from the moment the sky shows. Never dissolve between two sets of seats that do not line up.
- Flight welcome says only "Welcome aboard. Sit back, scroll and enjoy the flight." The next frame, "Today's route", names the six main stops with one line each. The stops are plain text, never links (a jump there spoils the flow, he said); only "See the full route map" can be pressed.
- Minimal order (27 Dec 2026): banner, brands, case studies, AI explorations, experience and education, skills/tools/industries, kind words, process, about, life, contact. AI explorations keeps its three big cards, because it is new and must not look like the smaller project rows, on a soft sand band: no dark background. The blue band of the quotes is the only strong colour before the footer.
- Minimal site grid: every section, cards included, starts and ends on the same two edges: `calc(min(1360px,100%) - 2*clamp(20px,5.6vw,92px))`. Nothing breaks out of it except full-width colour bands and the brand line.
- Kind words on the minimal site (27 Dec 2026): from 821px up, about 60% shows, the rest sits behind a soft blur with "Show all 12" on it, so the section fits one screen. On phones the notes swipe sideways, all of them.
- Minimal Beyond design cards (his yes, 27 Dec 2026): built like the case study cards, straight, one soft shadow, photo to the edges. No tilt, no second sheet behind.
- Minimal page audit (his yes, 27 Dec 2026): one small set of text sizes (60 banner, 46 section, 30 part, 24 card, 20 quote; Inter 18, 16, 14), so use these and add no new ones. No small label that repeats its heading. Quotes: all notes white, one note per person (10 notes, every word kept). Menu has Experience. The press row is "My work in the news" because the articles are about products he designed, not about him. Beyond design is short rows on phones. No up arrow on phones. Photography line is in his words: being in the moment and seeing the world differently, not a list of what is in the album.
- Minimal banner facts (27 Dec 2026): Experience, Products ("B2B SaaS, B2C, Enterprise", capital E, he has B2C experience too), Earlier, Based in. No dividers.
- Minimal How I work (his choice, 27 Dec 2026): three groups, Understand, Decide, Test and improve, with no numbers and no line. A numbered line looked as if he always does every step in order; he skips steps when the project allows. This replaces the numbered steps that filled on scroll.
- Minimal About (his choice): introduction in large serif, then the three places in three columns. The words about KGF, Mangaluru and Bengaluru stay exactly as they are.
- Minimal footer strip (27 Dec 2026): text sits next to the button, not far left. Line: "Take a seat, and I'll fly you through my work." "I'm the captain" was unclear with nothing before it. The plane rolls gently with the scroll over a short distance: forward going down, back going up (his choice). The sentence is on one line where it fits.
- Flight, cockpit to top view (27 Dec 2026): he saw jumps, because walls, cockpit, nose, floor and shadows all changed within a third of a screen. Now there are two slow cross-fades (`SHELL`, then `SEATS`), fine-grained and exact opposites pixel by pixel (`u.*.f`), with shadows fading the same way, and the cabin floor and seats end in the aircraft's own matrices before they swap. Never put halftone dissolves or show/hide switches back into this move, and keep its scroll long (PACE 13.15 to 17.4).
- Minimal banner greeting is blue #1848B8, like the portrait (27 Dec 2026). Not amber: too faint on cream.
- Reels in the glass dome (30 Dec 2026, his choice of two ideas): `docs/dome/dome.js` (own folder, `build_flight.py` does not touch it) opens over the flight from "Watch my reels" in the Travel card and "Watch the big events" in the Design & art events card. There is no button beside the window: he took it off the same day because it pulled the eye away from the photo links. Three sets, Creative first (his choice, he is in a creative field), then Places, Big events. The clips in `docs/dome/m/` are short silent highlights of his own Instagram reels, 480 px wide, none older than about 4 years (Expo 2020 Dubai stays because he named it). It is the Paralympics, not the Olympics. Four reels, not all, have a very small "With music on Instagram" link (`IG` in dome.js), as he asked. Flight only, never on the minimal site. Esc, "Back to your seat" and the browser's Back all return to the same place in the flight. In `ck_det` the button's class is `dmb`, because `rl` belongs to the case studies.
- AI Builder, "What AI Builder is" (2 Jan 2027): one heading only. Why it started, Who we designed for and Who uses Prezent are rows under it, a small label at the left and the answer at the right (`rowfacts` in `story.js`, `.fq`). Never stack a smaller heading and a paragraph under a chapter heading: it looks like a second, weaker chapter.
- The flight's preview folder (`ck_det`) was lost with its workspace on 2 Jan 2027. Until it is rebuilt from `docs/`, edit `docs/index.html` and `docs/journey/` directly, and put every case study style in both `docs/index.html` and `docs/journey/case.css`. Do not run `build_flight.py` from an old folder.
