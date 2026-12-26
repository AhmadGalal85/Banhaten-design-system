# Select

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=473-77596), main components [Select](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=473-77743), [Select Menu 1,2](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=400-108759).
<!-- component-status:end -->

Select is a Radix Select-backed field and menu system. It supports default and soft trigger styles, md/lg sizing, error, filled and disabled states, menu surfaces, checkbox or check selection, item media for text, icons, avatars, companies, payment methods, and status dots, and multi-select and tags triggers for picking several values.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Bounded option sets where the complete list is available in a menu
- Filter bars that need a fully functional selection control

### Avoid

- Free-form text entry; use Input
- Searchable or very large option sets; use Autocomplete
- Using ToolbarSelect as a functional replacement without wiring a menu
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Use Select when the whole list fits in a menu and people can scan it. | Use Select for hundreds of options. Use Autocomplete so people can type to find one. |
| Give a Select without a visible label an aria-label that says what it picks, such as Sort by. | Leave a label-less Select with no accessible name, so screen readers announce only its value. |
| Pick several values with multiple, and use triggerType="tags" with maxTags when people need to see them. | Stack several Selects, or use ToolbarSelect without a menu, to fake picking more than one value. |
<!-- do-dont:end -->

## API

```tsx
<Select label="Country" placeholder="Choose country">
  <SelectMenuItem value="eg">Egypt</SelectMenuItem>
  <SelectMenuItem value="sa">Saudi Arabia</SelectMenuItem>
</Select>
```

| Prop | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `aria-label` | `string` | — | Gives a label-less trigger a stable purpose-based name. It is forwarded to the trigger, not the root. |
| `aria-labelledby` | `string` | — | Names the trigger from external text. It is forwarded to the trigger, not the root. |
| `variant` | `default`, `soft` | `default` | Selects the trigger surface. Soft is a fill with no stroke or shadow; the error state adds the 1px danger stroke. |
| `size` | `sm`, `md`, `lg` | `md` | Selects the trigger height: `sm` 32px, `md` 36px, `lg` 40px, the same as Input and Button. |
| `state` | `default`, `filled`, `error`, `disabled` | `default` | Selects the visual state. |
| `itemType` | `default`, `icon`, `avatar`, `company`, `payment`, `dot` | `default` | Selects menu-item media. |
| `selectionType` | `default`, `checkbox` | `default` | Selects the menu-item selection indicator. |
| `hasInformationIcon` | `boolean` | `false` | Shows an information icon beside the field label. |
| `hasLeadingIcon` | `boolean` | `false` | Set true to show the default user icon. |
| `leadingIcon` | `ReactNode \| false` | `null` | A node enables the leading slot; false always removes it. |
| `hasTrailingIcon` | `boolean` | `false` | Set true to show the default information icon inside the trigger. |
| `trailingIcon` | `ReactNode \| false` | `null` | A node enables the trailing slot; false always removes it. |
| `expandIcon` | `ReactNode \| false` | `chevron-down` | Replaces the expand icon, or removes it when false. |
| `triggerProps` | `React.ComponentProps<"button">` | — | Advanced trigger attributes, spread last so matching values override top-level trigger defaults. |
| `multiple` | `boolean` | `false` | Picks several values. The menu stays open while you pick and items default to the leading checkbox. |
| `triggerType` | `default`, `multi-select`, `tags` | `default` | The Figma Select Type. `multi-select` lists the picked labels on one truncated, comma-separated line; `tags` shows each value as an xs Tag with a remove button inside the trigger. Either one makes the Select multiple. |
| `values` / `defaultValues` | `string[]` | — | Controlled or initial values of a multiple Select. |
| `onValuesChange` | `(values: string[]) => void` | — | Called with the full array whenever an item is toggled or a tag is removed. |
| `maxTags` | `number` | — | Tags only: shows this many tags and folds the rest into a "+N" tag instead of wrapping. |
| `tagRemoveLabel` | `(label: string) => string` | `Remove {label}` | Accessible name of each tag's remove button. Translate it for RTL fields. |
| `name` | `string` | — | Form field name. A multiple Select submits one hidden input per value. |

## Multi-select and tags

```tsx
const [assignees, setAssignees] = React.useState(["ahmad", "sara"])

<Select label="Reviewers" multiple placeholder="Select users" defaultValues={["ahmad"]}>
  <SelectMenuItem value="ahmad" label="Ahmed Galal" />
  <SelectMenuItem value="sara" label="Menna Hassan" />
</Select>

<Select label="Assignees" triggerType="tags" values={assignees} onValuesChange={setAssignees}>
  <SelectMenuItem value="ahmad" label="Ahmed Galal" />
  <SelectMenuItem value="sara" label="Menna Hassan" />
</Select>
```

Single-value props (`selectValue`, `defaultSelectValue`, `onValueChange`) are unchanged; a multiple Select uses the array props instead. `value` still sets the display node, so a multi-select can show "3 selected" in place of the label summary. The trigger reads each value's label from the `SelectMenuItem` children, including items rendered inside wrapper components.

The tags trigger keeps the field height while the tags fit on one line (xs Tag 24px plus the 4px md or 6px lg padding), then wraps onto more lines. Tags are 4px apart (`--bh-select-tags-gap`) with 4px inline padding (`--bh-select-tags-padding-x`). Pass `maxTags` to cap the row with a "+N" tag instead. A long menu scrolls past `--bh-select-menu-max-height` (320px).

`SelectMultiTrigger` is the trigger on its own, for custom compositions: it takes `triggerType`, `value` (the summary), or `tags` with `onTagRemove`.

## Migration

Select now renders only its expand chevron when optional trigger-icon props are omitted. Add `hasLeadingIcon` or `hasTrailingIcon` to retain the previous default user or information icon. A supplied icon enables its slot, while explicit `false` always removes it.

## Sizing rule

Select fills its container, like every Banhaten form field, so it lines up with the Inputs and Textareas in the same form. Where the container sizes to its content (a flex row, a popover) Select is `320px` (`--bh-select-width`, the width of the library Select frame). Pass a width class such as `className="w-44"` to fix it in a filter row. The menu matches the trigger width.

## Token Contract

Select consumes Banhaten field, trigger, menu, item, checkbox, status, avatar, payment, typography, spacing, border, radius, shadow, and focus tokens.

The trigger's leading icon uses `--bh-select-leading-icon-color` (`--bh-content-subtle`); the info icon and chevron use `--bh-select-trigger-icon-color`. A disabled trigger turns all three icons `--bh-content-disabled`. Menu items are 36px rows (`--bh-select-item-min-height`) with a 32px highlight centered inside, so with the 2px list gap items repeat every 38px. Icon item media is 20px (`--bh-select-item-icon-size`).

## RTL

Values, labels, helper text, and menu item text use `text-start` and `dir="auto"`. Trigger icons and selected checks use logical placement so they mirror in RTL.

<!-- keyboard:start -->
## Keyboard

Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.

| Where | Keys | Action |
| --- | --- | --- |
| Trigger | `Enter` or `Space` or `ArrowDown` or `ArrowUp` | Opens the list. |
| Open list | `ArrowDown` or `ArrowUp` | Moves focus to the next or previous option. |
| Open list | `Home` or `End` | Moves focus to the first or last option. |
| Open list | `Escape` | Closes the list and returns focus to the trigger. |
| Single select | `Enter` or `Space` | Selects the focused option and closes the list. |
| Single select | `A-Z` | Moves to the next option whose label starts with the typed text. |
| Multiple select | `Enter` or `Space` | Adds or removes the focused option. The list stays open. |
| Multiple select | `Tab` | Closes the list and returns focus to the field. |
| Multiple select | `Backspace` | On a tags trigger, removes the last tag. |
<!-- keyboard:end -->

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 3 tests | `playground/src/test/select-multiple.test.tsx` (3) |
| Roles, names and states | Tested, 17 tests | `playground/src/test/component-smoke.test.tsx` (2), `playground/src/test/select-accessible-name.test.tsx` (5), `playground/src/test/select-multiple.test.tsx` (9), `playground/src/test/select-uncontrolled-value.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Radix provides listbox semantics, focus management, typeahead, selection state, and keyboard behavior. A multiple Select is a `role="combobox"` field that controls an `aria-multiselectable` listbox: Enter, Space or the arrow keys open it with focus on the first picked option, the arrow keys, Home and End move between options, Enter or Space toggles one, and Escape or Tab closes the menu and returns focus to the field. Each tag's remove button is a real button named by `tagRemoveLabel`, and Backspace on the field removes the last tag. Every Select needs a stable name that describes its purpose rather than its current value. Prefer a visible `label`; for a visually label-less control, pass `aria-label`, `aria-labelledby`, a text `label` with `hasLabel={false}`, or associate an external `<label>` through `triggerId`. Top-level ARIA naming props are forwarded to the trigger. `triggerProps` remains the advanced override path. Do not rely on `value` or `placeholder` as the control name. Use visible helper or error text for validation states.

## Install

```bash
npx banhaten add select
```

## Examples

Primary registry example: `examples/select-demo.tsx`.

Open the live component page or run `npx banhaten docs select` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textAlignment`: Uses text-start and dir="auto" for values, labels, helper text, and menu item text.
- `spacing`: Uses logical padding, start/end positioning, and inherited flex direction so trigger icons and selected checks mirror in RTL.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 9; the [changelog](../../../CHANGELOG.md) has the rest.

### Next release

- **Changed:** **Select**: options highlight without a fade.
- **Fixed:** **Select** and **Menu** inside a Modal, Alert Dialog or Slideout are no longer cut off at its edge. There, the list now opens above the window and scrolls when it is taller than the space it has. On a page it still opens in place.

### 0.14.0 (2026-11-30)

- **Changed:** Select trigger leading icon is muted beside the placeholder (still subtle beside a value); the Input dropdown segment chevron is muted beside its label; a Table cell leading icon is subtle, or muted with `tone="subtle"` (it used to inherit the darker cell color).
- **Fixed:** Select: the Radix menu now sits in the popper wrapper's flow instead of being absolutely positioned inside an empty wrapper. It still opens 8px below the trigger (`sideOffset` is now 8), and Radix can now flip it above the trigger near the bottom of the screen. The payment-card icon isolates its multiply blend, which had turned ClearType off for the whole menu.

### 0.12.0 (2026-11-17)

- **Added:** `Select` supports several values:
  - `multiple`, or `triggerType` set to `"multi-select"` (a one-line summary) or `"tags"` (xs Tag chips with remove buttons).
  - `values`, `defaultValues`, `onValuesChange`, `maxTags` (adds "+N" past the limit), `tagRemoveLabel` and `name`.
  - The new `SelectMultiTrigger`.
  - The menu stays open while you pick, the listbox is `aria-multiselectable`, and Backspace removes the last tag.
  - Single-value Selects are unchanged.
- **Changed:** **Select** triggers are as tall as Input: 32, 36 and 40px (`--bh-select-trigger-height-*`). They were 4px shorter.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/select-content.tsx: SelectIcon, SelectItemAvatar, SelectItemCompanyLogo, SelectItemPaymentIcon, SelectItemStatusDot, getDefaultSelectItemMedia`, `components/select.tsx: Select, SelectCheckboxIndicator, SelectHelperText, SelectItemAvatar, SelectItemCompanyLogo, SelectItemPaymentIcon, SelectItemStatusDot, SelectLabel, SelectMenu, SelectMenuItem, SelectMultiTrigger, SelectRoot, SelectTrigger, selectMenu, selectMenuItem, selectRoot, selectTrigger` |
| `parts` | `Select`, `SelectRoot`, `SelectLabel`, `SelectTrigger`, `SelectMultiTrigger`, `SelectHelperText`, `SelectMenu`, `SelectMenuItem`, `SelectCheckboxIndicator`, `SelectItemAvatar`, `SelectItemCompanyLogo`, `SelectItemPaymentIcon`, `SelectItemStatusDot` |
| `registryDependencies` | `tag` |
| `props.aria-label` | `string; default null; Provides a stable purpose-based accessible name for a label-less Select and is forwarded to its trigger.` |
| `props.aria-labelledby` | `string; default null; Names a label-less Select trigger from external text without placing the relationship on the inert root.` |
| `props.density` | `"compact" \| "default" \| "comfortable"; default "default"; Preferred cross-component sizing contract. Overrides the legacy size prop with 32px, 36px, or 40px control heights.` |
| `props.hasInformationIcon` | `boolean; default false; Shows an information icon beside the field label.` |
| `props.hasLeadingIcon` | `boolean; default false; Shows the default user leading icon when no leadingIcon is supplied.` |
| `props.leadingIcon` | `React.ReactNode \| false; default null; Supplies and enables a custom leading icon; false always removes the leading slot.` |
| `props.hasTrailingIcon` | `boolean; default false; Shows the default information trailing icon when no trailingIcon is supplied.` |
| `props.trailingIcon` | `React.ReactNode \| false; default null; Supplies and enables a custom trailing icon; false always removes the trailing slot.` |
| `props.expandIcon` | `React.ReactNode \| false; default "chevron-down"; Uses the default expand chevron when omitted, accepts a replacement node, and hides the slot when false.` |
| `props.triggerProps` | `React.ComponentProps<"button">; default null; Forwards advanced trigger attributes and is spread last, so matching attributes override the top-level trigger defaults.` |
| `props.multiple` | `boolean; default false; Picks several values. The trigger becomes a role="combobox" field, the menu is an aria-multiselectable listbox that stays open while you pick, and items default to the leading checkbox.; since 0.12.0` |
| `props.triggerType` | `"default" \| "multi-select" \| "tags"; default "default"; Figma Select Type. multi-select lists the picked labels on one truncated, comma-separated line; tags shows each value as an xs Tag with a remove button inside the trigger and wraps when they don't fit. Either one makes the Select multiple.; since 0.12.0` |
| `props.values` | `string[]; default null; Controlled values of a multiple Select.; since 0.12.0` |
| `props.defaultValues` | `string[]; default null; Initial values of an uncontrolled multiple Select.; since 0.12.0` |
| `props.onValuesChange` | `(values: string[]) => void; default null; Called with the full array of values whenever an item is toggled, a tag is removed, or Backspace removes the last tag.; since 0.12.0` |
| `props.maxTags` | `number; default null; Tags trigger only: shows this many tags and folds the rest into a "+N" tag instead of wrapping.; since 0.12.0` |
| `props.tagRemoveLabel` | `(label: string) => string; default "label => `Remove ${label}`"; Accessible name of each tag's remove button; pass a translated string for RTL or localized fields.; since 0.12.0` |
| `props.name` | `string; default null; Form field name. A single Select forwards it to Radix; a multiple Select submits one hidden input per value.; since 0.12.0` |
| `props.value` | `React.ReactNode; default null; Display node in the trigger. In a multiple Select it replaces the comma-separated label summary, for example "3 selected".` |
| `densities` | `compact`, `default`, `comfortable` |
| `features` | `single selection`, `multiple selection`, `multi-select summary trigger`, `tags trigger`, `removable tags`, `checkbox selection`, `controlled value`, `controlled open state`, `keyboard navigation`, `form submission` |
| `itemTypes` | `default`, `icon`, `avatar`, `company`, `payment`, `dot` |
| `selectionTypes` | `default`, `checkbox` |
| `sizes` | `sm`, `md`, `lg` |
| `states` | `default`, `filled`, `error`, `disabled` |
| `tokens` | `--bh-bg-accent-blue-soft`, `--bh-bg-accent-purple-soft`, `--bh-bg-always-white`, `--bh-bg-brand-default`, `--bh-bg-danger-default`, `--bh-bg-default`, `--bh-bg-disabled`, `--bh-bg-info-default`, `--bh-bg-neutral-default`, `--bh-bg-success-default`, `--bh-bg-warning-default`, `--bh-border-disabled`, `--bh-border-focus-danger`, `--bh-border-input`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-accent-blue-strong`, `--bh-content-accent-purple-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-press`, `--bh-font-weight-semibold`, `--bh-interactive-checkbox-content`, `--bh-interactive-checkbox-default`, `--bh-opacity-60`, `--bh-radius-full`, `--bh-select-avatar-font-size`, `--bh-select-check-color`, `--bh-select-checkbox-icon-size`, `--bh-select-checkbox-radius`, `--bh-select-checkbox-size`, `--bh-select-company-icon-size`, `--bh-select-content-gap`, `--bh-select-field-gap`, `--bh-select-icon-size`, `--bh-select-icon-slot-size`, `--bh-select-item-check-offset`, `--bh-select-item-content-padding`, `--bh-select-item-gap`, `--bh-select-item-hover-bg`, `--bh-select-item-icon-size`, `--bh-select-item-min-height`, `--bh-select-item-padding-x`, `--bh-select-item-radius`, `--bh-select-item-selected-padding-end`, `--bh-select-item-value-padding-x`, `--bh-select-label-gap`, `--bh-select-leading-icon-color`, `--bh-select-media-inset`, `--bh-select-menu-bg`, `--bh-select-menu-list-gap`, `--bh-select-menu-max-height`, `--bh-select-menu-offset`, `--bh-select-menu-padding-y`, `--bh-select-menu-radius`, `--bh-select-menu-width`, `--bh-select-payment-height`, `--bh-select-payment-mark-offset`, `--bh-select-payment-mark-orange`, `--bh-select-payment-mark-red`, `--bh-select-payment-mark-size`, `--bh-select-payment-mark-yellow`, `--bh-select-payment-radius`, `--bh-select-payment-width`, `--bh-select-status-dot-size`, `--bh-select-tags-gap`, `--bh-select-tags-padding-x`, `--bh-select-trigger-bg`, `--bh-select-trigger-bg-disabled`, `--bh-select-trigger-bg-soft`, `--bh-select-trigger-bg-soft-disabled`, `--bh-select-trigger-border`, `--bh-select-trigger-border-current`, `--bh-select-trigger-border-disabled`, `--bh-select-trigger-border-error`, `--bh-select-trigger-border-focus`, `--bh-select-trigger-focus-line`, `--bh-select-trigger-gap`, `--bh-select-trigger-height-lg`, `--bh-select-trigger-height-md`, `--bh-select-trigger-height-sm`, `--bh-select-trigger-icon-color`, `--bh-select-trigger-line`, `--bh-select-trigger-padding-x`, `--bh-select-trigger-padding-y-lg`, `--bh-select-trigger-padding-y-md`, `--bh-select-trigger-padding-y-sm`, `--bh-select-trigger-radius`, `--bh-select-trigger-soft-line`, `--bh-select-value-padding-inline`, `--bh-select-width`, `--bh-shadow-behind`, `--bh-space-md-8`, `--bh-space-xxxs-1`, `--bh-surface-ring`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-z-overlay`, `--elevation-component-danger-focus-ring`, `--elevation-component-default`, `--elevation-component-focus-ring`, `--elevation-select-checkbox`, `--elevation-select-menu-ring`, `--elevation-select-menu-shadow`, `--elevation-select-trigger` |
| `types` | `default`, `multi-select`, `tags` |
| `variants` | `default`, `soft` |
<!-- registry-contract:end -->
