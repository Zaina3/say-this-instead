# The prompt

Paste everything below the line into Claude Code (or any coding agent) at the root of your project.

---

You are upgrading this app's interface in two passes: first how it looks, then how it behaves. Keep every feature, every piece of real content and the overall page structure. Do not add sections, pages or features. Use the stack and components this project already has.

## Step 1: Audit

Read the UI code. Do not edit anything yet. Print two tables.

**Table A, the look.** For each of the 12 visual rules below: Pass or Fail, and where it fails.

**Table B, the details.** For each of the 20 details below, one of:

- **Present**: already done to the spec.
- **Missing**: the situation exists in this app but the detail is not there, or not to spec.
- **Not applicable**: the situation does not exist in this app (for example, no card field, so no input mask).

## Step 2: The visual pass

Fix every failing rule, in order. Colour comes last, so the structure is right before the palette changes. Define the result as design tokens (CSS variables or the project's theme file) and use only those tokens afterwards.

1. **Real surfaces.** Page background and card background differ by a small step in lightness, not by a heavy shadow. Use a 1px border or one soft shadow to separate a surface, never both.
2. **A type scale.** At most four font sizes and two weights. Large headings get tighter tracking (about -0.02em) and a line-height near 1.1; body text gets 1.5. Numbers that are compared use `tabular-nums`.
3. **A spacing scale.** Every gap, padding and margin comes from one scale based on 4px (4, 8, 12, 16, 24, 32, 48). Related things sit closer together than unrelated things.
4. **Fewer boxes.** Remove cards inside cards and borders around things that whitespace already groups. A section needs a heading and space, not a frame.
5. **One primary action per view.** One filled button. Everything else is a quiet secondary or a text button. Destructive actions are not styled as primary.
6. **Hierarchy by weight and colour, not size alone.** Three text colours: primary, secondary and tertiary. Body text contrast at least 4.5:1, including the secondary colour.
7. **Consistent radii.** One radius scale (for example 6, 10, 16). Nested corners are concentric: inner radius equals outer radius minus the padding between them.
8. **Icons, not emoji.** Replace emoji used as icons or decoration with one consistent icon set (inline SVG, same stroke width, same size). Remove emoji from headings and buttons.
9. **Alignment.** Left-align text and controls on a shared edge. Do not centre body copy or form fields. Right-align numbers in columns.
10. **Plain, specific copy.** Sentence case. Delete filler: welcome banners, "NEW" and "PRO" badges that mean nothing, exclamation marks, subtitles that repeat the heading. Labels say what the thing is.
11. **Controls that look like their state.** Inputs, buttons, tabs and switches each have one consistent height and shape, and visibly different default, hover, disabled and selected states.
12. **One accent.** A neutral palette plus exactly one accent colour, used for the primary action and the current selection and nothing else. Remove decorative gradients, glows, glass blur and coloured shadows. If the project has no brand colour, pick one confident accent that is not purple or indigo.

## Step 3: The detail pass

Fix every **Missing** item in Table B, in numerical order. For each one:

- Build it with the tokens from Step 2.
- Reuse existing components and animation utilities before adding anything.
- Add a dependency only if the project has nothing that can do the job, and say so.
- Wrap every animation in a `prefers-reduced-motion` check: with reduced motion, keep the state change and drop the movement.
- Keep everything usable by keyboard and screen reader.
- Keep existing element ids, class names and test ids.

## Step 4: Report

Print both tables again with the new status, then one line per change: what changed, in which file, and how to see it (for example "Archive every task: the list now shows an empty state").

## The 20 details

1. **Empty states.** Every list, table, feed and search that can have zero items shows three things: what belongs here, why it is empty, and one primary action. Never a blank area, never a bare "No data".
2. **Focus rings.** Every interactive element has a visible `:focus-visible` ring: 2px, 2px offset, at least 3:1 contrast against its background. Remove any `outline: none` that has no replacement.
3. **Press states.** Buttons and tappable cards respond on `:active` with `scale(0.97)` over 100–150ms ease-out. Not on text links, not on elements smaller than 32px.
4. **Inline validation.** Validate a field when the user leaves it, not on every keystroke and not only on submit. The message says how to fix it. Clear the error the moment the value becomes valid. Link the message with `aria-describedby`. No `alert()`.
5. **Loading buttons.** A button that starts async work shows its progress inside itself: spinner replaces the label, the width does not change, and it cannot be clicked twice. Show a success state for about 1.5s when it finishes. Skip the spinner if the work takes under 150ms.
6. **Autosaved drafts.** Any text a user spends more than a few seconds writing is saved 800ms after they stop typing, restored when they come back, and labelled with a quiet "Saving…" then "Saved" status. Say so if saving fails.
7. **Sliding tabs.** Tabs and segmented controls have one indicator element that moves between options with `transform`, 200–250ms ease-out. Not two backgrounds that swap.
8. **Staggered lists.** On first appearance, list items fade in and rise 8px, 40–60ms apart, capped so the whole list finishes within 300ms. Never replay on re-render, filter or sort.
9. **Springy toggles.** Switches move their thumb with a short spring (a slight overshoot, about 200ms) and transition the track colour. The whole row is the click target. Use `role="switch"` and `aria-checked`.
10. **Number tickers.** When a headline number changes, count from the old value to the new one over 400–800ms ease-out. Use `font-variant-numeric: tabular-nums` so the width does not jitter.
11. **Origin-aware menus.** Dropdowns, popovers and context menus grow from the control that opened them: `transform-origin` at the trigger's corner, scale 0.95 to 1 plus fade, 150ms ease-out. Never from the centre.
12. **Exit animations.** Anything that animates in also animates out: toasts, dialogs, removed rows. The exit is faster than the entrance (about 150ms), and the neighbours close the gap smoothly instead of jumping.
13. **Hold to confirm.** For destructive actions that are easy to recover from, replace the "Are you sure?" dialog with press and hold: a fill runs across the button for about 1s, releasing early cancels. Keep a typed confirmation for anything irreversible. Provide a keyboard path.
14. **Drag to reorder.** Lists whose order belongs to the user get a drag handle. The lifted item scales to 1.03 with a shadow, the others slide out of the way, and the new order is saved. Add move up and move down for keyboard users.
15. **Pull to refresh.** On touch, feeds refresh with a pull: the indicator follows the finger, commits past a threshold, and new items are briefly highlighted. On desktop, show "Updated 2m ago" with a refresh control.
16. **Copy confirmation.** A copy button confirms in place: the icon becomes a check and the label becomes "Copied" for 1.5–2s, announced with `aria-live="polite"`.
17. **Input masks.** Card numbers, phone numbers, dates and codes format themselves as the user types (`4242 4242 4242 4242`, `12 / 28`). Set the right `inputmode` and `autocomplete`. Accept pasted values with spaces or dashes. Never move the caret unexpectedly.
18. **Search highlights.** Search results mark the matched part of each result with `<mark>`. Debounce input by 150–250ms. With no matches, show "No results for 'query'" and a way to clear the search.
19. **Scroll shadows.** A sticky header gets its border or shadow only after the content under it has scrolled. Scrollable regions fade at the edge that has more content.
20. **Offline banners.** Listen for `offline` and `online`. When the connection drops, show a non-blocking banner saying what still works, and keep the user's changes locally. When it returns, sync, show "Back online" and dismiss it after a few seconds.
