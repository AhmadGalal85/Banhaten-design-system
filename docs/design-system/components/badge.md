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

## Install

```bash
npx banhaten add badge
```

## Examples

Primary registry example: `examples/badge-demo.tsx`.

Open the live component page or run `npx banhaten docs badge` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `iconPlacement`: Set type="leading-icon" or type="trailing-icon" and use data-icon="inline-start" or data-icon="inline-end". Add splitAction to give a trailing icon its own token-sized compartment.
- `directionalIconFlip`: Use data-rtl-flip="true" on arrows that should mirror.
- `textDirection`: Uses dir="auto" by default for short Arabic and English labels.
- `legacyVariants`: The previous variant prop is still accepted as a compatibility shim.
