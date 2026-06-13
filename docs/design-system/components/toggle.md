# Toggle

Toggle is a Radix Switch-backed boolean control. It supports sm and md switch geometry, active and disabled states, optional handle icons, labeled leading or trailing compositions, supporting text, and inherited RTL direction.

The implementation follows the Figma components at `Design system 3.0 Copy / Toogle` (`175:23379`) and `Toggle label` (`175:23443`).

## API

Use `Toggle` for standalone controls with an accessible label.

```tsx
<Toggle aria-label="Enable notifications" defaultChecked />
```

Use `ToggleField` when the visible label and supporting text should name the switch.

```tsx
<ToggleField
  defaultChecked
  controlPosition="end"
  label="Email notifications"
  description="Send product updates and billing activity."
/>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `sm`, `md` |
| `showIcon` | `boolean` |
| `ToggleField controlPosition` | `start`, `end` |
| `disabled` | `boolean` |

## Tokens

Toggle uses the existing Banhaten switch aliases:

| Purpose | Token |
| --- | --- |
| Default track | `--bh-interactive-switch-default` |
| Hover track | `--bh-interactive-switch-hover` |
| Active track | `--bh-interactive-switch-active` |
| Active hover track | `--bh-interactive-switch-active-hover` |
| Disabled track | `--bh-interactive-switch-disabled` |
| Handle | `--bh-interactive-switch-handle` |
| Disabled handle | `--bh-interactive-switch-handle-disabled` |
| Focus ring | `--shadow-social-button-focus-ring` |

Text uses body-md for labels and body-xs for supporting text. ToggleField uses logical start/end placement so label order and thumb motion mirror in RTL.
