# Say this instead

One prompt that takes an AI-built interface from "obviously generated" to "someone designed this": a 12-rule visual pass, then the twenty interaction details that AI-built apps usually miss.

"Make it better" gives an agent nothing to work with. "Add an empty state" does. Each detail here is a name you can say, with a spec the agent can build to.

## Before and after

The example is a small task app in one HTML file. [`examples/before.html`](examples/before.html) is the starting point. [`examples/after.html`](examples/after.html) is what a coding agent produced from it with [`PROMPT.md`](PROMPT.md) and nothing else. Its own audit and change list is in [`examples/REPORT.md`](examples/REPORT.md).

On this app all 12 visual rules failed before and pass after. Of the 20 details, the agent fixed 17 and marked 3 as not applicable: autosaved drafts, origin-aware menus and pull to refresh, because the app has no long text field, no dropdown and no feed. The report also lists what is not to spec, including a red used for errors alongside the single accent.

Both screenshots in each pair are taken after the same scripted actions ([`examples/shots.js`](examples/shots.js)), so the only difference is what the prompt changed. The script also freezes CSS transitions at their end state and stands in a clipboard that accepts writes, because headless Chrome refuses them.

**Searching, a bad email, a card number, a copy, a payment, and a dropped connection**

| Before | After |
|---|---|
| ![Before](images/before-1.png) | ![After](images/after-1.png) |

**An empty tab, and keyboard focus**

| Before | After |
|---|---|
| ![Before](images/before-2.png) | ![After](images/after-2.png) |

Screenshots only show the details that are visible in a still frame. Open the two HTML files to feel the rest: press states, sliding tabs, exit animations, hold to confirm.

## Use it

1. Open your project in Claude Code, or any coding agent.
2. Paste the contents of [`PROMPT.md`](PROMPT.md).
3. Read the audit table it prints, then let it fix what is missing.

The prompt audits first and edits second. It keeps every feature, your content and the page structure, and it adds no sections or pages.

## The visual pass

One accent colour. Real surfaces instead of heavy shadows. A type scale. A spacing scale. Fewer boxes. One primary action per view. Hierarchy by weight and colour. Consistent, concentric radii. Icons instead of emoji. Left alignment. Plain, specific copy. Controls that look like their state.

## The 20 details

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

[`GUIDE.md`](GUIDE.md) has each one in full: what to say, why it matters, and how to tell it is done.

## Regenerate the screenshots

```bash
./screenshots.sh
```

It needs Google Chrome on macOS.
