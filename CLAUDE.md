# Portfolio rules (prashanthpunja.com)

## How the site is laid out (since 23 Dec 2026)
- `/` is the flight journey: `docs/index.html` + `docs/journey/`. Build it from the preview folder with `python3 tools/build_flight.py <folder>`; do not hand-edit only one of them.
- `/minimal/` is the static (minimal) site: `docs/minimal/index.html`. Everything below that says "static version", "static template" or "the `/` view" means this page.
- `/work/<slug>` and `/life/<album>` open the minimal site through `docs/_redirects`. Never break these; they have been shared.
- The old flight is kept at `/minimal/?flight`.
- Backup of the homepage before the switch: branch `backup/minimal-homepage-2026-12-23`. To go back, restore `docs/index.html` from it and delete `docs/_redirects`.
- Full case studies in the flight design cover all ten cases: Prezent and coaching in `docs/journey/full.js`, the other eight in `docs/journey/cases.js`. `/work/<slug>` still opens the minimal site. When a case study's text changes on the minimal site, update it there too.
- Sound (`docs/journey/sound.js`) is live and always starts off; it plays only after the visitor presses the button (for someone who left it on last time, after their first tap).
- Painted colours in the flight must keep small text at 4.5:1 in their lightest patches, not just on the colour code.
- Hidden cases must be hidden in both places: `HIDE_CASES` in the minimal site and `HIDE` in `docs/journey/data.js`.
- Before pushing a layout change, run the site with `npx wrangler dev` and check `/`, `/minimal/` and `/work/prezent`.

Standing rules from Prashanth. Follow them on every change.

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
- Desktop header: at the top of the page show only the logo tile (its own rounded edge, no pill behind it). After the hero banner scrolls past, the pill appears with the name, and the logo drops its own edge inside it. One boundary at a time, never a tile inside a pill.
- Nav pill holds Work, About and Contact only (in that order); Résumé is not in the nav. The action pill holds only the single gold "Interactive portfolio" chip.
- Never leave the name showing on the landing view, and never put Résumé in the action pill or the nav.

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

## Case study overlay
- Every case study opens with a visible Back button at the top-left (the `#csBackTop` control on the `#cs` overlay itself). It must be present on every open, on desktop and narrow widths, and it must never be added inside the case content, because content re-renders can drop it.
- Before pushing a change to the case study overlay, check in a rendered view at 1440 and 390 widths that the Back button is visible at the top of the overlay, including after scrolling down and after opening a second case.
- Every case study has the same frame: header bar (Back, Work/About/Contact, Prev/Next) that steps aside while scrolling and returns when it stops, the section rail on the left below the banner, and Back to top at the bottom left. Never limit any of these to one case.

## Never let an old case study layout come back
- A case study opens two ways: clicking its card, and its direct link (`/work/<slug>`). A direct link renders before the page's rebuild code is listening, so old blocks can survive there. Anything that changes a case study must work both ways.
- Case steps are placed by position in the `PHASES` plan. When a section is added to or removed from a case's `sections`, renumber that case's `PHASES` entry in the same change.
- Before pushing any case study change, run `python3 tools/check_cases.py`. It opens all 11 cases both ways and must print `ok` for every line.

## Sharpness (both sites): nothing may look pixelated
- Before every push that touches pictures, the 3D scenes or a layout, run `python3 tools/check_sharpness.py`. It measures both sites at 2x, desktop and phone, and must end with no `SOFT` line. (`--desktop` or `--phone` runs one half.)
- The 3D picture may drop its resolution only while it is moving, never below 1x, and must be back at the screen's full sharpness (up to 2x) as soon as the scroll rests. Never add a permanent quality drop.
- Every picture needs about twice as many pixels as the size it is shown at, and no more. Aim for that size at the lowest file weight that still looks clean (WebP, quality 76 to 82). Do not fix softness by sending a much larger file; anything over 350 KB needs a reason.
- Never stretch a small original. If the original is too small, flag it to Prashanth, say which picture and what size is needed, and ask him before doing anything else. Only pictures he has been told about go in `tools/known_soft.json`.
