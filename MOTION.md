# The motion prompt

Paste everything below the line into Claude Code (or any coding agent) at the root of your project.

---

You are adding motion to this app's interface. Motion here means 18 specific details, listed below, each with a spec. Keep every feature, every piece of real content and the page structure. Do not add sections, pages or features. The small pieces a detail names (a typing bubble, a stop button, a progress bar, a skeleton) are part of that detail and are fine to add, and an error message may be reworded so it says how to fix the problem. Use the stack, components and animation utilities this project already has.

## Step 1: Audit

Read the UI code. Do not edit anything yet. Print one table with a row for each of the 18 details below, and one of:

- **Present**: already done to the spec.
- **Missing**: the situation exists in this app but the detail is not there, or not to spec.
- **Not applicable**: the situation does not exist in this app (for example, no chat, so no typing indicator). Say in a few words what is absent.

Do not invent a situation to make a detail applicable.

## Step 2: The ground rules

These apply to every animation you add or already find:

- Animate only `transform` and `opacity`, plus `clip-path` or `stroke-dashoffset` where a detail names them. Never animate `width`, `height`, `top`, `left` or `margin` directly. Where a detail needs a size change (an accordion, a reflowing grid), use the technique that detail gives; that technique is allowed. To change a shadow, fade the opacity of a pseudo-element that carries the larger shadow, do not animate `box-shadow`.
- Default durations: 120–200ms for feedback on a press or hover, 200–350ms for something entering or moving, and no single move above 500ms. When a detail gives its own numbers, those win. Loops (a shimmer, typing dots) and sequences made of several parts are measured per part, not in total.
- Parts of a detail marked optional may be skipped.
- Motion that responds to the user starts within one frame of the input.
- Reuse the project's existing animation library or utilities. Add a dependency only if nothing in the project can do the job, and say so in the report.
- Do not add motion that is not on this list. No parallax, no looping decoration, no page-load fanfare.

## Step 3: Add what is missing

Fix every **Missing** item in numerical order, to its spec. Do number 18 last and check it against everything you added. Keep existing element ids, class names and test ids. Keep everything usable by keyboard and screen reader.

## Step 4: Report

Print the table again with the new status, then one line per change: what changed, in which file, and how to see it (for example "Open the FAQ: the answer slides open and the rows below move with it").

## The 18 details

1. **Skeleton loading.** While content loads, show placeholders with the same layout as the real content: same rows, same heights, same avatar and text positions, with a soft shimmer sweeping across (a moving gradient, about 1.5s, linear, looping). When data arrives, cross-fade to the content over 150–200ms with no change in height. Never a lone centred spinner over a blank area, and nothing may shift when the content lands. If loading takes under 200ms, skip the skeleton and leave what was on screen until the content lands.

2. **Shared elements.** When a thing on one view is the same thing on the next (a thumbnail that becomes a hero image, a card that becomes a page), it travels and resizes from its old place to its new one over 250–350ms ease-in-out, instead of the first view vanishing and the second appearing. Use the View Transitions API (`view-transition-name` on the element in both views) where the browser supports it, or measure both rectangles and animate a `transform` between them. The same motion runs backwards on return. Without support, cut instantly.

3. **Scroll reveals.** Sections and cards below the first screen fade in and rise 16–24px as they enter the viewport: 300–400ms ease-out, triggered once with `IntersectionObserver` (or CSS scroll-driven `animation-timeline: view()`), never replayed when scrolling back up. Stagger items in the same row by 40–60ms. This is for sections, headings, cards and media, not for every paragraph of running text. Content already on screen at load does not animate. Text must be readable without JavaScript: hide elements only after the script has run.

4. **Morphing icons.** When a control toggles between two icons that mean opposite states (menu and close, play and pause, plus and close), the icon turns into the other one: the same strokes rotate, move and fade over 200–250ms ease-in-out. Not two images that swap; if a second icon is left with no job, remove it unless other code refers to it. Keep the button the same size and keep its `aria-label` and `aria-expanded` in step with the state.

5. **Animated accordions.** A collapsible section opens and closes by animating its height over 200–300ms ease-out, so the content below slides instead of jumping. Use a wrapper with `display: grid` and `grid-template-rows: 0fr` to `1fr` (inner element `overflow: hidden; min-height: 0`), or `interpolate-size: allow-keywords`, so no pixel height is hard-coded. Rotate the chevron in the same time. Fade the text in slightly after the height starts. Use a real `<button>` with `aria-expanded` and `aria-controls`.

6. **Stacked toasts.** When several notifications arrive, they stack: the newest sits in front at full size; each older one moves back by about 10–14px and scales down by about 5%, so every toast shows an edge and none is hidden. A new toast slides in over 250–300ms with a slight overshoot; the others move to their new place over the same time. Show at most three; when a fourth arrives, the oldest leaves. Hovering or focusing the stack expands it into a list, and the timers pause while it is expanded. Each toast leaves on its own timer with a 150ms exit. Use `role="status"` or `aria-live="polite"`.

7. **Hover lift.** Cards and tiles that can be clicked rise on hover: `translateY(-2px to -4px)` with a soft, larger shadow, 150–200ms ease-out, and back on leave. Apply it only inside `@media (hover: hover)` so touch devices do not get stuck states. Give `:focus-visible` the same lift. Do not apply it to things that are not clickable.

8. **Typing indicators.** From the moment a message is sent until the first piece of the reply exists, show a bubble with three dots that rise and fall one after another (each about 600ms, staggered by about 150ms, looping) in the place the reply will appear. It stays for as long as the wait lasts, whether that is 200ms or ten seconds: do not shorten the wait or hide the dots early. Replace it with the reply when the first words arrive, without the conversation jumping. Never leave silence between sending and the reply. Announce the state once to screen readers (for example a visually hidden "Assistant is typing").

9. **Scroll snapping.** Horizontal carousels and sliders settle on an item, never between two: `scroll-snap-type: x mandatory` on the scroller, `scroll-snap-align: start` (or `center`) on each item, `scroll-padding` to match the container's inset, and `scroll-behavior: smooth` for the buttons. Position dots follow the snapped item. Do not hijack the scroll with JavaScript and do not snap vertical page scrolling.

10. **Directional slides.** In a flow with an order (steps, tabs, pages of a wizard, a calendar), content slides the way you are going: forward, the new view comes in from the right and the old one leaves to the left; back, the reverse. 250–300ms ease-in-out, both views moving together, about 20–30% of the width plus a fade is enough. The header and footer of the flow stay still: if the steps differ in height, keep the container at the height of the tallest step, or animate its height with the grid technique from detail 5. Never the same animation in both directions.

11. **Layout animations.** When items in a list or grid are filtered, sorted, added or removed, the ones that stay glide to their new positions (250–300ms ease-in-out) instead of jumping. Use FLIP: record each item's rectangle, make the change, then animate a `transform` from the old place to the new one. Removed items fade and scale to 0.9 in 150ms; added items fade in. When the grid gets shorter or taller, whatever sits below it moves in the same glide, not a jump. The View Transitions API is also fine.

12. **Error shake.** When a submitted field is rejected (a wrong password, an invalid code), the field shakes sideways: 3–4 moves of 6–8px, about 350ms in all, fading out, alongside the red border and a message that says how to fix it. Shake only the field, only on submit, never on every keystroke. Put focus back in the field and link the message with `aria-describedby` and `aria-invalid`.

13. **Drawn checkmarks.** At the moments that matter (a payment going through, a form sent, a flow completed), draw the confirmation: the circle strokes on over about 300ms, then the tick draws over about 250ms (`stroke-dasharray` and `stroke-dashoffset` on an SVG path), with one small scale pulse at the end. The text confirms after the tick. Not a tick that just appears. A small passing badge such as "Saved" can keep a plain tick.

14. **Streaming text.** Text generated by a model appears as it is produced, word by word or chunk by chunk, instead of a wait followed by the whole answer landing at once. If the backend streams, render each chunk the moment it arrives. If the backend returns the whole reply in one piece, do not change the backend or how long it takes: keep the typing indicator (detail 8) for the wait, then reveal the reply in word-sized chunks over about a second at most, so it is never slower to read than it was. Keep the scroll pinned to the newest text unless the user has scrolled up. Offer a way to stop while text is still arriving.

15. **3D tilt.** One featured object (a card, a product shot, a ticket) tilts towards the pointer: `rotateX` and `rotateY` up to about 8–12 degrees from the pointer's position over the element, with `perspective` of 800–1200px on its parent (add a wrapper around the element if its parent is a wide layout container), eased so it follows smoothly, and an optional light glare that follows the pointer. It settles back flat on leave over about 400ms. Pointer devices only (`@media (hover: hover)`). At most one tilting element per screen.

16. **Scroll progress.** Long reading pages show how far along the reader is: a thin bar (2–4px) fixed at the top that fills left to right with scroll, driven by `animation-timeline: scroll()` or a passive scroll listener writing `transform: scaleX()` (origin left). No transition lag on it. When the article is one section of a longer page, the bar tracks the reader's progress through the article, not through the whole page. Optionally "N min left". Not on short pages that barely scroll.

17. **Ease-out curves.** Nothing in the interface moves at constant speed. Things that enter or respond to the user use ease-out (fast start, gentle stop), for example `cubic-bezier(0.16, 1, 0.3, 1)`. Things that move from one place on screen to another use ease-in-out. Things that leave use ease-in and are quicker than their entrance. Remove every `linear` and every default `ease` on interface motion, except continuous loops such as spinners and shimmers. Define the curves once as tokens (for example `--ease-out`, `--ease-in-out`, `--ease-in`, plus one overshoot curve for arrivals that should land with a little spring) and use only the tokens.

18. **Reduced motion.** Respect `prefers-reduced-motion: reduce` everywhere. With it on, keep every state change but drop the travel: slides, lifts, tilts, shakes, reveals, shared-element moves and layout glides become instant changes or a short opacity fade of 150ms or less; shimmers and looping dots stop. Scroll snapping and the scroll progress bar may stay. Implement it as one global rule plus specific overrides, and check every animation added above against it. In JavaScript, read `matchMedia('(prefers-reduced-motion: reduce)')` before starting an animation.
