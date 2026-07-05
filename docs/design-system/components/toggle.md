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

## Install

```bash
npx banhaten add toggle
```

## Examples

Primary registry example: `examples/toggle-demo.tsx`.

Open the live component page or run `npx banhaten docs toggle` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/toggle.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `controlPlacement`: ToggleField uses start/end control placement so the switch and text order mirror in RTL.
- `handleMotion`: The thumb translates with logical direction, so checked state moves to the visual end edge in LTR and RTL.
- `textDirection`: Labels and descriptions use dir="auto" with tokenized body-md/body-xs typography.

## Accessibility

This component relies on `@radix-ui/react-switch` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.
