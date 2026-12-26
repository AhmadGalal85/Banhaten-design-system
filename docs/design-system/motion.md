# Motion

Banhaten motion is short, quiet and the same everywhere. It explains what changed: where a menu came from, which tab is
selected, that a press registered. Components already follow these rules, so use this page when you build something new
or change a component.

## Durations

| Token | Value | Use it for |
| --- | --- | --- |
| `--bh-duration-press` | 80ms | Pressing down, unchecking, tooltips closing |
| `--bh-duration-hover` | 120ms | A hover color arriving |
| `--bh-duration-fast` | 150ms | Menus, popovers, dialogs and toasts closing, tooltips opening, a press letting go |
| `--bh-duration-default` | 200ms | A hover color leaving, side panels closing |
| `--bh-duration-moderate` | 250ms | Menus, popovers and dialogs opening, accordions, sliding tabs, chevrons |
| `--bh-duration-slow` | 350ms | Side panels and toasts opening, progress bars |

## Curves

| Token | Use it for |
| --- | --- |
| `--bh-easing-emphasized` | Anything that moves or changes size. It starts fast and settles softly. |
| `--bh-easing-standard` | Color and opacity only |
| `--bh-easing-pop` | The Toggle handle turning on. It goes past the end by less than 1px, then settles. |
| `--bh-easing-out` | Short fades |

## Rules

- **Leave faster than you arrive.** A menu opens in 250ms and closes in 150ms.
- **Focus rings show at once.** Don't put `box-shadow`, `outline-color` or `border-color` in a transition list when the
  focus ring uses them. Someone moving with the keyboard needs to see where they are now.
- **Rows in a list light up at once.** Menu items, options and calendar days have no hover fade, so nothing trails
  behind the pointer.
- **Name the properties.** Use `transition-[background-color,color]`, not `transition-all` or `transition-colors`.
- **Nothing plays on first render.** Selected tabs, checked boxes and open sections appear in place.
- **Hover is for pointers.** Wrap hand-written `:hover` rules in `@media (hover: hover)`. Tailwind's `hover:` does this
  already.
- **Respect reduced motion.** Movement and scale go away; the state change stays.
- **Leave no trace.** Don't keep a `transform`, `filter` or `will-change` on something at rest. It softens the text.

## Shared classes

These come with `globals.css`. Use them before writing new keyframes.

| Class | What it does |
| --- | --- |
| `bh-press` | Shrinks to 97% while pressed, 95% for icon buttons. Fades color, background and opacity. |
| `bh-popup-motion` | Opens a menu or popover from its trigger, from `data-state` |
| `bh-dialog-motion`, `bh-backdrop-motion` | Opens a dialog and its backdrop |
| `bh-slideout-motion` | Slides a panel in from its side, mirrored in RTL |
| `bh-tooltip-motion` | Opens a tooltip. Moving along a row of triggers doesn't replay it. |
| `bh-page-motion` | Slides new content in from the side the person moved to, such as the next month |
| `bh-check-motion` | Draws a check mark in, and clears it quickly |

A trigger that opens a menu, listbox, popover, hover card or tooltip keeps its size when pressed, because the surface
is placed against it. These triggers do this on their own. For anything else, add `data-press="still"`.

## Sliding selection

`useSlidingIndicator` slides the selected background from the old item to the new one. Tabs, Segmented Control, Button
Group and Pagination use it.

```tsx
const ref = useSlidingIndicator(forwardedRef, { selected: '[aria-pressed="true"]', look: "fill" })

return <div className="relative isolate" ref={ref}>{items}</div>
```

It adds nothing at rest. During the change, a copy of the selected look moves between the two items, and the new item
takes over when it lands. A second change on the way continues from where the copy is. It doesn't run with reduced
motion, or when several items are selected.

## Check

`playground/src/test/motion-contract.test.ts` checks these rules in every component: named properties, instant focus
rings, the curve for movement, gated hover, and exits that are shorter than entrances.
