# Toggle

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=175-23377), main components [Toogle](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=175-23379), [Toggle label](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=175-23443).
<!-- component-status:end -->

Toggle is a Radix Switch-backed boolean control. It supports sm and md switch geometry, active and disabled states, labeled leading or trailing compositions, supporting text, and inherited RTL direction.

The implementation follows the Figma components at `Design system 3.0 Copy / Toogle` (`175:23379`) and `Toggle label` (`175:23443`).

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A setting that takes effect immediately when switched, such as notifications on or off
- Settings lists where each row turns one feature on or off

### Avoid

- Choices that apply only after Save or Submit; use Checkbox
- More than two options; use Radio Group or Segmented Control
- Triggering an action; use Button
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Use Toggle for a setting that takes effect the moment it is switched, such as notifications on or off. | Use Toggle in a form that applies on Save. Use Checkbox there. |
| Use ToggleField, so the label names the switch and clicking it switches too. | Place a bare Toggle next to separate text that does nothing when clicked. |
| Use Radio Group or Segmented Control when there are more than two options. | Use several toggles for what is really one choice. |
<!-- do-dont:end -->

## API

Use `Toggle` for standalone controls with an accessible label.

```tsx
<Toggle aria-label="Train delay alerts" defaultChecked />
```

Use `ToggleField` when the visible label and supporting text should name the switch.

```tsx
<ToggleField
  defaultChecked
  controlPosition="end"
  label="Train delay alerts"
  description="Get a text when your train is late."
/>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `sm`, `md` |
| `ToggleField controlPosition` | `start`, `end` |
| `disabled` | `boolean` |

In `ToggleField` the text sits 10px from a leading switch and 12px from a trailing one, as in the Figma Toggle label.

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
| Focus ring | `--elevation-social-button-focus-ring` |

Text uses body-sm for labels and body-xs for supporting text. ToggleField uses logical start/end placement so label order and thumb motion mirror in RTL.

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

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

This component relies on `@radix-ui/react-switch` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** **Toggle**: the handle goes just past the end when it turns on, then settles.

### 0.14.0 (2026-11-30)

- **Removed:** Toggle no longer has a handle icon. The `showIcon` prop on `Toggle` and `ToggleField`, which drew a check or an X inside the handle, is gone, along with the `--bh-toggle-icon-size-sm` and `--bh-toggle-icon-size-md` tokens. The Figma Toggle has no icon variant either.
- **Migration:** Toggle icon: remove `showIcon` from `Toggle` and `ToggleField`. TypeScript flags it; the switch looks the same without it, minus the check or X.

### 0.12.0 (2026-11-17)

- **Changed:** **Toggle**: trailing labels sit 12px from the switch.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/toggle.tsx: Toggle, ToggleField, toggleFieldVariants, toggleVariants` |
| `parts` | `Toggle`, `ToggleField` |
| `registryDependencies` | None |
| `features` | `leading label`, `trailing label`, `supporting text` |
| `sizes` | `sm`, `md` |
| `states` | `unchecked`, `checked`, `hover`, `focused`, `disabled` |
| `tokens` | `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-duration-moderate`, `--bh-easing-emphasized`, `--bh-easing-pop`, `--bh-interactive-switch-active`, `--bh-interactive-switch-active-disabled`, `--bh-interactive-switch-active-hover`, `--bh-interactive-switch-default`, `--bh-interactive-switch-disabled`, `--bh-interactive-switch-handle`, `--bh-interactive-switch-handle-disabled`, `--bh-interactive-switch-hover`, `--bh-menu-switch-handle-size`, `--bh-menu-switch-height`, `--bh-menu-switch-padding`, `--bh-menu-switch-width`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xxs-2`, `--bh-surface-ring`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-toggle-handle-size`, `--bh-toggle-offset`, `--elevation-03-ring`, `--elevation-03-shadow`, `--elevation-component-focus-ring-md` |
<!-- registry-contract:end -->
