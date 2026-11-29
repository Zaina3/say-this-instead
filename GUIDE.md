# The guide

Each entry has the vague thing people tell their agent, the precise thing to say instead, why it matters, and what "done" looks like. You do not need to memorise the numbers. You need the name: the name tells the agent where to look.

## 1. Empty states

- **Instead of:** "this page looks broken"
- **Say:** "Add an empty state to the projects list: what goes here, why it is empty, and one primary action."
- **Why:** A new user's first screen is usually empty. A blank area reads as a bug.
- **Done when:** every list, table and search with zero items explains itself and offers the next step.

## 2. Focus rings

- **Instead of:** "I can't tell where I am"
- **Say:** "Add a `:focus-visible` ring to every interactive element, 2px with a 2px offset, and remove bare `outline: none`."
- **Why:** Without it, keyboard users are navigating blind. `:focus-visible` shows the ring for keyboards and hides it for mouse clicks.
- **Done when:** you can tab through the whole page and always see where you are.

## 3. Press states

- **Instead of:** "buttons feel dead"
- **Say:** "Give buttons an `:active` state: `scale(0.97)`, 120ms ease-out."
- **Why:** The interface should answer the finger before the network answers the request.
- **Done when:** every button visibly gives when pressed, and springs back on release.

## 4. Inline validation

- **Instead of:** "this form is annoying"
- **Say:** "Validate each field on blur, show the fix under the field, clear the error as soon as it is valid. No alerts."
- **Why:** Errors on submit make people hunt. Errors on every keystroke scold people who are still typing.
- **Done when:** leaving a bad field explains the problem in place, and fixing it clears the message immediately.

## 5. Loading buttons

- **Instead of:** "did my click work?"
- **Say:** "Put the loading state inside the button: spinner replaces the label, width stays fixed, disabled while pending, success state for 1.5s."
- **Why:** A button that does nothing for two seconds gets clicked twice.
- **Done when:** the button itself shows pending, then done, without changing size.

## 6. Autosaved drafts

- **Instead of:** "I lost my work"
- **Say:** "Autosave this field 800ms after the last keystroke, restore it on return, and show a Saving / Saved status."
- **Why:** Losing a paragraph to a refresh is the fastest way to lose a user.
- **Done when:** you can type, reload, and find your text still there, with a status that told you it was safe.

## 7. Sliding tabs

- **Instead of:** "tabs feel jumpy"
- **Say:** "Make the active tab indicator a single element that slides between tabs with `transform`, 220ms ease-out."
- **Why:** One moving object shows the relationship between the options. Two swapping backgrounds just blink.
- **Done when:** the highlight travels from the old tab to the new one.

## 8. Staggered lists

- **Instead of:** "the list just pops in"
- **Say:** "Stagger the list's entrance: each row fades in and rises 8px, 50ms apart, 300ms total, first render only."
- **Why:** A short stagger gives the eye an order to read in. Replaying it on every filter is noise.
- **Done when:** rows arrive in sequence once, and never again on re-render.

## 9. Springy toggles

- **Instead of:** "switches feel stiff"
- **Say:** "Animate the switch thumb with a spring, slight overshoot, about 200ms, and transition the track colour."
- **Why:** A switch is a physical metaphor. A thumb that teleports breaks it.
- **Done when:** the thumb travels and settles, and the whole row toggles it.

## 10. Number tickers

- **Instead of:** "the stats feel flat"
- **Say:** "When this number changes, count from the old value to the new one over 600ms ease-out, with `tabular-nums`."
- **Why:** A number that counts up shows that something changed and in which direction.
- **Done when:** the figure rolls to its new value without the digits shifting sideways.

## 11. Origin-aware menus

- **Instead of:** "the menu opens weird"
- **Say:** "Make the dropdown origin-aware: `transform-origin` at the trigger, scale 0.95 to 1 with a fade, 150ms ease-out."
- **Why:** A menu that grows from the centre of itself has no connection to the button that opened it.
- **Done when:** the menu appears to come out of the control you pressed.

## 12. Exit animations

- **Instead of:** "things just vanish"
- **Say:** "Add exit animations: removed rows fade and slide out in 150ms, and the rows below close the gap smoothly."
- **Why:** If something disappears instantly, the user has to work out what changed.
- **Done when:** removing an item shows where it went, and nothing jumps.

## 13. Hold to confirm

- **Instead of:** "too many popups"
- **Say:** "Replace the confirm dialog on delete with hold to confirm: 1s fill, release cancels. Keep typed confirmation for irreversible actions."
- **Why:** People click through "Are you sure?" without reading. Holding takes intent, and takes no extra screen.
- **Done when:** a recoverable delete needs a deliberate hold and no dialog.

## 14. Drag to reorder

- **Instead of:** "sorting is clunky"
- **Say:** "Add drag to reorder with a handle: lifted row scales to 1.03 with a shadow, others slide aside, order persists, keyboard move up and down."
- **Why:** If the order is the user's, they should be able to move things directly.
- **Done when:** rows can be dragged or moved by keyboard, and the order survives a reload.

## 15. Pull to refresh

- **Instead of:** "is this up to date?"
- **Say:** "Add pull to refresh on touch with an indicator that follows the finger, and an 'Updated 2m ago' refresh control on desktop."
- **Why:** People need a way to ask for fresh data and a sign of how fresh it is.
- **Done when:** a pull fetches, new items are highlighted, and the timestamp updates.

## 16. Copy confirmation

- **Instead of:** "did it copy?"
- **Say:** "On copy, swap the icon to a check and the label to 'Copied' for 2s, with `aria-live='polite'`."
- **Why:** The clipboard is invisible. Without feedback people copy three times.
- **Done when:** the button confirms in place and then returns to normal.

## 17. Input masks

- **Instead of:** "typing a card number is painful"
- **Say:** "Add an input mask: group the card number in fours as I type, format expiry as MM / YY, numeric keyboard, accept pasted spaces."
- **Why:** Sixteen unbroken digits cannot be checked by eye.
- **Done when:** spaces and slashes appear on their own and pasting still works.

## 18. Search highlights

- **Instead of:** "search feels off"
- **Say:** "Highlight the matched text in each result with `<mark>`, debounce 200ms, and show 'No results for X' with a clear button."
- **Why:** Highlighting shows why each result is there.
- **Done when:** the letters you typed are marked in every result.

## 19. Scroll shadows

- **Instead of:** "the header looks flat"
- **Say:** "Show the sticky header's shadow only after the content has scrolled under it."
- **Why:** A permanent shadow is decoration. A shadow that appears on scroll tells you there is content underneath.
- **Done when:** the header is flat at the top of the page and lifts once you scroll.

## 20. Offline banners

- **Instead of:** "it breaks with no wifi"
- **Say:** "Handle offline: listen for `offline` and `online`, show a non-blocking banner, keep changes locally, confirm when back online."
- **Why:** Connections drop. An app that says so, and keeps your work, is trusted.
- **Done when:** turning off the network shows a banner instead of an error, and turning it on confirms the sync.
