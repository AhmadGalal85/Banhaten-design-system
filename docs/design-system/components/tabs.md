# Tabs

Tabs is currently an expanded-tier local navigation composition with underline, segmented, and rounded treatments across size, full-width behavior, controlled state, LTR, and RTL.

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

Tabs uses expanded-tier tab CSS variables for sizes, spacing, border, radius, active indicators, surfaces, and content states. It should be promoted to core only after the interaction contract is Radix-backed.

## RTL

Tabs accepts `dir="rtl"` and mirrors layout through inherited direction. Labels should remain short enough for each treatment and viewport.

## Accessibility

The current expanded implementation renders tab roles and selected state. The public core version should use Radix Tabs so keyboard behavior, roving focus, and panel relationships are complete.
