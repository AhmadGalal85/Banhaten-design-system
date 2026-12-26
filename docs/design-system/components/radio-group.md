# Radio Group

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=197-46365), main components [Radio](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=197-46439), [Radio Label](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=197-46405).
<!-- component-status:end -->

Radio Group is the native-input single-choice primitive. It includes `Radio`, `RadioField`, `RadioGroup`, and `RadioGroupItem` for grouped labels, descriptions, errors, disabled state, controlled or uncontrolled values, and horizontal or vertical layout.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Choosing exactly one option from two to about seven visible choices
- Form choices where every option should be read before deciding

### Avoid

- Long option lists; use Select or Autocomplete
- Multiple selections; use Checkbox
- Choices that apply immediately in a toolbar; use Segmented Control
<!-- usage-guidance:end -->

## API

```tsx
<RadioGroup
  label="Gym membership"
  defaultValue="monthly"
  orientation="vertical"
>
  <RadioGroupItem value="monthly" label="Monthly" />
  <RadioGroupItem value="annual" label="Annual" />
</RadioGroup>
```

| Prop | Values |
| --- | --- |
| `value`, `defaultValue` | controlled or uncontrolled value |
| `orientation` | `vertical`, `horizontal` |
| `state` | `default`, `error`, `disabled` |
| `label`, `description`, `errorMessage` | `ReactNode` |
| `controlPosition` | `start`, `end` on field/item rows |

## Token Contract

Radio Group uses Banhaten radio control, field gap, group spacing, text, helper, error, disabled, border, and focus tokens.

A checked radio is a solid `--bh-interactive-radiobutton-default` circle with no ring and a 6px `--bh-bg-default` center dot; hovering it, or its field row, switches the fill to `--bh-interactive-radiobutton-hover`. An unchecked radio keeps its `--bh-border-input` ring on hover. In a field row the label and description sit 4px apart, and the text sits 10px from a leading radio and 12px from a trailing one.

## RTL

`RadioField` and `RadioGroupItem` use logical start/end control placement. Labels, descriptions, and error text use `dir="auto"` and tokenized typography.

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

The group uses `fieldset`, shared native radio names, label wrapping, and platform keyboard behavior. Provide visible error text when the group is invalid.

## Install

```bash
npx banhaten add radio-group
```

## Examples

Primary registry example: `examples/radio-group-demo.tsx`.

Open the live component page or run `npx banhaten docs radio-group` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `controlPlacement`: RadioField and RadioGroupItem use start/end control placement so the radio mirrors correctly in RTL.
- `textDirection`: Group labels, item labels, descriptions, and error text use dir="auto" with tokenized body typography.
- `semantics`: Uses native radio inputs with a shared group name, fieldset grouping, and label wrapping for platform keyboard and form behavior.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Radio**:
  - Checked radios have no ring and take the hover fill.
  - Invalid radios show the danger ring.
  - The dot uses `--bh-bg-default`.
  - The label-to-description gap is 4px, and trailing labels sit 12px from the control.
- **Changed:** **Radio**: a 2px inside ring at 30% under its 1px brand border. **Toggle and Tag**: a 3px ring at 30%. **Slider thumb**: a 4px inside ring at 30%.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/radio-group.tsx: Radio, RadioField, RadioGroup, RadioGroupItem, radioControl, radioField, radioGroupItems, radioGroupRoot, radioRoot` |
| `parts` | `Radio`, `RadioField`, `RadioGroup`, `RadioGroupItem` |
| `registryDependencies` | None |
| `controlPositions` | `start`, `end` |
| `orientations` | `vertical`, `horizontal` |
| `states` | `default`, `error`, `disabled` |
| `tokens` | `--bh-bg-default`, `--bh-bg-disabled`, `--bh-border-brand-strong`, `--bh-border-danger-strong`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-input`, `--bh-border-width-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-press`, `--bh-easing-emphasized`, `--bh-focus-ring-width`, `--bh-interactive-radiobutton-default`, `--bh-interactive-radiobutton-hover`, `--bh-opacity-0`, `--bh-radio-control-border`, `--bh-radio-control-fill`, `--bh-radio-control-fill-width`, `--bh-radio-group-message-max-width`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-z-raised`, `--elevation-component-default`, `--elevation-radio-control`, `--elevation-radio-focus` |
<!-- registry-contract:end -->
