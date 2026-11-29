# Report: Tasklane, before.html to after.html

The project is one file. `examples/before.html` was read and left untouched; the result is `examples/after.html` (vanilla HTML, CSS and JS, no dependencies, no network requests).

## Step 1: Audit of before.html

### Table A, the look

| # | Rule | Status | Where it fails |
|---|------|--------|----------------|
| 1 | One accent | Fail | Purple page gradient, purple and pink button gradients, mint-to-pink stat tiles, orange badge gradient, green key text, coloured button shadows, glass blur on the header and welcome banner |
| 2 | Real surfaces | Fail | Cards carry a 1px border and a `0 20px 40px` shadow; `.inner`, `.task` and stat tiles also have border plus shadow |
| 3 | A type scale | Fail | Nine sizes (10, 11, 12, 14, 18, 19, 24, 34 and more) and three weights (400, 700, 800); no tracking or line-height rules; stats lack `tabular-nums` |
| 4 | A spacing scale | Fail | 3, 7, 9, 11, 13, 14, 15, 18, 22px used freely |
| 5 | Fewer boxes | Fail | Every card wraps an `.inner` card; each task is a third bordered, shadowed box inside that |
| 6 | One primary action per view | Fail | New task, Send invite, Pay and the active tab are all filled gradients; Delete and Copy are filled pink |
| 7 | Hierarchy by weight and colour | Fail | Labels and settings rows `#a0aec0` on white (about 2.6:1), due dates `#cbd5e0` (about 1.5:1), inactive tab `#a0aec0` on `#edf2f7` |
| 8 | Consistent radii | Fail | 8, 12, 14, 16, 20 and 25px with no nesting logic |
| 9 | Icons, not emoji | Fail | Emoji in the title, search placeholder, New task button, welcome banner, every card heading, both stat labels and the invite button |
| 10 | Alignment | Fail | Headings, labels, input text, tabs and stat tiles are all centred |
| 11 | Plain, specific copy | Fail | Welcome banner with a filler subtitle, "PRO" and "NEW" badges, exclamation marks, uppercase buttons, "Your Tasks", card placeholder repeats its label |
| 12 | Controls that look like their state | Fail | Buttons are 42, 34 and 28px tall; no hover, disabled or focus styles; settings use raw checkboxes |

### Table B, the details

| # | Detail | Status | Note |
|---|--------|--------|------|
| 1 | Empty states | Missing | Archived tab and a search with no matches both show a blank area |
| 2 | Focus rings | Missing | `* { outline: none }` with no replacement |
| 3 | Press states | Missing | No `:active` style |
| 4 | Inline validation | Missing | Email is checked only on click, with `alert('Invalid email')`; the card is never checked |
| 5 | Loading buttons | Missing | Pay shows nothing for 2s, can be clicked repeatedly, then says "Done" forever |
| 6 | Autosaved drafts | Not applicable | No long-form text: the only inputs are search, an email and a card number |
| 7 | Sliding tabs | Missing | Two backgrounds swap |
| 8 | Staggered lists | Missing | The list appears at once |
| 9 | Springy toggles | Missing | Raw checkboxes; only the 13px box is clickable |
| 10 | Number tickers | Missing | The open count jumps |
| 11 | Origin-aware menus | Not applicable | No dropdown, popover or context menu |
| 12 | Exit animations | Missing | Deleted rows vanish and the rest jump |
| 13 | Hold to confirm | Missing | `confirm('Are you sure?')` |
| 14 | Drag to reorder | Missing | The task order cannot be changed |
| 15 | Pull to refresh | Not applicable | No feed and no remote data; every task lives in the page's own array, so there is nothing to refresh |
| 16 | Copy confirmation | Missing | Copy gives no feedback |
| 17 | Input masks | Missing | The card field is plain text; no `inputmode` or `autocomplete` |
| 18 | Search highlights | Missing | No `<mark>`, no debounce, no "no results" state |
| 19 | Scroll shadows | Missing | The sticky header always has its border |
| 20 | Offline banners | Missing | No `offline` or `online` listener |

## Step 4: After

### Table A, the look

| # | Rule | Status | Note |
|---|------|--------|------|
| 1 | One accent | Pass | Warm neutrals plus one green (`--accent`), used on New task, checked checkboxes and switches that are on. See the note on the error red below |
| 2 | Real surfaces | Pass | Page `#f5f5f3`, list `#fff` with a 1px border and no shadow. Shadows appear only on borderless things: the tab indicator, switch thumbs, the lifted row |
| 3 | A type scale | Pass | 13, 14, 18, 28px; weights 400 and 600; 18 and 28 use -0.02em and line-height 1.1; body 1.5; stats and due dates use `tabular-nums` |
| 4 | A spacing scale | Pass | Seven tokens, 4 to 48px; every gap, padding and margin uses them |
| 5 | Fewer boxes | Pass | One frame on the page (the task list). The side column is headings and space; `.inner` and `.card` keep their class names with no frame |
| 6 | One primary action per view | Pass | New task is the only filled button. Send invite, Pay and Copy are bordered secondaries; row actions are text buttons |
| 7 | Hierarchy by weight and colour | Pass | Three text colours; computed contrast on the page background about 16:1, 6.3:1 and 4.6:1 |
| 8 | Consistent radii | Pass | 4, 8, 12 plus full for the switch. Tab track 8 with 4 padding and a 4 indicator; rows inside the list use 12 minus the 1px border |
| 9 | Icons, not emoji | Pass | One inline SVG sprite, 16px, 1.5 stroke; no emoji left |
| 10 | Alignment | Pass | Everything left-aligned on the two column edges; header, list and side column share the right edge; due dates right-aligned |
| 11 | Plain, specific copy | Pass | Welcome banner and both badges removed; sentence case; no exclamation marks; card placeholder shows the format |
| 12 | Controls that look like their state | Pass | Inputs and buttons 36px, tabs 28px, switches 40 by 24; each has default, hover, disabled and selected or invalid states |

### Table B, the details

| # | Detail | Status |
|---|--------|--------|
| 1 | Empty states | Present |
| 2 | Focus rings | Present |
| 3 | Press states | Present |
| 4 | Inline validation | Present |
| 5 | Loading buttons | Present |
| 6 | Autosaved drafts | Not applicable |
| 7 | Sliding tabs | Present |
| 8 | Staggered lists | Present |
| 9 | Springy toggles | Present |
| 10 | Number tickers | Present |
| 11 | Origin-aware menus | Not applicable |
| 12 | Exit animations | Present |
| 13 | Hold to confirm | Present |
| 14 | Drag to reorder | Present, order kept in memory only (see below) |
| 15 | Pull to refresh | Not applicable |
| 16 | Copy confirmation | Present |
| 17 | Input masks | Present |
| 18 | Search highlights | Present |
| 19 | Scroll shadows | Present |
| 20 | Offline banners | Present, with nothing to sync (see below) |

### Changes, one line each (all in examples/after.html)

Visual pass

- Tokens: colours, type, spacing, radii, control sizes, shadows and motion are CSS variables on `:root`; open the file and read the first block.
- Palette: gradients, blur and coloured shadows removed; neutral page with one green accent. Load the page.
- Header: emoji title and "PRO" badge replaced by a mark and "Tasklane"; search has a search icon; New task is the one filled button.
- Welcome banner removed.
- Tasks: card frame, "NEW" badge and gradient stat tiles removed; "Tasks" heading, two plain figures, tabs, then one bordered list.
- Task rows: separate shadowed boxes became divided rows in one list; due dates right-aligned in the secondary colour.
- Side column: four cards-in-cards became four headed sections; email and card inputs sit beside their button; the key sits beside Copy.
- API key: green-on-dark block replaced by a neutral monospace field.
- Copy: "Your Tasks", "Invite a Teammate!", "Send Invite", "New Task" and the uppercase buttons rewritten in sentence case.

Detail pass

- 1 Empty states: click Archived for "No archived tasks"; search "zzz" for the no-results state; delete every task for "No active tasks". Each has an explanation and one action.
- 2 Focus rings: press Tab; every control shows a 2px dark ring with a 2px offset. `outline: none` is gone.
- 3 Press states: press any button; it scales to 0.97 over 120ms. Tabs (28px) and checkboxes are excluded.
- 4 Inline validation: type `maya@studio` in Email and tab away; the message says what to add and clears as soon as the address is valid. Same for the card number. `alert()` removed.
- 5 Loading buttons: enter `4242 4242 4242 4242` and click Pay $49; a spinner replaces the label after 150ms, the width holds, extra clicks are ignored, then "Paid" shows for 1.5s.
- 5 Send invite: with a valid email the button shows "Sent" for 1.5s. The work is instant, so there is no spinner.
- 7 Sliding tabs: click Archived; one indicator slides across with `transform` in 220ms.
- 8 Staggered list: reload; rows fade in and rise 8px, 40ms apart, finished by 300ms. Searching or switching tabs does not replay it.
- 9 Toggles: click anywhere on a Settings row; the thumb overshoots slightly and the track changes colour. `role="switch"` and `aria-checked` set.
- 10 Number ticker: click New task or delete a task; the Open figure counts to the new value over 500ms.
- 12 Exit animations: delete a task; the row fades and collapses in 150ms and the rows below close up. The offline banner collapses the same way.
- 13 Hold to confirm: hover a row and hold "Hold to delete" for one second; a fill runs across the button and releasing early cancels. With the keyboard, focus it and hold Space or Enter. `confirm()` removed.
- 14 Drag to reorder: drag the dotted handle; the row lifts to 1.03 with a shadow and the others slide aside. With the keyboard, focus the handle and press the up or down arrow, or use the Move up and Move down buttons in the row.
- 16 Copy confirmation: click Copy; the icon becomes a check and the label "Copied" for 2s, announced through a polite live region.
- 17 Input mask: type or paste `4242-4242 42424242` in Card number; it becomes `4242 4242 4242 4242`. `inputmode="numeric"` and `autocomplete="cc-number"` set; the caret holds its place when editing mid-number.
- 18 Search: type "des"; after 200ms the matching part of each title is wrapped in `<mark>`. No matches shows "No results for ..." with Clear search. Escape also clears.
- 19 Scroll shadows: make the window short and scroll; the header's bottom border appears only once content is under it.
- 20 Offline banner: in DevTools set Network to Offline; a bar above the header says what still works, and Send invite and Pay are disabled. Go online: "Back online", gone after 4s.
- Accessibility: tabs use `role="tablist"` with arrow keys; errors are linked with `aria-describedby`; row buttons name their task; reorder, delete, copy and payment results are announced.

## Not to spec, or worth knowing

- **Second colour.** Errors and the hold-to-delete fill use a red (`--danger`). It is a status colour, not a second accent, but it is a colour outside "neutral plus one accent".
- **Empty-state buttons are not filled.** The spec asks for a primary action in each empty state; filling it would put two filled buttons on screen with New task, so they are secondary buttons.
- **The Archived empty state describes archiving, but the app has no way to archive a task.** Neither did before.html; no archive feature was added.
- **Reorder is saved in memory only.** The new order is written to the page's task array and survives search and tab changes, but a reload starts from the six seed tasks. Nothing is written to localStorage, as required for the screenshots.
- **Offline has nothing to sync.** The app has no server (payment is a timer). The banner and the disabled buttons are real; "sync" on reconnect is only re-enabling them.
- **Stagger spacing is capped.** Six rows at 40ms would overrun 300ms, so the delays are 0, 40, 80, 120, 160, 160ms.
- **Behaviour changes beyond the list.** New task now clears the search and switches to Active so the new row is visible. Pay now refuses an empty or invalid card, and returns to "Pay $49" after "Paid" instead of staying on "Done". Task checkboxes keep their state across re-renders and strike the title through. Row actions are hidden until hover or focus on devices with a mouse.
- **Removed class names.** `.welcome` and `.badge` went with the elements rule 11 deletes. The global `removeTask` and the inline `onclick` are gone. All fifteen ids are kept.
- **Input border contrast.** The resting input border is about 2:1 against white, under the 3:1 often asked of control outlines. The prompt sets no figure for it.
- **Not tested.** Reduced motion is coded (CSS media queries plus a JS check) but was not run with the OS setting on. Drag and hold were exercised with synthetic pointer events, not a real mouse drag or a touch screen. No screen reader pass.
- **Screenshots.** Checked at 1280x800 with headless Chrome for `?shot=1` and `?shot=2`, three runs each; the only difference between runs is the spinner's angle. The repo's `images/after-*.png` were not regenerated.
