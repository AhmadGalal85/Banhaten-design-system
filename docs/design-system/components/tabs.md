# Tabs

Tabs is a Radix-backed local navigation primitive with underline, segmented, and rounded treatments across size, full-width behavior, controlled state, LTR, and RTL.

## API

```tsx
<Tabs
  ariaLabel="Project sections"
  items={["Overview", "Activity", "Settings"]}
  variant="underline"
/>
```

| Prop | Values |
| --- | --- |
| `variant` | `underline`, `segment`, `rounded` |
| `size` | `md`, `sm`, `xs` |
| `fullWidth` | `boolean` |
| `activeIndex`, `defaultActiveIndex` | controlled or uncontrolled index |
| `onActiveIndexChange` | selected-index callback |

## Token Contract

Tabs uses Banhaten tab CSS variables for sizes, spacing, border, radius, active indicators, surfaces, and content states.

## RTL

Tabs accepts `dir="rtl"` and mirrors layout through inherited direction. Labels should remain short enough for each treatment and viewport.

## Accessibility

Tabs uses Radix Tabs so keyboard behavior, roving focus, activation mode, trigger state, and panel relationships come from the primitive.
