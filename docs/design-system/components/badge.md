# Badge

Badge is a compact status, count, classification, or metadata primitive. It supports light, outline, and solid styles; semantic color families; dot, flag, leading icon, trailing icon, numeric, and split-action compositions; and RTL-safe layout.

## API

```tsx
<Badge color="green">Active</Badge>
<Badge color="blue" type="dot">New</Badge>
<Badge color="neutral" type="trailing-icon" splitAction>
  Filter
</Badge>
```

| Prop | Values | Default |
| --- | --- | --- |
| `style` | `light`, `outline`, `solid` | `light` |
| `color` | `neutral`, `blue`, `green`, `amber`, `danger`, `purple`, `fuchsia`, `rose`, `sky`, `golden` | `neutral` |
| `type` | `default`, `leading-icon`, `trailing-icon`, `dot`, `flag` | `default` |
| `size` | `sm`, `lg` | `sm` |
| `splitAction` | `boolean` | `false` |

## Token Contract

Badge uses semantic content, background, border, radius, typography, icon, opacity, and focus tokens. Provider or brand colors should be added through semantic aliases, not raw literals.

## RTL

Use `data-icon="inline-start"` or `data-icon="inline-end"` on icons. Directional arrows should also set `data-rtl-flip="true"`.

## Accessibility

Badges are usually descriptive text. Do not use color alone for critical status; include a readable label such as `Failed`, `Warning`, or `Active`.
