# Field

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Field composes labels, controls, descriptions, and validation errors into accessible form rows. It gives Banhaten a shared form anatomy without forcing a validation library.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Every form row that needs a label, a control, help text, and an error message wired for accessibility
- Grouped controls under a legend, such as a set of checkboxes or a date range

### Avoid

- Search or filter inputs in a toolbar that have no visible label; use the control alone with an accessible name
- Read-only key-value details; use Attribute
<!-- usage-guidance:end -->

## API

```tsx
<Field invalid>
  <FieldLabel>Email</FieldLabel>
  <FieldControl>
    <Input state="error" />
  </FieldControl>
  <FieldError>Enter a valid email address.</FieldError>
</Field>
```

| Part | Purpose |
| --- | --- |
| `Field` | row context, ids, invalid and disabled state |
| `FieldLabel` | label connected to the control id |
| `FieldControl` | `asChild` slot that wires id and ARIA state |
| `FieldDescription` | helper text |
| `FieldError` | validation message with alert role |
| `FieldSet`, `FieldLegend`, `FieldGroup`, `FieldContent` | grouped form layout |

A vertical Field stacks label, control, and description or error with a 6px gap (`--bh-space-sm-6`), the same label and helper spacing as a plain Input, so a labelled 36px Input with helper text is 88px tall either way.

## Validation Pattern

Use native state for plain forms, or map your validation library state into `invalid`, `FieldError`, and the child control state.

```tsx
<Field invalid={Boolean(errors.email)}>
  <FieldLabel>Email</FieldLabel>
  <FieldControl>
    <Input state={errors.email ? "error" : "default"} />
  </FieldControl>
  {errors.email ? <FieldError>{errors.email.message}</FieldError> : null}
</Field>
```

## Token Contract

Field uses Banhaten spacing, content, danger, field, typography, and disabled tokens. Child controls keep ownership of their own surface tokens.

## RTL

Field uses logical grid and text-start alignment. Horizontal and responsive orientations mirror naturally under inherited `dir`.

## Install

```bash
npx banhaten add field
```

## Examples

Primary registry example: `examples/field-demo.tsx`.

Open the live component page or run `npx banhaten docs field` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `layout`: Vertical, horizontal, and responsive layouts use CSS grid and logical text alignment so field rows mirror naturally.
- `textDirection`: Labels, descriptions, and errors use dir="auto" through Label and field text parts.
- `semantics`: FieldControl wires the generated control id, invalid state, disabled announcement, and description/error ids into the child control.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

This component relies on `@radix-ui/react-slot` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.13.1 (2026-11-19)

- **Migration:** Field messages: `Input`, `Textarea` and `InputOTP` take `message`; `NativeSelect` and `Autocomplete` take `helperText`. On `Input`, `helperText` isn't a prop and reaches the DOM.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/field.tsx: Field, FieldContent, FieldControl, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet` |
| `parts` | `Field`, `FieldLabel`, `FieldControl`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldSet`, `FieldLegend`, `FieldContent` |
| `registryDependencies` | `label` |
| `features` | `generated ids`, `control slot`, `description text`, `error text`, `field groups`, `validation mapping` |
| `orientations` | `vertical`, `horizontal`, `responsive` |
| `states` | `default`, `invalid`, `disabled` |
| `tokens` | `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-space-17xl-288`, `--bh-space-3xl-16`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-text-body-md-semibold-font-size`, `--bh-text-body-md-semibold-font-weight`, `--bh-text-body-md-semibold-letter-spacing`, `--bh-text-body-md-semibold-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height` |
<!-- registry-contract:end -->
