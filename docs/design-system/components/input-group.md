# Input Group

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Input Group provides a tokenized shell for text inputs with protocol add-ons, prefixes, suffixes, and inline actions.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Inputs with a fixed prefix or suffix such as https://, a currency, or a unit
- An input with an attached inline action, such as copy, reveal, or send

### Avoid

- A plain text field with an icon; use Input with leadingIcon or trailingIcon
- Combining two editable fields in one shell; use two Fields
<!-- usage-guidance:end -->

## API

```tsx
<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <InputGroupInput aria-label="Workspace URL" />
  <InputGroupButton>Save</InputGroupButton>
</InputGroup>
```

| Part | Purpose |
| --- | --- |
| `InputGroup` | shared input shell |
| `InputGroupAddon` | prefix or suffix content |
| `InputGroupInput` | native input |
| `InputGroupButton` | inline action that fills the field height edge to edge, so the group stays 32px (`sm`) or 36px (`md`) |

| Prop | Values |
| --- | --- |
| `size` | `sm`, `md` |
| `variant` | `default`, `soft` |
| `state` | `default`, `error` |

## Token Contract

Input Group fills its container, like every Banhaten form field; where the container sizes to its content it is `320px` (`--bh-input-width`). Give it a width class such as `className="w-80"` to fix it. It reuses Banhaten input height, radius, border, shadow, typography, and focus tokens. `InputGroupInput` starts its text 12px from the edge (`--bh-input-content-padding-x` plus `--bh-input-value-inset`) and ends it 8px before the next part, matching Input.

## RTL

Use logical add-on order. Border placement uses logical inline sides.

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

Give `InputGroupInput` an accessible label through `aria-label`, `aria-labelledby`, or a surrounding Field.

## Install

```bash
npx banhaten add input-group
```

## Examples

Primary registry example: `examples/input-group-demo.tsx`.

Open the live component page or run `npx banhaten docs input-group` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Add-ons and input segments use logical borders and inherited direction.
- `textDirection`: Input text uses text-start so mixed Arabic and English values align naturally.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **InputGroup** buttons fill the group's height, so a group with a button stays 32 or 36px instead of growing to 44px.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/input-group.tsx: InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, inputGroupVariants` |
| `parts` | `InputGroup`, `InputGroupInput`, `InputGroupAddon`, `InputGroupButton` |
| `registryDependencies` | `button` |
| `sizes` | `sm`, `md` |
| `states` | `default`, `error` |
| `tokens` | `--bh-border-danger-strong`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-input`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-input-border`, `--bh-input-content-padding-x`, `--bh-input-focus-line`, `--bh-input-group-line`, `--bh-input-md-height`, `--bh-input-radius`, `--bh-input-sm-height`, `--bh-input-soft-line`, `--bh-input-value-inset`, `--bh-input-width`, `--bh-interactive-input-default`, `--bh-interactive-input-disabled`, `--bh-interactive-input-soft`, `--bh-press-scale-current`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-z-raised`, `--elevation-component-default`, `--elevation-component-focus-ring`, `--elevation-input` |
| `variants` | `default`, `soft` |
<!-- registry-contract:end -->
