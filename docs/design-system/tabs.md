# Tabs

Tabs switch between peer views while keeping the user in the same context.

The implementation follows the Figma component at `Design system 3.0 Copy / Tabs` (`225:9832`). It supports every variant in the matrix: `underline`, `segment`, and `rounded`; `lg`, `md`, and `sm`; full-width and hug-content layouts; LTR and RTL.

## API

```tsx
<Tabs
  variant="underline"
  size="lg"
  fullWidth={false}
  dir="ltr"
  items={["Tab item", "Tab item", "Tab item", "Tab item", "Tab item"]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `underline`, `segment`, `rounded` | `underline` |
| `size` | `sm`, `md`, `lg` | `md` |
| `fullWidth` | `boolean` | `false` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `items` | `string[]` | five `Tab item` labels |
| `activeIndex` | `number` | uncontrolled |
| `defaultActiveIndex` | `number` | `0` |
| `onActiveIndexChange` | `(index: number) => void` | none |

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

- Backgrounds: `--bh-bg-neutral-subtle`, `--bh-bg-default`
- Borders: `--bh-border-default`
- Content: `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-subtle`
- Shape: `--bh-radius-md-6`, `--bh-radius-lg-8`, `--bh-radius-full`

## Pixel Rules

- Text is Inter `14px / 20px` (body-sm).
- Active labels use weight `500`; inactive labels use weight `400`.
- Segment and rounded containers use `2px` padding and `2px` item gaps.
- Underline containers use a `1px` default bottom border and `16px` item gaps.
- Active underline tabs use a `2px` `#245ded` bottom border.
- Segment selected tabs use a pill radius; rounded selected tabs use `6px`.
- Selected segment and rounded tabs use white fill plus `0 1px 1px rgba(15, 17, 20, 0.06)`.
- `lg` segment and rounded tabs are `40px` tall inside a `44px` container.
- `md` segment and rounded tabs are `32px` tall inside a `36px` container.
- `sm` segment and rounded tabs are `28px` tall inside a `32px` container.
- `lg` underline rows are `56px`; `md` and `sm` underline rows are `48px`.
- Full-width tabs stretch equally while every label fits. Intrinsic label width is the minimum; narrower rows scroll horizontally instead of shrinking triggers beneath their copy.
- Hug-content tabs keep their intrinsic widths and use the same local horizontal overflow behavior under pressure.
- RTL uses `dir="rtl"` on the tablist so the active first item appears on the right edge.
