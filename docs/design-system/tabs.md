# Tabs

Tabs switch between peer views while keeping the user in the same context.

The implementation follows the Figma component at `Design system 3.0 Copy / Tabs` (`225:9832`). It supports every variant in the matrix: `underline`, `segment`, and `rounded`; `md`, `sm`, and `xs`; full-width and hug-content layouts; LTR and RTL.

## API

```tsx
<Tabs
  variant="underline"
  size="md"
  fullWidth={false}
  rtl={false}
  items={["Tab item", "Tab item", "Tab item", "Tab item", "Tab item"]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `underline`, `segment`, `rounded` | `underline` |
| `size` | `md`, `sm`, `xs` | `md` |
| `fullWidth` | `boolean` | `false` |
| `rtl` | `boolean` | `false` |
| `items` | `string[]` | five `Tab item` labels |
| `activeIndex` | `number` | uncontrolled |
| `defaultActiveIndex` | `number` | `0` |
| `onActiveIndexChange` | `(index: number) => void` | none |

## Token Contract

The component consumes semantic CSS custom properties with Figma fallbacks:

- `--bg-neutral-subtle`: `rgba(88, 123, 140, 0.1)`
- `--bg-default`: `#ffffff`
- `--border-default`: `rgba(22, 64, 112, 0.15)`
- `--content-brand-default`: `#245ded`
- `--content-default`: `#101b2e`
- `--content-subtle`: `#4e596e`
- `--radius-md-6`: `6px`
- `--radius-lg-8`: `8px`
- `--radius-full`: `9999px`

## Pixel Rules

- Text is Inter `15px / 24px`.
- Active labels use weight `500`; inactive labels use weight `400`.
- Segment and rounded containers use `2px` padding and `2px` item gaps.
- Underline containers use a `1px` default bottom border and `16px` item gaps.
- Active underline tabs use a `2px` `#245ded` bottom border.
- Segment selected tabs use a pill radius; rounded selected tabs use `6px`.
- Selected segment and rounded tabs use white fill plus `0 1px 1px rgba(15, 17, 20, 0.06)`.
- `md` segment and rounded tabs are `40px` tall inside a `44px` container.
- `sm` segment and rounded tabs are `36px` tall inside a `40px` container.
- `xs` segment and rounded tabs are `32px` tall inside a `36px` container.
- `md` underline rows are `56px`; `sm` and `xs` underline rows are `48px`.
- Full-width tabs stretch equally inside their parent width.
- RTL uses `dir="rtl"` on the tablist so the active first item appears on the right edge.
