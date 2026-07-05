# Timeline

Timelines show ordered progress or dated events. Use `Timeline` for a complete sequence and `TimelineItem` when a consumer needs to compose a custom layout.

Figma references:

- `TimelineVetical`, node `572:6768`
- `TimeLineHorizontal`, node `584:4501`
- `TimelineVerticalItem`, node `572:6444`
- `TimelineHorizontalItem`, node `582:4214`

## Variants

| Prop | Values |
| --- | --- |
| `orientation` | `vertical`, `horizontal` |
| `variant` | `default`, `icon` |
| `state` | `finished`, `active`, `inactive` |
| `dir` | `ltr`, `rtl` |

The Figma source includes vertical timelines with seven steps and horizontal timelines with six steps. Code accepts any `steps` array.

## API

```tsx
<Timeline
  orientation="vertical"
  variant="default"
  dir="ltr"
  steps={[
    { label: "Label", caption: "Caption", date: "Mar 15. 2050", state: "finished" },
    { label: "Label", caption: "Caption", date: "Mar 15. 2050", state: "active" },
    { label: "Label", caption: "Caption", date: "Mar 15. 2050", state: "inactive" },
  ]}
/>
```

`TimelineStep` supports `label`, `caption`, `date`, `topDate`, `bottomDate`, `state`, `icon`, and visibility flags for leading/top/bottom dates, caption, connector line, and bottom padding.

## Token Contract

- `--bg-brand-default`: filled icon marker
- `--bg-default`: default marker center
- `--bg-muted`: inactive icon marker
- `--border-brand-strong`: finished connector line
- `--border-default`: active and inactive connector line
- `--content-default`: labels and inactive check
- `--content-subtle`: dates and captions
- `--radius-full`: marker and line radius

## Pixel Rules

- Dates are `12px / 16px`, regular.
- Labels are `15px / 24px`, semibold.
- Captions are `14px / 20px`, regular.
- Default markers reserve a `20px` box with a small circular ring.
- Icon markers are `28px` circles with an 18px check glyph.
- Vertical item gaps use `12px`; horizontal item body spacing uses `10px`.
- Finished connector lines use the brand border color.
- Active and inactive connector lines use the default border color.
- RTL mirrors the date/content placement while preserving source step order.

## Install

```bash
npx banhaten add timeline
```

## Examples

Primary registry example: `examples/expanded/timeline-demo.tsx`.

Open the live component page or run `npx banhaten docs timeline` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.
