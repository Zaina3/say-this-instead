# Say this instead

One prompt that takes an AI-built interface from "obviously generated" to "someone designed this": twenty interaction details and a 12-rule visual pass that AI-built apps usually miss.

"Make it better" gives an agent nothing to work with. "Add an empty state" does. Each detail here is a name you can say, with a spec the agent can build to.

## Before and after, component by component

Each pair is the same component from the same small task app: on the left as a coding agent typically builds it, on the right after the agent ran [`PROMPT.md`](PROMPT.md) and nothing else. Both images in a pair are taken after the same scripted action, so the only difference is what the prompt changed.

**Inline validation.** A bad email, after leaving the field.

| Before | After |
|---|---|
| <img src="images/validation-before.png" width="380" alt="Inline validation, before"> | <img src="images/validation-after.png" width="380" alt="Inline validation, after"> |

**Input masks and loading buttons.** A card number typed, then Pay clicked.

| Before | After |
|---|---|
| <img src="images/payment-before.png" width="380" alt="Input masks and loading buttons, before"> | <img src="images/payment-after.png" width="380" alt="Input masks and loading buttons, after"> |

**Copy confirmation.** Copy clicked.

| Before | After |
|---|---|
| <img src="images/copy-before.png" width="380" alt="Copy confirmation, before"> | <img src="images/copy-after.png" width="380" alt="Copy confirmation, after"> |

**Springy toggles.** Two settings, one on and one off.

| Before | After |
|---|---|
| <img src="images/settings-before.png" width="380" alt="Springy toggles, before"> | <img src="images/settings-after.png" width="380" alt="Springy toggles, after"> |

**Empty states.** The Archived tab, with nothing in it.

| Before | After |
|---|---|
| <img src="images/empty-state-before.png" width="380" alt="Empty states, before"> | <img src="images/empty-state-after.png" width="380" alt="Empty states, after"> |

**Search highlights.** Searching for "des".

| Before | After |
|---|---|
| <img src="images/search-before.png" width="380" alt="Search highlights, before"> | <img src="images/search-after.png" width="380" alt="Search highlights, after"> |

**Type scale and real surfaces.** Two headline numbers.

| Before | After |
|---|---|
| <img src="images/stats-before.png" width="380" alt="Type scale and real surfaces, before"> | <img src="images/stats-after.png" width="380" alt="Type scale and real surfaces, after"> |

**One primary action.** One task row.

| Before | After |
|---|---|
| <img src="images/task-row-before.png" width="380" alt="One primary action, before"> | <img src="images/task-row-after.png" width="380" alt="One primary action, after"> |

**Icons, not emoji, and plain copy.** The header. Before, then after.

![Icons, not emoji, and plain copy, before](images/header-before.png)

![Icons, not emoji, and plain copy, after](images/header-after.png)

**Focus rings.** The header after pressing Tab twice. Before, then after.

![Focus rings, before](images/focus-before.png)

![Focus rings, after](images/focus-after.png)

**Offline banners.** The header after the connection drops. Before, then after.

![Offline banners, before](images/offline-before.png)

![Offline banners, after](images/offline-after.png)

The components come from two full pages you can open: [`examples/before.html`](examples/before.html) and [`examples/after.html`](examples/after.html). The agent's own audit and change list is in [`examples/REPORT.md`](examples/REPORT.md). On this app all 12 look rules failed before and pass after. Of the 20 details, the agent fixed 17 and marked 3 as not applicable: autosaved drafts, origin-aware menus and pull to refresh, because the app has no long text field, no dropdown and no feed. The report also lists what is not to spec, including a red used for errors alongside the single accent. It numbers the look rules in the prompt's earlier order, with "One accent" first.

Stills only show what is visible in one frame. Open the two HTML files to feel the rest: press states, sliding tabs, exit animations, hold to confirm.

## The motion prompt

[`MOTION.md`](MOTION.md) is a second prompt, for how the app moves: 18 motion details, each with a spec. Use it the same way: paste it into your agent at the root of your project. It audits first, marks anything your app has no place for as not applicable, then adds what is missing.

| # | Instead of | Say |
|---|---|---|
| 1 | "it flashes while loading" | Skeleton loading |
| 2 | "the next page just appears" | Shared elements |
| 3 | "the page feels static" | Scroll reveals |
| 4 | "the icon just swaps" | Morphing icons |
| 5 | "the FAQ jumps open" | Animated accordions |
| 6 | "alerts cover each other" | Stacked toasts |
| 7 | "nothing reacts to my mouse" | Hover lift |
| 8 | "is anyone there?" | Typing indicators |
| 9 | "the slider stops halfway" | Scroll snapping |
| 10 | "back looks like forward" | Directional slides |
| 11 | "the grid jumps around" | Layout animations |
| 12 | "wrong password does nothing" | Error shake |
| 13 | "success feels like nothing" | Drawn checkmarks |
| 14 | "the answer dumps all at once" | Streaming text |
| 15 | "cards feel flat" | 3D tilt |
| 16 | "how far down am I?" | Scroll progress |
| 17 | "it moves like a robot" | Ease-out curves |
| 18 | "the motion makes me dizzy" | Reduced motion |

### It was tested, not just written

[`examples/motion-before.html`](examples/motion-before.html) is a small app with a place for all 18 and none of them done. A coding agent was given `MOTION.md` and that file, nothing else. Its result is [`examples/motion-after.html`](examples/motion-after.html) and its own audit and change list is [`examples/MOTION-REPORT.md`](examples/MOTION-REPORT.md).

[`motion-test.mjs`](motion-test.mjs) then drives each page in headless Chrome and measures what actually moves: does the next FAQ row pass through in-between positions, does the password field swing both ways, does the reply grow in steps, does everything stop travelling with reduced motion switched on.

| Page | Details passing |
|---|---|
| `motion-before.html` | 0 of 18 |
| `motion-after.html` | 18 of 18 |

The first draft of the prompt scored 17 of 18. Its streaming rule made the agent cut the typing indicator short. The prompt was revised for that and for the ambiguities the agent reported, then run again from scratch by a fresh agent to get the result above.

```bash
node motion-test.mjs examples/motion-after.html
```

It needs Google Chrome on macOS and Node 22 or newer. Open the two HTML files side by side to feel the difference; the test only proves the details are there.

## Use it

1. Open your project in Claude Code, or any coding agent.
2. Paste the contents of [`PROMPT.md`](PROMPT.md).
3. Read the audit table it prints, then let it fix what is missing.

The prompt audits first and edits second. It keeps every feature, your content and the page structure, and it adds no sections or pages.

## The 32 things to say

The 20 details, how it behaves:


| # | Instead of | Say |
|---|---|---|
| 1 | "this page looks broken" | Empty states |
| 2 | "I can't tell where I am" | Focus rings |
| 3 | "buttons feel dead" | Press states |
| 4 | "this form is annoying" | Inline validation |
| 5 | "did my click work?" | Loading buttons |
| 6 | "I lost my work" | Autosaved drafts |
| 7 | "tabs feel jumpy" | Sliding tabs |
| 8 | "the list just pops in" | Staggered lists |
| 9 | "switches feel stiff" | Springy toggles |
| 10 | "the stats feel flat" | Number tickers |
| 11 | "the menu opens weird" | Origin-aware menus |
| 12 | "things just vanish" | Exit animations |
| 13 | "too many popups" | Hold to confirm |
| 14 | "sorting is clunky" | Drag to reorder |
| 15 | "is this up to date?" | Pull to refresh |
| 16 | "did it copy?" | Copy confirmation |
| 17 | "typing a card number is painful" | Input masks |
| 18 | "search feels off" | Search highlights |
| 19 | "the header looks flat" | Scroll shadows |
| 20 | "it breaks with no wifi" | Offline banners |

The 12 look rules, how it looks. Colour is last on purpose: fix the structure first, then change the palette.

| # | Instead of | Say |
|---|---|---|
| 21 | "too many shadows" | Real surfaces |
| 22 | "the text feels random" | Type scale |
| 23 | "it feels cramped" | Spacing scale |
| 24 | "boxes inside boxes" | Fewer boxes |
| 25 | "everything is shouting" | One primary action |
| 26 | "I don't know where to look" | Text hierarchy |
| 27 | "the corners look off" | Concentric radii |
| 28 | "it looks childish" | Icons, not emoji |
| 29 | "it's all over the place" | Left alignment |
| 30 | "it sounds like an ad" | Plain copy |
| 31 | "which one is selected?" | Visible states |
| 32 | "it looks AI-made" | One accent colour |

[`GUIDE.md`](GUIDE.md) has each one in full: what to say, why it matters, and how to tell it is done.

## Regenerate the images

```bash
node shots.mjs
```

It needs Google Chrome on macOS and Node 22 or newer. It has no dependencies. [`examples/shots.js`](examples/shots.js) holds the scripted actions; it also freezes CSS transitions at their end state and stands in a clipboard that accepts writes, because headless Chrome refuses them.
