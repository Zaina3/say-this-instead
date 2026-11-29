# Detail pass report: Tasklane

The project is one file. "Before" is `examples/before.html`; every fix is in `examples/after.html`.

## Step 1: Audit (before any edits)

| # | Detail | Status | Where |
|---|---|---|---|
| 1 | Empty states | Missing | `#list` is blank on the Archived tab, when all tasks are deleted, and when a search matches nothing |
| 2 | Focus rings | Missing | `* { outline: none }` removes every ring, with no replacement |
| 3 | Press states | Missing | All buttons |
| 4 | Inline validation | Missing | `#email` is checked only on submit, with `alert('Invalid email')`; `#card` is never checked |
| 5 | Loading buttons | Missing | `#pay-btn` starts 2s of work with no progress, can be clicked again, and ends on a permanent "Done" |
| 6 | Autosaved drafts | Not applicable | No long-form text anywhere: the only fields are search, one email and one card number |
| 7 | Sliding tabs | Missing | `.tabs` swaps a white background between two buttons |
| 8 | Staggered lists | Missing | `#list` rows appear all at once |
| 9 | Springy toggles | Missing | Settings uses bare native checkboxes; only the 13px box is clickable |
| 10 | Number tickers | Missing | `#stat-open` jumps when a task is added or deleted (`#stat-done` never changes in this app) |
| 11 | Origin-aware menus | Not applicable | No dropdown, popover or context menu |
| 12 | Exit animations | Missing | Deleted rows vanish and the rows below jump up |
| 13 | Hold to confirm | Missing | Delete uses `confirm('Are you sure?')` |
| 14 | Drag to reorder | Missing | The task list has no sort key, so its order is the user's, but it cannot be reordered |
| 15 | Pull to refresh | Not applicable | No feed and no remote data: there is nothing to refresh |
| 16 | Copy confirmation | Missing | `#copy` copies silently |
| 17 | Input masks | Missing | `#card` is a plain text field |
| 18 | Search highlights | Missing | `#search` filters on every keystroke, no `<mark>`, blank list on no match |
| 19 | Scroll shadows | Missing (header only) | The sticky `header` has no edge at all. No inner scrollable region exists, so the edge-fade half does not apply |
| 20 | Offline banners | Missing | No `offline` / `online` handling |

## Step 3: Result

| # | Detail | Status |
|---|---|---|
| 1 | Empty states | Fixed |
| 2 | Focus rings | Fixed |
| 3 | Press states | Fixed |
| 4 | Inline validation | Fixed |
| 5 | Loading buttons | Fixed |
| 6 | Autosaved drafts | Not applicable |
| 7 | Sliding tabs | Fixed |
| 8 | Staggered lists | Fixed |
| 9 | Springy toggles | Fixed |
| 10 | Number tickers | Fixed |
| 11 | Origin-aware menus | Not applicable |
| 12 | Exit animations | Fixed |
| 13 | Hold to confirm | Fixed |
| 14 | Drag to reorder | Fixed |
| 15 | Pull to refresh | Not applicable |
| 16 | Copy confirmation | Fixed |
| 17 | Input masks | Fixed |
| 18 | Search highlights | Fixed |
| 19 | Scroll shadows | Fixed for the header; the region-fade half is not applicable |
| 20 | Offline banners | Fixed, with a stubbed sync (see the notes below) |

All changes are in `examples/after.html`.

1. **Empty states.** `#list` now shows a heading, a reason and one button in each empty case. Click Archived to see "Nothing archived"; delete every task to see "No active tasks" with a New task button.
2. **Focus rings.** Removed the global `outline: none`; added a 2px ink ring with 2px offset on `:focus-visible`. Press Tab through the page.
3. **Press states.** Buttons scale to 0.97 over 120ms on `:active`. Press and hold New task.
4. **Inline validation.** Email and card are checked on blur and `change`, the message sits under the field and is linked with `aria-describedby`, and it clears as soon as the value is valid. `alert()` is gone. Type `maya@studio` in Email and tab away.
5. **Loading buttons.** Pay $49 locks its width, shows a spinner after 150ms, ignores further clicks, shows "Done" for 1.5s, then returns to "Pay $49". Enter `4242 4242 4242 4242` and click Pay.
6. Not applicable.
7. **Sliding tabs.** One `.tab-ind` element moves under the tabs with `transform` over 220ms. Click Archived, then Active.
8. **Staggered lists.** On page load the rows fade in and rise 8px, 40ms apart, all finished within 300ms. It does not replay on search, tab change, add, delete or reorder. Reload the page.
9. **Springy toggles.** The two settings are now switches (`role="switch"`, `aria-checked`), the thumb overshoots slightly over 200ms, the track colour transitions, and the whole row is a `<label>`. Click the words "Desktop alerts".
10. **Number tickers.** The Open count counts to its new value over 500ms with tabular figures. Click New task a few times.
11. Not applicable.
12. **Exit animations.** A deleted row fades and collapses in 150ms so the rows below slide up; a new row opens in 200ms; the offline banner leaves faster than it arrives. Hold Delete on a row.
13. **Hold to confirm.** Delete no longer opens a dialog: hold it for 1s while a fill runs across the button; releasing early cancels and the label reads "Hold" briefly. Keyboard: hold Space or Enter.
14. **Drag to reorder.** Each row has a drag handle; the lifted row scales to 1.03 with a shadow and the others slide aside. Move up / move down buttons appear on row hover or focus. The order is saved in `localStorage` (`tasklane.tasks`). Drag the first row down, then reload.
15. Not applicable.
16. **Copy confirmation.** The Copy button now has a copy icon that becomes a check with the label "Copied" for 2s, announced through a polite live region. Click Copy.
17. **Input masks.** The card field groups digits in fours as you type, accepts pasted spaces and dashes, keeps the caret in place, and has `inputmode="numeric"` and `autocomplete="cc-number"`. Paste `4242-4242-4242-4242`.
18. **Search highlights.** Search is debounced by 200ms, the matched part of each title is wrapped in `<mark>`, and no match shows "No results for 'query'" with a Clear search button. Type `des`, then `zzz`.
19. **Scroll shadows.** The header gets a hairline and soft shadow only when the page has scrolled. Shrink the window until the page scrolls, then scroll.
20. **Offline banners.** On `offline` a banner at the bottom says tasks still work and changes are saved on this device; on `online` it reads "Back online" (with a count of changes made offline) and leaves after 4s. Toggle Offline in devtools, or run `window.dispatchEvent(new Event('offline'))`.

## Not to spec, or worth knowing

1. **Copy under a synthetic click may not show "Copied" (16).** "Copied" is shown only when the clipboard write succeeds. In an unfocused page the write was refused, so the button stayed "Copy" and the key text was selected instead so it can be copied by hand. With a real click in a focused page it showed "Copied".
2. **The focus ring needs a focused document (2).** In an unfocused page `:focus` did not match at all, so no ring showed after a scripted `.focus()`. With real focus the ring rendered. A Tab-keydown fallback class is included, but it cannot help if the page has no focus.
3. **Offline sync is a stub (20).** The app has no server. Tasks persist to `localStorage`, and "N changes synced" only resets a counter in `syncPending()`. Invite and Pay are not blocked while offline.
4. **Persistence is new behaviour (14, 20).** Added, deleted and reordered tasks now survive a reload, under the key `tasklane.tasks`. A browser profile that has used the page before shows the saved list, not the seed six.
5. **Pay success has no check icon (5).** The locked width of "Pay $49" only fits the word "Done". The button returns to "Pay $49" after 1.5s; before, it stayed on "Done".
6. **Pay now requires a valid card (4).** Before, it ran with an empty field.
7. **Press scale skips the 30px row buttons (3)** (Delete, move up, move down), because the spec excludes anything under 32px.
8. **Archived empty state (1)** uses "View active tasks" as its action, because the app has no way to archive a task.
9. **Two new colours and some new row furniture.** Error red `#b3261e` and switch off-track grey `#8f8d84` (for 3:1 contrast); `<mark>` uses the existing `#ecebe6`. Each row gains a drag handle and hover-revealed move buttons, the Copy button gains an icon, and the settings rows are about 6px taller with switches.
10. **Hold-to-delete has a second path (13).** Assistive tech activates buttons with a bare click, which cannot be held: the first activation reads "Confirm", the second deletes.

**Reduced motion.** All movement sits behind `prefers-reduced-motion: no-preference`. With reduced motion the spinner becomes "…", the hold fill becomes a 1s tint, and the ticker, row and drag changes are instant.

**Not tested:** touch devices, screen readers, Safari and Firefox. Checked in Chromium only.
