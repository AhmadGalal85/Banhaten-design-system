# Icons

The interactive icon explorer is available in the app under the `Icons` section.

## Decision

Banhaten uses Google Material Symbols in the Rounded style at weight 500. Lucide was the first choice and was replaced on 2026-11-23. The weight moved from 400 to 500 on 2026-12-02: the glyphs are drawn for 24px and our default icon is 20px, so at 400 the strokes thinned and, at 150% screen scaling, blurred, especially in the lighter icon colour. Import from `/rounded/500` (outline) and `/rounded/500/filled`.

Components import the icons as React components from `@nine-thirty-five/material-symbols-react`:

```tsx
import { Search as SearchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { CheckCircle as CheckCircleFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"
```

- Import each icon under its Material name plus `Icon` (`Close as CloseIcon`), so it cannot clash with a component such as `Menu`, `Tag` or `Table`. Filled glyphs end in `FilledIcon`.
- The outline glyph is the default. Use the filled glyph for a selected or finished state, and for marks that must read as solid, such as a radio dot or a verified badge.
- Give every icon a size, with a class or through the slot it sits in. An icon with no size follows the text size (`1em`).
- Material glyphs are filled shapes, so `strokeWidth` does nothing on them. The `--bh-icon-stroke-*` tokens remain for drawn graphics such as the spinner.
- Material Symbols has no brand logos. Keep provider logos as their own SVGs.
- The icon package asks for Node 22 or newer.

The spinner, the menu spinner and the Approval Card countdown pie are still drawn by hand: they are animated graphics, not icons from a set.

## Smoothing small curves

At 150% scaling in Chrome on Windows, a smooth SVG curve can show visible steps. In the Featured Icon examples we measured only three shades between the icon and its background. Changing the icon weight or adding a stroke changes the drawing without addressing how the browser paints the edge.

For a single static Material Symbol in a fixed, centered flex slot, put `bh-smooth-icon` on the slot. Featured Icon, dialog and status icons already use it. The browser can paint the glyph at twice its size and scale it back to the original dimensions on screens up to 2dppx.

```tsx
<span className="bh-smooth-icon inline-flex size-[var(--bh-icon-slot-size-default)] shrink-0 items-center justify-center">
  <CheckCircleIcon className="size-[var(--bh-icon-size-default)]" />
</span>
```

Keep inline, percentage-sized and animated icons on their usual rendering path. The larger layout box needs a fixed slot, and each smoothed icon can use a separate compositor layer. Avoid enabling it across dense lists or tables.

## Packs That Were Reviewed

The other serious candidates were:

- `Lucide`: light, consistent, stroke-based icons for modern product UI.
- `Tabler Icons`: the coverage-first option. A huge set with outline and fill, on a familiar 24px grid.
- `Radix Icons`: for very dense component UI where 15px icons need to stay crisp.
- `Phosphor`: expressive weight control, including thin, bold, fill, and duotone variants.

Keep `Simple Icons` as a separate brand-logo source. It should not be the primary UI icon family.

| Pack | Prefix | License | Best for | Variants to compare |
| --- | --- | --- | --- | --- |
| Google Material Symbols | `material-symbols` | Apache-2.0 | Google-style UI, broad coverage | Regular, Rounded, Sharp, Outline, Outline Rounded, Outline Sharp |
| Google Material Icons Classic | `ic` | Apache-2.0 | Existing Material Icons familiarity | Filled/Baseline, Outlined, Rounded, Sharp, Two tone |
| Material Design Icons by Pictogrammers | `mdi` | Apache-2.0 | Maximum utility coverage | Single broad style |
| Radix Icons | `radix-icons` | MIT | Dense controls, primitives, menus | Single 15px style |
| Lucide | `lucide` | ISC | Clean SaaS/product UI | Single outline style |
| Heroicons | `heroicons` | MIT | Tailwind-friendly apps | Outline 24, Solid 24, Solid 20, Solid 16 |
| Tabler Icons | `tabler` | MIT | Broad app coverage | Outline, filled where available |
| Phosphor | `ph` | MIT | Adjustable visual tone | Thin, Light, Regular, Bold, Fill, Duotone |
| Remix Icon | `ri` | Apache-2.0 | Neutral line/fill system icons | Line, Fill |
| Bootstrap Icons | `bi` | MIT | Bootstrap-adjacent apps | Mixed outline/fill names |
| Fluent UI System Icons | `fluent` | MIT | Microsoft-like UI language | Regular, Filled |
| Carbon Icons | `carbon` | Apache-2.0 | Enterprise/data tools | Fixed source sizes in packages |
| Ant Design Icons | `ant-design` | MIT | Enterprise React products | Outlined, Filled, TwoTone |
| Octicons | `octicon` | MIT | Developer tools, GitHub-like UI | 16px and 24px source sizes |
| Feather Icons | `feather` | MIT | Minimal legacy outline style | Single outline style |
| Iconoir | `iconoir` | MIT | Broad modern outline set | Single outline style |
| Flowbite Icons | `flowbite` | MIT | Tailwind/Flowbite apps | Outline, Solid |
| Ionicons | `ion` | MIT | Mobile/app UI | Outline, Filled, Sharp |
| Simple Icons | `simple-icons` | CC0-1.0 | Brand logos only | Single-color brand marks |

## Decision Criteria

- Default UI glyphs at 20px, filling a 20px layout slot.
- Small-control icon clarity at 16px without promoting those intentionally compact glyphs to the default size.
- Menu, dropdown, and table icon legibility in dense rows.
- Visual match with `default`, `rounded`, and `sharp` appearances.
- Variant usefulness: filled states, two-tone states, sharp geometry, or rounded geometry.
- Coverage for navigation, data, files, users, settings, alerts, billing, integrations, and brand logos.
- Licensing and attribution obligations. Keep source license notices in the project when redistributing SVG/source files.

## Default Geometry Contract

Default UI icons use `--bh-icon-size-default` (`20px`) in `--bh-icon-slot-size-default` (`20px`), so `--bh-icon-slot-inset-default` is `0`. Input and Select field icons (leading, trailing info, chevron) are 20px too. The glyph returned from 18px to 20px on 2026-11-21 to match the Figma library; the slot did not change, so alignment, gaps, and control dimensions stay the same. Intentional 12px, 16px, 24px, brand-logo, avatar, spinner, and control-indicator sizes remain component-specific.

## Sources

- Google Material Icons repository: https://github.com/google/material-design-icons
- Iconify collection API: https://iconify.design/docs/api/collection.html
- Radix Icons: https://github.com/radix-ui/icons
- Lucide: https://github.com/lucide-icons/lucide
- Heroicons: https://heroicons.com
- Tabler Icons: https://github.com/tabler/tabler-icons
- Phosphor Icons: https://github.com/phosphor-icons/core
- Remix Icon: https://www.remixicon.com
- Bootstrap Icons: https://icons.getbootstrap.com
- Fluent UI System Icons: https://github.com/microsoft/fluentui-system-icons
- Carbon Icons: https://carbondesignsystem.com/elements/icons/code
- Ant Design Icons: https://www.npmjs.com/package/@ant-design/icons
- Octicons: https://primer.github.io/design/components/icon
- Feather Icons: https://github.com/feathericons/feather
- Iconoir: https://github.com/iconoir-icons/iconoir
- Flowbite Icons: https://flowbite.com/icons
- Ionicons: https://github.com/ionic-team/ionicons
- Simple Icons: https://github.com/simple-icons/simple-icons
