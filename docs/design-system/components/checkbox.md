# Checkbox

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=167-2272), main components [Checkbox](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=167-5467), [Checkbox Label](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=167-5503), [Checkbox Card](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=167-5545).
<!-- component-status:end -->

Checkbox is the binary selection primitive for forms, preferences, batch actions, and card-style options. It includes the base Radix checkbox control plus `CheckboxCard` for labeled option rows.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Selecting any number of options from a list, including none
- A single opt-in or agreement that applies when the form is submitted
- Row selection in tables and lists

### Avoid

- Choosing exactly one option; use Radio Group
- A setting that applies immediately; use Toggle
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Use Checkbox for options that apply when the form is submitted, including a single opt-in or agreement. | Use Checkbox for a setting that applies immediately. Use Toggle. |
| Use CheckboxField, so the label is clickable and names the box. | Put a bare Checkbox next to separate text that does nothing when clicked. |
| Use checkboxes when people can pick any number of options, including none. | Use checkboxes when exactly one option must be picked. Use Radio Group. |
<!-- do-dont:end -->

## API

```tsx
<Checkbox aria-label="Accept terms" />

<CheckboxCard
  title="Order updates"
  description="A text when your order leaves the shop."
  controlPosition="start"
/>
```

| Prop | Values |
| --- | --- |
| `checked` | Radix checkbox checked state |
| `disabled` | `boolean` |
| `CheckboxCard.controlPosition` | `start`, `end` |
| `CheckboxCard.state` | default, selected, disabled |
| `CheckboxField.controlPosition` | `start` (default), `end` |
| `CheckboxField.description` | optional support text under the label |

### Checkbox label

`CheckboxField` is the Figma Checkbox Label: a `label` element that wraps the checkbox and its text, so the whole row toggles it.

```tsx
<CheckboxField label="Friday market deals" />
<CheckboxField
  defaultChecked
  label="Order updates"
  description="A text when your order leaves the shop."
/>
<CheckboxField controlPosition="end" label="Send me a reminder" />
```

- The checkbox sits 8px from the text on either side (`--bh-checkbox-field-gap`), and the description sits directly under the label (`--bh-checkbox-field-content-gap`, 0).
- The label is body-sm regular in `--bh-content-default`. With a description it turns medium, and the description is body-xs regular in `--bh-content-subtle`. A disabled field keeps these text colors, as in Figma and Radio, and only the checkbox shows the disabled state, so the text stays readable.
- Without a description the checkbox centers on the label line; with one it aligns to the top.
- `checked`, `defaultChecked` and `onCheckedChange` take the same values as `Checkbox`, including `"indeterminate"`. `name`, `value` and `required` reach the checkbox; `checkboxProps` and `checkboxClassName` pass anything else to it.

## Token Contract

Checkbox consumes Banhaten control size, radius, component shadow, border, background, content, interactive, disabled, and typography tokens.

## RTL

`CheckboxCard` and `CheckboxField` use logical start/end control placement. Labels and descriptions use tokenized body text and `dir="auto"` for mixed Arabic and English copy.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 4 tests | `playground/e2e/checkbox-contrast.spec.ts` (1), `playground/src/test/close-button-checkbox-field.test.tsx` (3) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Use `CheckboxField`, a native label, or `aria-label` for standalone checkboxes. `CheckboxField` names the checkbox from its label and describes it with the description through `aria-describedby`. Prefer `CheckboxCard` when the selection target needs title and description text inside a bordered card.

## Install

```bash
npx banhaten add checkbox
```

## Examples

Primary registry example: `examples/checkbox-demo.tsx`.

Open the live component page or run `npx banhaten docs checkbox` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `controlPlacement`: The card uses start/end control placement so the checkbox mirrors correctly in RTL.
- `textDirection`: Labels and descriptions use dir="auto" and tokenized body-md/body-sm typography.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** **Checkbox**: the check mark draws in, and unchecking is quicker.

### 0.12.0 (2026-11-17)

- **Added:** `CheckboxField` (exported from `checkbox`) is the Figma Checkbox Label: a label, an optional description and `controlPosition`, and the whole row toggles.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/checkbox.tsx: Checkbox, CheckboxCard, CheckboxField, checkboxCardVariants, checkboxFieldVariants, checkboxVariants` |
| `parts` | `Checkbox`, `CheckboxCard`, `CheckboxField` |
| `registryDependencies` | None |
| `cardPositions` | `start`, `end` |
| `controlPositions` | `start`, `end` |
| `features` | `CheckboxField: the Figma Checkbox Label. A <label> that wraps the checkbox with a body-sm label and optional description (body-xs regular, content-subtle). Gap 8px (--bh-checkbox-field-gap) on either side, no gap between label and description (--bh-checkbox-field-content-gap). The label is regular weight, medium when a description is present. controlPosition start (default) or end; checked/defaultChecked/onCheckedChange accept the indeterminate state; checkboxProps and checkboxClassName reach the inner Checkbox.` |
| `states` | `unchecked`, `checked`, `indeterminate`, `selected`, `disabled` |
| `tokens` | `--bh-bg-default`, `--bh-bg-disabled`, `--bh-bg-raised`, `--bh-bg-raised-hover`, `--bh-border-brand-strong`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-input`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-checkbox-card-border`, `--bh-checkbox-card-border-width`, `--bh-checkbox-card-border-width-active`, `--bh-checkbox-card-border-width-current`, `--bh-checkbox-card-content-gap`, `--bh-checkbox-card-gap`, `--bh-checkbox-card-label-gap`, `--bh-checkbox-card-media-icon-size`, `--bh-checkbox-card-padding`, `--bh-checkbox-card-radius`, `--bh-checkbox-card-text-gap`, `--bh-checkbox-card-width`, `--bh-checkbox-control-border`, `--bh-checkbox-control-radius`, `--bh-checkbox-control-size`, `--bh-checkbox-field-content-gap`, `--bh-checkbox-field-gap`, `--bh-checkbox-icon-size`, `--bh-checkbox-root-size`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-duration-press`, `--bh-interactive-checkbox-content`, `--bh-interactive-checkbox-default`, `--bh-interactive-checkbox-hover`, `--bh-opacity-60`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--elevation-button-focus`, `--elevation-checkbox-card`, `--elevation-checkbox-control`, `--elevation-component-default`, `--elevation-component-focus-ring-sm` |
<!-- registry-contract:end -->
