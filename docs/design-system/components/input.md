# Input

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=463-6955), main components [Input](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=465-7062).
<!-- component-status:end -->

Input is the text-entry field primitive for forms, filters, search, numeric entry, tags, shortcuts, add-ons, and action-adorned fields. It supports default and soft variants, md/lg sizing, helper and error text, and RTL-safe slot placement.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Text, email, URL, number, and other native text-entry controls
- Search fields composed with a 16px search glyph in the shared 20px icon slot and a compact Shortcut chip

### Avoid

- Calendar date or date-range selection; use DatePicker or DateRangePicker
- Bounded option selection; use Select or Autocomplete
- Showing a generic icon by enabling a semantic icon boolean without choosing the icon
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Give every input a visible label, and use the placeholder only for an example value. | Use the placeholder as the only label. It disappears as soon as someone starts typing. |
| Pass the icon you mean through leadingIcon or trailingIcon. | Turn on the deprecated hasLeadingIcon or hasInformationIcon flags to get an icon. They show the at-sign and information icons, not the icon you mean. |
| Use DatePicker or DateRangePicker for dates, and Select or Autocomplete for a known set of options. | Ask people to type dates or option names into an Input, or fall back to the native date input. |
<!-- do-dont:end -->

## API

```tsx
<Input label="Email" placeholder="name@banhaten.com" />
<Input label="Email" isRequired placeholder="name@banhaten.com" />
<Input state="error" label="Amount" message="Enter a valid amount" />
```

| Prop | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `kind` | `default`, `shortcut`, `add-on`, `inline-add-on`, `tags`, `inline-tags`, `trailing-dropdown`, `leading-dropdown`, `quantity`, `quantity-2`, `trailing-button`, `leading-button` | `default` | Selects the input composition. |
| `variant` | `default`, `soft` | `default` | Selects the input surface. Soft is a fill with no stroke or shadow; the error state adds the 1px danger stroke. InputOTP and Autocomplete soft follow the same rule. |
| `size` | `md`, `lg` | `lg` | Selects the control height. |
| `state` | `default`, `filled`, `error`, `disabled` | `default` | Selects the visual state. |
| `label`, `message` | `ReactNode` | `null` | Their presence enables the corresponding text rows unless explicitly disabled. |
| `isRequired` | `boolean` | `false` | Shows the required marker and sets `aria-required="true"` without enabling native browser validation. Use the native `required` prop when constraint validation is intended. |
| `hasLeadingIcon` | `boolean` | `false` | Set true to show the default at-sign icon. |
| `leadingIcon` | `ReactNode \| false` | `null` | A node enables the 20px leading slot; direct SVG/image glyphs normalize to 16px. `false` removes it. |
| `hasInformationIcon` | `boolean` | `false` | Set true to show the default information icon. |
| `hasLabelInformationIcon` | `boolean` | `false` | Shows the library label's 16px information icon after the label and optional text, like Select and Textarea labels. It does not add the trailing field icon. |
| `trailingIcon` | `ReactNode \| false` | `null` | A node enables the trailing slot; false always removes it. |
| `shortcutKeys` | `readonly string[]` | `["Mod", "K"]` | For `kind="shortcut"`, renders one compact, platform-aware Shortcut chip. |
| `shortcut` | `ReactNode` | `null` | Deprecated compact-chip content escape hatch; prefer `shortcutKeys`. |
| `buttonProps` | `InputActionButtonProps` | `undefined` | Native button events, ref, disabled state, class name, and ARIA attributes for button and dropdown kinds. Defaults to `type="button"`. |
| `decreaseButtonProps`, `increaseButtonProps` | `InputStepperButtonProps` | `undefined` | Native stepper-button props, excluding children and type. Override `aria-label` for localization. Calling `preventDefault()` in `onClick` cancels the step. |
| `value`, `defaultValue`, `onChange` | Native input props | `undefined` | Quantity buttons and typing use the same `onChange` contract. Use `value` with `onChange` for controlled fields, or `defaultValue` for uncontrolled fields. |
| `min`, `max`, `step` | Native number-input props | Native defaults | Quantity kinds always render `type="number"` and use browser stepping rules. With `step="any"`, the buttons step by one while typing remains unrestricted. |

## Quantity and actions

```tsx
const [quantity, setQuantity] = React.useState("1")

<Input
  kind="quantity"
  label="Quantity"
  quantityLabel="Quantity"
  min={0}
  max={10}
  step={1}
  value={quantity}
  onChange={(event) => setQuantity(event.currentTarget.value)}
/>

<Input
  kind="trailing-button"
  label="Search"
  buttonLabel="Search"
  value={query}
  onChange={(event) => setQuery(event.currentTarget.value)}
  buttonProps={{ onClick: () => runSearch(query) }}
/>
```

Quantity buttons do not submit forms. They update uncontrolled values directly,
notify `onInput` and `onChange`, and let the parent accept or reject a controlled
change. Steps that cannot move within the bounds emit no change. `disabled`,
`state="disabled"`, and `readOnly` disable both steppers; per-button `disabled`
can restrict one direction.

Dropdown kinds expose a trigger. Connect the popup action and its accessibility
state through `buttonProps.onClick`, `aria-haspopup`, `aria-expanded`,
`aria-controls`, and `ref`. For a menu library that composes its trigger with
`asChild`, use `InputGroup` with `InputGroupButton` and the library's trigger.
Button events bubble normally and retain button focus.

## Migration

Input no longer adds the default at-sign or information icon when their props are omitted. Add `hasLeadingIcon` or `hasInformationIcon` to retain either previous default, or supply a custom `leadingIcon` or `trailingIcon` to enable that slot. Explicit `false` always removes the corresponding slot.

## Sizing rule

Use Input without a `size` or `density` override in standard product UI. The inherited default is `lg` (36px), and it is the expected treatment for forms, search, filters, and verification flows. Use `density="compact"` only when the surrounding context is genuinely constrained, such as a dense desktop table or a compact toolbar, and apply the same semantic density to the other controls in that row. Do not reduce inputs merely to make a preview or card composition fit.

Input is `320px` wide by default (`--bh-input-width`), the width of the library Input frame. In a form grid or form card, make each field fill its column: pass `className="w-full"`, or set `--bh-input-width: 100%` on the field. Keep the default for a field that stands on its own.

## Token Contract

Input consumes Banhaten field, control, typography, spacing, border, radius, content, disabled, error, and focus tokens. Its default size is `lg` (36px). The `md` and `lg` sizes follow the library Input frame: the field content is padded `8px`, and the value starts `4px` further in when nothing precedes it. So text starts `12px` from the edge, text after a leading icon at `34px`, and trailing icons sit `8px` from the edge. The `comfortable` size keeps `12px` padding. Shortcut Inputs use the same 8px inline padding, 20px icon slot, 16px glyph, and shared compact Shortcut. Leading icons use `--bh-content-subtle`; the trailing info icon stays `--bh-content-muted`. Add-on, button and dropdown segments use logical borders and `body-sm-medium` text (14/20, weight 500). Add-on text sits `12px` (`--bh-input-addon-padding-x`) from each edge in `--bh-content-subtle`. Button and dropdown segments keep `10px` padding plus a `2px` label inset (`--bh-input-segment-label-padding-x`); button labels read `--bh-content-default`, dropdown labels `--bh-content-subtle`. Inline add-on prefix and suffix text uses the same medium style, starting and ending `12px` from the edge.

## RTL

Input uses logical start/end slots and `text-start`. Labels, values, add-ons, tags, and helper text use `dir="auto"` where string copy is rendered.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/src/test/input-actions.test.tsx` (1) |
| Roles, names and states | Tested, 11 tests | `playground/e2e/input-required.spec.ts` (1), `playground/src/test/component-smoke.test.tsx` (2), `playground/src/test/input-actions.test.tsx` (5), `playground/src/test/input-inset.test.tsx` (1), `playground/src/test/input-label-info.test.tsx` (1), `playground/src/test/input-required.test.tsx` (1) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/input-actions.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Connect labels and helper/error text through the component props when possible. `isRequired` communicates the required state to assistive technology without changing form-submission behavior; use native `required` when the browser should enforce the constraint. Use `state="error"` with visible error copy instead of relying only on red borders.

## Install

```bash
npx banhaten add input
```

## Examples

Primary registry example: `examples/input-demo.tsx`.
Controlled quantity and action example: `examples/input-actions-demo.tsx`.

Open the live component page or run `npx banhaten docs input` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textAlignment`: Uses text-start and dir="auto" so Arabic and English labels, values, add-ons, tags, and helper text align naturally.
- `spacing`: Uses logical start/end borders and inherited direction so leading and trailing segments mirror in RTL.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 7; the [changelog](../../../CHANGELOG.md) has the rest.

### Next release

- **Fixed:** `Input`, `Textarea`, `InputOTP`, `NativeSelect` and `Autocomplete` show `message` (or `helperText`) in the error state when no `errorMessage` is given, instead of an empty helper row.

### 0.12.0 (2026-11-17)

- **Added:** Input takes `hasLabelInformationIcon`.
- **Changed:** **Input**:
  - Add-ons use 12px padding (`--bh-input-addon-padding-x`) and 14/20 medium text.
  - Button segment labels use the default text color, and leading icons are `content/subtle`.
  - InputGroup inputs pad 12px at the start.
  - Field rows have a 6px label gap.
  - Native Select values start 12px in.

### 0.6.0 (2026-10-28)

- **Changed:** Input `md` and `lg` text starts 12px from the field edge, as in the library Input frame: 8px content padding plus a 4px value inset, with trailing icons 8px from the edge. It was 10px in `lg` and 8px in `md`. New tokens `--bh-input-content-padding-x` and `--bh-input-value-inset`; `comfortable` is unchanged.
- **Changed:** Input and Select docs explain the 320px default width, the library frame width, and how to make a field fill its form column.

### 0.5.0 (2026-10-16)

- **Changed:** Input quantity steppers now update values using native number-input constraints and change events; button and dropdown compositions expose native action props.

### 0.2.0 (2026-08-08)

- **Changed:** Input and Select no longer invent optional leading, information, or trailing icons when those props are omitted; explicit flags retain the previous built-in adornments.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/input-content.ts: getInputDefaultValue, getInputHelperText, getInputPlaceholder, getInputTags, inputCopy`, `components/input.tsx: Input, inputContent, inputControl, inputRoot, inputSurface` |
| `parts` | `Input` |
| `registryDependencies` | `kbd` |
| `props.buttonProps` | `InputActionButtonProps; default null; Native button props for leading/trailing button and dropdown kinds, including onClick, keyboard handlers, ref, disabled, and ARIA attributes. Defaults to type=button; consumers supply the action or popup.` |
| `props.decreaseButtonProps` | `InputStepperButtonProps; default null; Native props for the decrease button, excluding children and type. Supports localized aria-label, ref, and onClick; preventDefault cancels the step. Field disabled and readOnly always disable the stepper.` |
| `props.increaseButtonProps` | `InputStepperButtonProps; default null; Native props for the increase button, excluding children and type. Supports localized aria-label, ref, and onClick; preventDefault cancels the step. Field disabled and readOnly always disable the stepper.` |
| `props.onChange` | `React.ChangeEventHandler<HTMLInputElement>; default null; Receives native input changes from typing and quantity buttons. Quantity kinds use type=number, respect min/max/step, and support controlled value or uncontrolled defaultValue. step=any uses one-unit button increments.` |
| `props.density` | `"compact" \| "default" \| "comfortable"; default "default"; Preferred cross-component sizing contract. Overrides the legacy size prop with 32px, 36px, or 40px control heights.` |
| `props.hasLeadingIcon` | `boolean; default false; Deprecated compatibility alias for showAtSign.` |
| `props.leadingIcon` | `React.ReactNode \| false; default null; Supplies and enables a custom 16px glyph inside the shared 20px leading slot; false always removes the slot.` |
| `props.hasInformationIcon` | `boolean; default false; Deprecated compatibility alias for showInfo.` |
| `props.hasLabelInformationIcon` | `boolean; default false; Shows the library label's 16px information icon after the label and optional text, matching Select and Textarea labels.; since 0.12.0` |
| `props.isRequired` | `boolean; default false; Shows the required marker and exposes aria-required on the input without enabling native browser validation. Use the native required prop when constraint validation is intended.` |
| `props.trailingIcon` | `React.ReactNode \| false; default null; Supplies and enables a custom trailing icon; false always removes the information slot.` |
| `props.showAtSign` | `boolean; default false; Explicitly shows the semantic at-sign affordance when no leadingIcon is supplied.` |
| `props.showInfo` | `boolean; default false; Explicitly shows the semantic information affordance when no trailingIcon is supplied.` |
| `props.shortcutKeys` | `readonly string[]; default "Mod,K"; Renders the shortcut kind as one compact platform-aware Shortcut chip. Use Mod for the primary modifier.` |
| `props.shortcut` | `React.ReactNode; default null; Deprecated compact-chip content escape hatch. Prefer shortcutKeys for a structured platform-aware chord.` |
| `densities` | `compact`, `default`, `comfortable` |
| `kinds` | `default`, `shortcut`, `add-on`, `inline-add-on`, `tags`, `inline-tags`, `trailing-dropdown`, `leading-dropdown`, `quantity`, `quantity-2`, `trailing-button`, `leading-button` |
| `sizes` | `md`, `lg`, `comfortable` |
| `states` | `default`, `filled`, `error`, `disabled` |
| `tokens` | `--bh-border-danger-strong`, `--bh-border-default`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-input`, `--bh-border-width-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-control-md`, `--bh-icon-stroke-225`, `--bh-input-addon-padding-x`, `--bh-input-border`, `--bh-input-chevron-size`, `--bh-input-comfortable-height`, `--bh-input-comfortable-padding-x`, `--bh-input-content-gap`, `--bh-input-content-padding-x`, `--bh-input-helper-gap`, `--bh-input-icon-size`, `--bh-input-icon-slot-size`, `--bh-input-info-icon-size`, `--bh-input-inline-gap`, `--bh-input-inline-tags-gap`, `--bh-input-label-gap`, `--bh-input-lg-height`, `--bh-input-md-height`, `--bh-input-md-padding-x`, `--bh-input-radius`, `--bh-input-segment-gap`, `--bh-input-segment-label-padding-x`, `--bh-input-segment-padding-x`, `--bh-input-stepper-icon-size`, `--bh-input-stepper-width`, `--bh-input-tag-height`, `--bh-input-tag-padding-x`, `--bh-input-value-inset`, `--bh-input-width`, `--bh-interactive-input-default`, `--bh-interactive-input-disabled`, `--bh-interactive-input-soft`, `--bh-interactive-input-soft-disabled`, `--bh-interactive-secondary-default`, `--bh-interactive-secondary-disabled`, `--bh-interactive-secondary-hover`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-z-raised`, `--elevation-component-default`, `--elevation-input`, `--elevation-input-disabled-overlay`, `--elevation-input-focus-overlay`, `--elevation-input-focus-ring`, `--elevation-input-focus-surface`, `--elevation-input-overlay`, `--elevation-input-surface` |
| `variants` | `default`, `soft` |
<!-- registry-contract:end -->
