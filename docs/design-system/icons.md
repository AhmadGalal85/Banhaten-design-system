# Icons

Every icon is on the `Icons` page of the playground, with search, groups and both styles.

## Decision

Banhaten uses its own icons: 432 of them, each drawn as an outline and a filled icon on one 24px grid. They replaced Google Material Symbols on 2026-12-25. The same drawings are on the `Banhaten Icons` page of the Figma library.

The icons are one file, `icons.tsx`. It installs with the first component you add, and there is no icon package to install:

```tsx
import { CheckCircleFilledIcon, SearchIcon } from "@/components/ui/icons"
```

- The name is the Figma name plus `Icon`: `calendar_today` is `CalendarTodayIcon`, and its filled version is `CalendarTodayFilledIcon`. The ending keeps an icon from clashing with a component such as `Menu`, `Tag` or `Table`.
- The outline is the default. Use the filled icon for a selected or finished state, and for marks that must read as solid, such as a radio dot or a verified badge.
- Give every icon a size, with a class or through the slot it sits in. An icon with no size follows the text size (`1em`).
- Outlines are 1.8 wide on the 24px grid, which is 1.5px at the default 20px. The width sits on the shape itself, so `strokeWidth` on the icon does nothing. The `--bh-icon-stroke-*` tokens remain for drawn graphics such as the spinner.
- Icons are hidden from screen readers. Pass `title`, `aria-label` or `aria-labelledby` when an icon stands alone and needs a name.
- Unused icons are left out of an app's production build.
- The set has no brand logos in code. Keep provider logos as their own SVGs.

About 30 icons started from a Material Symbols shape and were redrawn. Material Symbols is licensed under Apache 2.0, so keep the credit in `icons.tsx`.

The spinner, the menu spinner and the Approval Card countdown pie are still drawn by hand: they are animated graphics, not icons from a set.

## Smoothing small curves

At 150% scaling in Chrome on Windows, a smooth SVG curve can show visible steps. In the Featured Icon examples we measured only three shades between the icon and its background. Changing the icon weight or adding a stroke changes the drawing without addressing how the browser paints the edge.

For a single static Banhaten icon in a fixed, centered flex slot, put `bh-smooth-icon` on the slot. Featured Icon, dialog and status icons already use it. The browser can paint the glyph at twice its size and scale it back to the original dimensions on screens up to 2dppx.

```tsx
<span className="bh-smooth-icon inline-flex size-[var(--bh-icon-slot-size-default)] shrink-0 items-center justify-center">
  <CheckCircleIcon className="size-[var(--bh-icon-size-default)]" />
</span>
```

Keep inline, percentage-sized and animated icons on their usual rendering path. The larger layout box needs a fixed slot, and each smoothed icon can use a separate compositor layer. Avoid enabling it across dense lists or tables.

## Default Geometry Contract

Default UI icons use `--bh-icon-size-default` (`20px`) in `--bh-icon-slot-size-default` (`20px`), so `--bh-icon-slot-inset-default` is `0`. Input and Select field icons (leading, trailing info, chevron) are 20px too. The glyph returned from 18px to 20px on 2026-11-21 to match the Figma library; the slot did not change, so alignment, gaps, and control dimensions stay the same. Intentional 12px, 16px, 24px, brand-logo, avatar, spinner, and control-indicator sizes remain component-specific.
