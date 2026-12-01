# Motion report: Fieldnote

This is the agent's own output from running MOTION.md on `examples/motion-before.html`; every edit is in `examples/motion-after.html`.

Nothing here was checked in a browser (the run was told not to open one). "Present" in the second table means the code is written to the spec and the inline script passes `node --check`; it does not mean anyone has watched it move.

## Audit, before any change

| # | Detail | Status | What was found |
|---|---|---|---|
| 1 | Skeleton loading | Missing | Inbox shows a centred "Loading…" in an 80px box for 1.2s, then the rows pop in and the box grows. |
| 2 | Shared elements | Missing | Trip thumbnail and trip hero are the same thing; the list is hidden and the detail shown with `display`. |
| 3 | Scroll reveals | Missing | Eleven sections sit below the hero, most made of cards; none reveal. |
| 4 | Morphing icons | Missing | Menu button swaps two SVGs (`#menu-icon-open`, `#menu-icon-close`) with `display`. |
| 5 | Animated accordions | Missing | FAQ answers toggle `display: none/block`. Real buttons with `aria-expanded`, no `aria-controls`. |
| 6 | Stacked toasts | Missing | Toasts are all placed at the same spot, so each hides the last; no enter, exit, limit or pause. |
| 7 | Hover lift | Missing | Trip cards and price cards are clickable and have no hover or focus state. |
| 8 | Typing indicators | Missing | Chat is silent for 1.5s between sending and the reply. |
| 9 | Scroll snapping | Missing | Carousel scrolls freely, buttons jump by 300px, dots never change. |
| 10 | Directional slides | Missing | Wizard steps swap with `display`, and the box changes height between steps. |
| 11 | Layout animations | Missing | Work filter sets `display` on tiles; the grid and everything below jump. |
| 12 | Error shake | Missing | Wrong password shows the word "Error"; no shake, focus, `aria-invalid` or `aria-describedby`. |
| 13 | Drawn checkmarks | Missing | Payment confirmation is a "✓" character that just appears. |
| 14 | Streaming text | Missing | The chat reply lands whole. |
| 15 | 3D tilt | Missing | The member card in the hero is the one featured object; it is static. |
| 16 | Scroll progress | Missing | The article is a long read (14 paragraphs) inside a longer page, with no progress bar. |
| 17 | Ease-out curves | Missing | The only motion is the Saved badge: `transition: transform 600ms linear`. No tokens. |
| 18 | Reduced motion | Missing | No `prefers-reduced-motion` handling anywhere. |

Present 0, Missing 18, Not applicable 0.

## Audit, after the changes

| # | Detail | Status | Where |
|---|---|---|---|
| 1 | Skeleton loading | Present | Inbox |
| 2 | Shared elements | Present | Trips (View Transitions API; cuts instantly without it) |
| 3 | Scroll reveals | Present | Headings, boxes and cards below the first screen |
| 4 | Morphing icons | Present | Menu button |
| 5 | Animated accordions | Present | Questions |
| 6 | Stacked toasts | Present | "Notify me" |
| 7 | Hover lift | Present | Trip cards and price cards only |
| 8 | Typing indicators | Present | Ask Fieldnote |
| 9 | Scroll snapping | Present | From the notebook |
| 10 | Directional slides | Present | Create your account |
| 11 | Layout animations | Present | Work filter |
| 12 | Error shake | Present | Log in |
| 13 | Drawn checkmarks | Present | Upgrade to Field |
| 14 | Streaming text | Present | Ask Fieldnote |
| 15 | 3D tilt | Present | Member card (no glare; that part is optional) |
| 16 | Scroll progress | Present | Article (no "N min left"; optional) |
| 17 | Ease-out curves | Present | Four tokens on `:root`, used everywhere |
| 18 | Reduced motion | Present | One global rule plus overrides, and a `matchMedia` check in the script |

Present 18, Missing 0, Not applicable 0. Written to spec, not watched in a browser.

## Changes

All in `examples/motion-after.html`. No dependency added: the file had no animation utilities, so everything is CSS transitions and keyframes, the Web Animations API, `IntersectionObserver` and the View Transitions API.

1. Skeleton loading: `#inbox-loading` now holds four placeholder rows built from the real `.inbox-row` markup with a shimmer, shown only once loading passes 200ms, and it shares a grid cell with `#inbox-list` so the cross-fade (180ms) cannot change the height. See it: load the page or press Reload in the Inbox.
2. Shared elements: opening a trip gives the thumbnail and `#trip-hero` the same `view-transition-name`, so the thumbnail travels and grows into the hero over 300ms and shrinks back on Back; focus moves to Back and returns to the card. See it: click a trip, then Back.
3. Scroll reveals: headings, boxes and cards that start below the first screen fade in and rise 20px over 350ms, once, with 50ms between items in the same row; they are hidden by a class the script adds, so nothing is hidden without JavaScript. See it: reload at the top and scroll down, then back up (nothing replays).
4. Morphing icons: the three menu strokes rotate and fade into a cross over 220ms; `#menu-icon-close` was removed (its only reference was the swap code this replaces) and `aria-label` now switches between "Menu" and "Close menu". See it: click the menu button twice.
5. Animated accordions: each `.faq-a` is a grid going from `0fr` to `1fr` over 250ms with the chevron turning and the text fading in 60ms later; buttons gained `aria-controls`. See it: open a question, the rows below slide.
6. Stacked toasts: newest in front, older ones 12px back and 5% smaller each, at most three (a fourth pushes the oldest out), 280ms slide-in with overshoot, 150ms exit, and hovering or tabbing into the stack expands it and pauses the timers. See it: press "Notify me" three or four times, then hover the stack.
7. Hover lift: `.trip-card` and `.price-card` rise 3px with a larger shadow faded in on a pseudo-element over 180ms, inside `@media (hover: hover)` and on `:focus-visible`. Work tiles and feature cards are not clickable and were left alone. See it: hover or tab to a trip or a price card.
8. Typing indicators: a bubble with three bouncing dots sits where the reply will land for the whole 1.5s wait (the wait is unchanged), and a hidden status says "Assistant is typing". See it: send a chat message.
9. Scroll snapping: `#carousel` has `scroll-snap-type: x mandatory` and smooth scrolling, Prev and Next move exactly one slide, and the dots follow a passive scroll listener. See it: drag the carousel and let go, or press Next.
10. Directional slides: wizard steps share one grid cell (the box stays at the tallest step's height, the count and buttons stay still); Next brings the new step from the right, Back from the left, 280ms. See it: press Next, then Back.
11. Layout animations: the Work filter uses FLIP, so staying tiles glide 280ms, removed tiles fade and shrink to 0.9 in 150ms, added tiles fade in, and the sections below glide up or down with the grid. See it: press Design, Code, All.
12. Error shake: a wrong password shakes the password input (350ms, fading), turns its border red, refocuses and selects it, sets `aria-invalid` and `aria-describedby`, and the message now says what to do instead of "Error". See it: submit the Log in form with any password except the right one.
13. Drawn checkmarks: the "✓" character is now an SVG whose circle draws in 300ms, then the tick in 250ms, then one pulse, and "Payment sent" fades in after. See it: press "Pay $49".
14. Streaming text: after the wait, the reply replaces the dots in the same bubble and appears word by word in at most one second, the log stays pinned to the bottom unless you scrolled up, and a Stop button shows while a reply is pending. See it: send a chat message; press Stop mid-reply.
15. 3D tilt: `#member-card` sits in a new `.tilt-wrap` with `perspective: 1000px` and tilts up to 10 degrees towards the pointer, settling flat in 400ms on leave; mouse and pen only. See it: move the pointer across the member card.
16. Scroll progress: a 3px bar fixed at the top fills as you read the article (from its top reaching the header to its bottom reaching the bottom of the window), written as `scaleX` by a passive scroll listener. See it: scroll through "Why the best notes are the short ones".
17. Ease-out curves: `--ease-out`, `--ease-in-out`, `--ease-in` and `--ease-spring` are defined once and every transition, keyframe and script animation uses them; the Saved badge went from 600ms linear to 250ms ease-out in, 180ms ease-in out. The only `linear` left is the shimmer loop. See it: press Save.
18. Reduced motion: one global rule shortens every CSS animation and transition, with overrides that stop the shimmer and dots, flatten lifts and the tilt, turn the badge and toasts into 150ms fades and show the checkmark complete; the script checks `matchMedia` before the tilt, shake, reveals, wizard slide, FLIP and view transition. See it: turn on "Reduce motion" in the system settings and repeat any step above.

Also changed, because the instructions ask for keyboard and screen-reader use to be kept: price cards respond to Enter and Space and carry `aria-pressed`; filter buttons carry `aria-pressed`; the wizard moves focus off a button that has just been disabled.

## Where the prompt was unclear

1. **"Keep existing element ids" against detail 4's "if a second icon is left with no job, remove it unless other code refers to it".** The only code that referred to `#menu-icon-close` was the swap handler being replaced. I read that as "no job" and removed it, but a test that looks for that id would disagree.
2. **"Animate only `transform` and `opacity`" against detail 1's "a moving gradient".** A gradient that moves by `background-position` breaks the ground rule. I slid a gradient-filled pseudo-element with `transform` instead. Same detail: "Skip the skeleton if loading takes under 200ms" does not say what the user sees during those 200ms. I chose: the old rows stay on Reload, and an empty box of the right height on first load.
3. **"Offer a way to stop while text is still arriving."** Read literally the Stop button exists for under a second. I show it from send until the reply finishes, and pressing it during the wait removes the dots and cancels the reply. That is a guess, and it sits awkwardly beside "Never leave silence between sending and the reply".
4. **"Show at most three."** It does not say what happens to a fourth: queue it, hide it, or drop the oldest. I drop the oldest with its exit animation.
5. **"Hovering or focusing the stack."** The toasts contain nothing focusable. I gave each toast `tabindex="0"`, which adds tab stops the app did not have.
6. **"Cards and tiles that can be clicked."** `.price-card` is a `div` with a click handler and `tabindex`, so I counted it. `.work-tile` and `.feature-card` look like cards but do nothing, so I left them. "A soft, larger shadow" assumes a resting shadow; these cards have none, so it is simply a shadow appearing.
7. **"Sections and cards below the first screen" and "not for every paragraph of running text".** I had to pick the list: section headings, boxes, cards, tiles, the carousel, the filter row and the article byline. The article paragraphs get nothing, so the longest section on the page has almost no reveal. "Items in the same row" I took as items whose tops match when they enter together.
8. **"The header and footer of the flow stay still."** I took these to be the "Step 1 of 3" line and the Back/Next row.
9. **"Whatever sits below it moves in the same glide."** I animate every following section and the footer with a `transform`. "Added items fade in" gives no duration; I used 250ms.
10. **"Shake only the field."** Field could be the input or the label plus input. I shake the input. "A message that says how to fix it": for a wrong password there is no real fix to state, so it says to check for typos and caps lock.
11. **Detail 17 against details 5 and 7.** 17 says leaving things use ease-in and are quicker than their entrance. 5 gives one curve and one duration for open and close ("200–300ms ease-out"), and 7 says "and back on leave" at the same timing. I followed "When a detail gives its own numbers, those win" and applied the ease-in rule only where no detail overrides it (badge, toast exit, removed tiles, accordion text fade-out).
12. **"These apply to every animation you add or already find."** The existing Saved badge ran 600ms, over the 500ms ceiling, so I retimed it as well as changing its curve. Changing an existing duration may be more than was meant.
13. **"Progress through the article."** Start and end points are not defined. I used top of article at the bottom of the sticky header to bottom of article at the bottom of the window. The bar sits over the top edge of the sticky header.
14. **Detail 2 with the View Transitions API.** A document view transition also cross-fades the whole page for 300ms and freezes input for that time. The spec only talks about the shared element, so I kept the root cross-fade at the same duration instead of fighting it.
15. **"Keep everything usable by keyboard."** The price cards could be focused but not activated before I touched them. I added Enter and Space because I was adding a focus lift to them, but that is a behaviour change outside the 18 details.
16. **"Present: already done to the spec" in the final table.** Nothing tells the agent how to confirm that. In this run no browser was opened, so the second table reports what the code says, not what was seen.
