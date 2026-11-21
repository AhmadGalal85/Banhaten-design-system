# Layout

Layout sets the breakpoints, the page grid, the app regions and the width scale.
The 4px spacing scale decides the space between things; layout decides how wide
things are. The playground's **Foundation › Layout** page shows every value live.

## Breakpoints

Banhaten uses Tailwind's default breakpoints, so `md:` in a class and
`--bh-breakpoint-md-768` mean the same width.

| Token | Min width | Tailwind |
| --- | ---: | --- |
| `--bh-breakpoint-sm-640` | 640px | `sm:` |
| `--bh-breakpoint-md-768` | 768px | `md:` |
| `--bh-breakpoint-lg-1024` | 1024px | `lg:` |
| `--bh-breakpoint-xl-1280` | 1280px | `xl:` |
| `--bh-breakpoint-2xl-1536` | 1536px | `2xl:` |

CSS media queries cannot read variables, so a component stylesheet writes the
number and mirrors the token. Use `min-width: 640px` or `max-width: 639.98px`
(the next breakpoint minus 0.02px). Never invent an in-between breakpoint.

## Window sizes and grid

The breakpoints group screens into three window sizes, the same split Material
uses. Each has its own column count, outer margin and gutter.

| Window | Width | Columns | Margin | Gutter |
| --- | --- | ---: | ---: | ---: |
| Compact | Below 640 | 4 | 16 | 16 |
| Medium | 640 to 1023 | 8 | 24 | 24 |
| Expanded | 1024 and up | 12 | 32 | 24 |

Tokens: `--bh-layout-columns-{compact|medium|expanded}`,
`--bh-layout-margin-*` and `--bh-layout-gutter-*`.

Use the column grid inside the main area for dashboards, forms and card grids.
Use CSS grid or Tailwind's `grid-cols-*` with the gutter token. Banhaten ships no
Grid or Flex component.

## App regions

| Region | Width | Token |
| --- | --- | --- |
| Sidebar | 288 | `--bh-layout-sidebar-width` |
| Main | Fills the rest; content stops at 1280 | `--bh-layout-page-max` |
| Side panel | 384, or 512 when wide | `--bh-layout-panel-width`, `--bh-layout-panel-width-wide` |

The sidebar and side panel keep their width; only the main area stretches.

## Content widths

| Content | Max width | Token | Why |
| --- | ---: | --- | --- |
| Long text | 576 | `--bh-layout-prose-max` | About 70 characters at 15px, inside the 50–75 range readability research recommends. |
| Chat thread | 768 | `--bh-layout-thread-max` | ChatGPT, Claude and Gemini all cap the conversation column near 768. |
| Page | 1280 | `--bh-layout-page-max` | Page content stops growing on wide screens. |

## Width scale

Ten widths on the 8px grid, named like Tailwind's container sizes, so
`--bh-width-sm-384` and `max-w-sm` are both 384px. The one extra step, `4xs`
224, is Tailwind's `w-56`.

| Token | Width | Used for |
| --- | ---: | --- |
| `--bh-width-4xs-224` | 224 | Menus, small popovers |
| `--bh-width-3xs-256` | 256 | Date picker, hover card |
| `--bh-width-2xs-288` | 288 | Medium popover, scrubber, sidebar |
| `--bh-width-xs-320` | 320 | Inputs, select, textarea, slider, narrow sheet |
| `--bh-width-sm-384` | 384 | AI and chat blocks, large popover, side panel |
| `--bh-width-md-448` | 448 | Small modal, cards, chat panel |
| `--bh-width-lg-512` | 512 | Alerts, file upload, wide side panel |
| `--bh-width-xl-576` | 576 | Medium modal, long text |
| `--bh-width-2xl-672` | 672 | Large modal, command menu |
| `--bh-width-3xl-768` | 768 | Chat thread column |

## Rules

1. **One width scale.** Every fixed width comes from the width scale. Nothing in
   between, and no widths built by adding spacing steps (`384 + 256 + 64 − 4`).
2. **Fill by default.** Inline components (cards, alerts, inputs, AI blocks) fill
   their container. Their scale width is a default and the Figma display width.
3. **Fixed only when floating.** Popovers, menus, tooltips, modals, sheets and
   toasts take a fixed scale width, capped at `--bh-layout-floating-max`
   (screen width minus 32).
4. **One width per family.** Components in the same family share a width, so a
   Tool Call, an Approval card and a Chat Message line up.
5. **Hug, don't measure.** Things that size to their text, like buttons and
   chips, hug their content. Never hard-code a measured width.
6. **Change shape on small screens.** Below 640, modals and side panels become
   full-width or bottom sheets instead of shrinking.

In Figma, each component set is drawn at its family's scale width, instances
use Fill, and frames use the **Layout/Compact**, **Layout/Medium** and
**Layout/Expanded** grid styles.

## Moved onto the scale

These widths predate the rules and moved onto the scale on 21 November 2026,
in code and in the Figma library. AI blocks (Tool Call, Approval card, Agent
Input, Task List, Chat Message) already fill their container in code; in Figma
they are all drawn at sm 384, and the Conversation at md 448.

| Component | Before | Now |
| --- | --- | --- |
| Menu | 228 | 4xs 224 |
| Menu item (default, multiline) | 355, 402 | sm 384 |
| Date picker trigger | 260 | 3xs 256 |
| Stepped slider | 248 | 3xs 256 |
| Sidebar | 280 | 2xs 288 |
| Sidebar user preview | 232 | 4xs 224 |
| Checkbox card, Radio card | 338 | xs 320 |
| File Upload (small) | 343 | xs 320 |
| Thinking Reasoning | 360 | sm 384 |
| Progress slider md | 360 | sm 384 |
| Steps (vertical items) | 400 | sm 384 |
| Steps (vertical) | 240 | 3xs 256 |
| Card (vertical) | 420 | md 448 |
| Modal and Alert Dialog sm | 440 | md 448 |
| Alert (compact, expandable) | 470, 500 | lg 512 |
| Progress slider lg | 472 | lg 512 |
| File Upload | 500 | lg 512 |
| Sheet and Slideout | 340, 400, 500 | xs 320, sm 384, lg 512 |
| Slideout on mobile | 375 | Fills its screen |
| Modal and Alert Dialog md | 560 | xl 576 |
| Activity Feed, Timeline (narrow) | 600 | xl 576 |
| Command | 640 | 2xl 672 |
| Modal and Alert Dialog lg | 700 | 2xl 672 |
| Card (horizontal), Steps (horizontal), Timeline (horizontal) | 1020, 900, 1000 | Fill the container (Figma draws them at lg 1024) |
| Figma only: Menu item (label, caption, call to action) | 240 | 4xs 224 |
| Figma only: Card profile | 300 | 2xs 288 |
| Figma only: Timeline items (vertical, horizontal) | 500, 240 | lg 512, 3xs 256 |
| Figma only: Slideout slot content | 300, 389, 425 | The panel width minus its padding (280 small, 464 large) |

A new component width that is not on the scale needs a reason in its doc.

## Sources

- Carbon 2x Grid (16 columns), Atlassian grid (12 columns), Material 3 window
  size classes (600 / 840) and panes, Ant Design Grid (24 columns).
- Tailwind container scale and default breakpoints.
- Baymard and Mary Dyson on line length.
- ChatGPT, Claude and Gemini conversation widths, read from their CSS by
  community width-override scripts (not official specs).
