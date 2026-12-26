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
| `kind` | `default`, `shortcut`, `add-on`, `inline-add-on`, `tags`, `inline-tags`, `trailing-dropdown`, `leading-dropdown`, `quantity`, `quantity-2`, `quantity-compact`, `trailing-button`, `leading-button` | `default` | Selects the input composition. |
| `variant` | `default`, `soft` | `default` | Selects the input surface. Soft is a fill with no stroke or shadow; the error state adds the 1px danger stroke. InputOTP and Autocomplete soft follow the same rule. |
| `size` | `sm` (32px), `md` (36px), `lg` (40px) | `md` | Selects the control height, on the same scale as Button. |
| `state` | `default`, `filled`, `error`, `disabled` | `default` | Selects the visual state. |
| `label`, `message` | `ReactNode` | `null` | Their presence enables the corresponding text rows unless explicitly disabled. |
| `isRequired` | `boolean` | `false` | Shows the required marker and sets `aria-required="true"` without enabling native browser validation. Use the native `required` prop when constraint validation is intended. |
| `hasLeadingIcon` | `boolean` | `false` | Set true to show the default at-sign icon. |
| `leadingIcon` | `ReactNode \| false` | `null` | A node enables the 20px leading slot; direct SVG/image glyphs normalize to 16px. `false` removes it. |
| `hasInformationIcon` | `boolean` | `false` | Set true to show the default information icon. |
| `hasLabelInformationIcon` | `boolean` | `false` | Shows the library label's 16px information icon after the label and optional text, like Select and Textarea labels. It does not add the trailing field icon. |
| `trailingIcon` | `ReactNode \| false` | `null` | A node enables the trailing slot; false always removes it. |
| `clearable` | `boolean` | `true` for `type="search"`, else `false` | Shows a clear (×) button at the end of the field once it has a value. It empties the field through `onChange` and returns focus to it. Hidden when disabled or read-only. The browser's own search clear button is always hidden. |
| `clearButtonLabel` | `string` | `"Clear"` | Accessible name of the clear button; override it for localization. |
| `onClear` | `() => void` | `undefined` | Called after the clear button empties the field. |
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

`quantity` fills its container like any field, with the number centered between a
minus and a plus button. `quantity-2` keeps the number at the start and stacks an
up and a down arrow at the end. `quantity-compact` hugs its content for cart
lines, table rows and settings rows: the number starts as wide as the buttons,
grows with its digits, and has no dividers.

```tsx
<Input
  kind="quantity-compact"
  aria-label="Tickets"
  quantityLabel="tickets"
  min={1}
  max={10}
  defaultValue="2"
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

Use Input without a `size` or `density` override in standard product UI. The inherited default is `md` (36px), and it is the expected treatment for forms, search, filters, and verification flows. Use `density="compact"` only when the surrounding context is genuinely constrained, such as a dense desktop table or a compact toolbar, and apply the same semantic density to the other controls in that row. Do not reduce inputs merely to make a preview or card composition fit.

Input fills its container, like every Banhaten form field, so fields in a form card, a grid column or a `flex-col` stack line up with the full-width button below them. Where the container sizes to its content (a flex row, a popover) Input is `320px` (`--bh-input-width`, the width of the library Input frame) and shrinks when the row runs out of room. Pass `className="flex-1"` to let a search field take the free space in a row, or a width class such as `className="w-64"` to fix it.

## Token Contract

Input consumes Banhaten field, control, typography, spacing, border, radius, content, disabled, error, and focus tokens. Its default size is `md` (36px). The `sm` and `md` sizes follow the library Input frame: the field content is padded `8px`, and the value starts `4px` further in when nothing precedes it. So text starts `12px` from the edge, text after a leading icon at `34px`, and trailing icons sit `8px` from the edge. The `comfortable` size keeps `12px` padding. Shortcut Inputs use the same 8px inline padding, 20px icon slot, 20px glyph, and shared compact Shortcut. Leading icons use `--bh-content-subtle`; the trailing info icon stays `--bh-content-muted`. Add-on, button and dropdown segments use logical borders and `body-sm-medium` text (14/20, weight 500). Add-on text sits `12px` (`--bh-input-addon-padding-x`) from each edge in `--bh-content-subtle`. Button and dropdown segments keep `10px` padding plus a `2px` label inset (`--bh-input-segment-label-padding-x`); button labels read `--bh-content-default`, dropdown labels `--bh-content-subtle`. Inline add-on prefix and suffix text uses the same medium style, starting and ending `12px` from the edge.

## RTL

Input uses logical start/end slots and `text-start`. Labels, values, add-ons, tags, and helper text use `dir="auto"` where string copy is rendered.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/src/test/input-actions.test.tsx` (1) |
| Roles, names and states | Tested, 18 tests | `playground/e2e/input-required.spec.ts` (1), `playground/src/test/component-smoke.test.tsx` (2), `playground/src/test/input-actions.test.tsx` (7), `playground/src/test/input-clear.test.tsx` (4), `playground/src/test/input-inset.test.tsx` (1), `playground/src/test/input-label-info.test.tsx` (1), `playground/src/test/input-required.test.tsx` (1), `playground/src/test/sounds.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/input-actions.test.tsx` (1). |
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

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 13; the [changelog](../../../CHANGELOG.md) has the rest.

### Next release

- **Added:** **Input**: `kind="quantity-compact"` is a small quantity stepper for cart lines, table rows and settings rows. It hugs its content, has no dividers, and the number grows with its digits. It comes in the same three sizes as the other kinds.
- **Changed:** **Input**: the number in the `quantity` kind is now centered between the buttons, with equal-width digits. It used to start at the leading edge. Pass `controlClassName="text-start"` to keep the old alignment.
- **Changed:** **Input**: `kind="quantity-2"` now stacks an up and a down arrow at the end of the field, matching Quantity 2 in the Figma library. It used to draw the same minus and plus buttons as `quantity`; use `quantity` to keep them.

### 0.14.0 (2026-11-30)

- **Added:** `Input` has a clear (×) button for search fields. With `type="search"` it appears at the end of the field as soon as there is a value, and clicking it empties the field, fires `onChange` with an empty value (so controlled fields update), returns focus to the field and calls the new `onClear`. Turn it off with `clearable={false}`, turn it on for any other Input with `clearable`, and rename it with `clearButtonLabel` (default "Clear"). It is hidden while the field is disabled or read-only.
- **Fixed:** `Input` ends text that does not fit in "…" instead of cutting it mid-letter, for both the placeholder and a value that is not being edited. With `type="search"` it also hides the browser's own clear button (a blue × in Chrome) and search decoration, so a search field looks like every other Input; Escape still clears the value.
- **Fixed:** `Input` and `InputOTP` draw their 1px outline and focus line as a real border, so the line is the same width all the way round at 125%, 150% and 175% screen scaling. It was an inset box-shadow, which browsers do not snap to device pixels: at 150% each side was a dark and a grey pixel, and the line thinned out on the rounded corners. It looks the same at 100% and 200%. The overlay shadow variables `--elevation-input-overlay`, `--elevation-input-focus-overlay` and `--elevation-input-disabled-overlay` are replaced by the line colours `--bh-input-rest-line`, `--bh-input-focus-line` and `--bh-input-soft-line`.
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
| `props.clearable` | `boolean; default "type === \"search\""; Shows a 20px clear (x) button at the end of the field while it has a value. On by default for type="search"; false hides it. Hidden when disabled or read-only.` |
| `props.clearButtonLabel` | `string; default "Clear"; Accessible name of the clear button; override it for localization.` |
| `props.onClear` | `() => void; default null; Called after the clear button empties the field and returns focus to it. onChange fires first with an empty value, so controlled fields update.` |
| `props.shortcutKeys` | `readonly string[]; default "Mod,K"; Renders the shortcut kind as one compact platform-aware Shortcut chip. Use Mod for the primary modifier.` |
| `props.shortcut` | `React.ReactNode; default null; Deprecated compact-chip content escape hatch. Prefer shortcutKeys for a structured platform-aware chord.` |
| `densities` | `compact`, `default`, `comfortable` |
| `kinds` | `default`, `shortcut`, `add-on`, `inline-add-on`, `tags`, `inline-tags`, `trailing-dropdown`, `leading-dropdown`, `quantity`, `quantity-2`, `quantity-compact`, `trailing-button`, `leading-button` |
| `sizes` | `sm`, `md`, `lg` |
| `states` | `default`, `filled`, `error`, `disabled` |
| `tokens` | `--bh-border-danger-strong`, `--bh-border-default`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-input`, `--bh-border-width-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-control-md`, `--bh-focus-ring-width`, `--bh-input-addon-padding-x`, `--bh-input-border`, `--bh-input-chevron-size`, `--bh-input-content-gap`, `--bh-input-content-padding-x`, `--bh-input-focus-halo`, `--bh-input-focus-line`, `--bh-input-helper-gap`, `--bh-input-icon-size`, `--bh-input-icon-slot-size`, `--bh-input-info-icon-size`, `--bh-input-inline-gap`, `--bh-input-inline-tags-gap`, `--bh-input-label-gap`, `--bh-input-lg-height`, `--bh-input-lg-padding-x`, `--bh-input-md-height`, `--bh-input-radius`, `--bh-input-rest-line`, `--bh-input-segment-gap`, `--bh-input-segment-label-padding-x`, `--bh-input-segment-padding-x`, `--bh-input-sm-height`, `--bh-input-sm-padding-x`, `--bh-input-soft-line`, `--bh-input-stepper-icon-size`, `--bh-input-stepper-width`, `--bh-input-tag-height`, `--bh-input-tag-padding-x`, `--bh-input-value-inset`, `--bh-input-width`, `--bh-interactive-ghost-hover`, `--bh-interactive-input-default`, `--bh-interactive-input-disabled`, `--bh-interactive-input-soft`, `--bh-interactive-input-soft-disabled`, `--bh-interactive-secondary-default`, `--bh-interactive-secondary-disabled`, `--bh-interactive-secondary-hover`, `--bh-press-scale-current`, `--bh-radius-full`, `--bh-scale-press-icon`, `--bh-space-3xl-16`, `--bh-space-6xl-32`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-z-raised`, `--elevation-component-default`, `--elevation-component-focus-ring-sm`, `--elevation-input`, `--elevation-input-focus-surface`, `--elevation-input-surface` |
| `variants` | `default`, `soft` |
<!-- registry-contract:end -->
