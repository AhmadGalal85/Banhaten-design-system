# Autocomplete

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Autocomplete is a searchable combobox field for choosing one or many known options.

The implementation is intentionally composed from existing Banhaten primitives: `Input` owns the field surface, `SelectMenu` and `SelectMenuItem` own the result list, and `Tag` owns selected multi-value chips. The component adds filtering, selected-value state, keyboard navigation, ARIA combobox wiring, and controlled or uncontrolled APIs.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Picking one or several values from a large or searchable list, such as people, cities, or skills
- Multiple selection shown as removable tags

### Avoid

- Short option lists; use Select
- Free-form text with no fixed options; use Input
- Running commands or jumping to pages; use Command
<!-- usage-guidance:end -->

## API

```tsx
<Autocomplete
  label="Owner"
  placeholder="Search people"
  options={[
    { value: "ahmed", label: "Ahmed Galal", addonText: "Design system" },
    { value: "nora", label: "Laila Mansour", addonText: "People & HR" },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `options` | `{ value, label, addonText, itemType, media, keywords, disabled }[]` | required |
| `selectionMode` | `single`, `multiple` | `single` |
| `value` / `defaultValue` | `string` or `string[]` | none |
| `inputValue` / `defaultInputValue` | `string` | inferred from selected single value |
| `open` / `defaultOpen` | `boolean` | `false` |
| `filterOptions` | custom filtering function | label, value, and keywords filter |
| `messages` | `emptyText` and `tagRemoveLabel(optionText)` | English |
| `emptyText` | content when no options match | `messages.emptyText` or “No results found” |
| `size` | `sm`, `md` | `md` |
| `variant` | `default`, `soft` | `default` |
| `state` | `default`, `filled`, `error`, `disabled` | inferred |
| `dir` | `ltr`, `rtl`, `auto` | inherited |

## Composition Rules

- Use autocomplete for known option sets that benefit from search.
- Use `Select` when the option set is short and browsing is faster than typing.
- Use `selectionMode="multiple"` when selected options need removable chips; chips render with the xs `Tag` (24px) at every field size, as in the library Input Tags. Pass `tagSize` to change it. For a bounded list without search, use Select with `triggerType="tags"`, which keeps the tags inside the field.
- Keep async fetching, debouncing, and remote loading in product code by controlling `inputValue`, `open`, and `options`.
- Keep option labels concise. Use `addonText` for secondary metadata.
- Pass `messages={arabicAutocompleteMessages}` for Arabic empty results and accessible names on remove buttons. A direct `emptyText` overrides the message.
- Typing `احمد` finds `أَحمد`. The default filter ignores common Arabic vowel marks, tatweel and variations of alef during matching. It preserves the original label and selected value. Supply `filterOptions` for stricter matching.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 2 tests | `playground/src/test/listbox-navigation.test.tsx` (2) |
| Roles, names and states | Tested, 5 tests | `playground/e2e/autocomplete-menu.spec.ts` (2), `playground/src/test/component-smoke.test.tsx` (1), `playground/src/test/listbox-navigation.test.tsx` (2) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- The input uses `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`, and `aria-activedescendant`.
- Results render as a `listbox` using Select menu rows.
- Arrow keys move the active option, `Enter` selects, `Escape` closes, and `Backspace` removes the last selected tag in multiple mode when the search field is empty.
- Labels and helper text are associated with the input, and error state maps to `aria-invalid`.

## Token Contract

Autocomplete consumes tokens through the primitives it composes:

- Field surface, typography, icon sizing, focus ring, and disabled/error states from `Input`.
- Menu surface, item rows, hover state, selected check, and item media slots from `Select`.
- Removable selected chips from `Tag`.
- Additional layout uses spacing, content, and z-index tokens only.

## Install

```bash
npx banhaten add autocomplete
```

## Examples

Primary registry example: `examples/autocomplete-demo.tsx`.

Open the live component page or run `npx banhaten docs autocomplete` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `composition`: Uses the existing Input field, Select menu and menu item rows, and Tag chips instead of introducing new visual primitives.
- `spacing`: Uses logical positioning, logical gaps, and inherited direction so the input, menu rows, checks, helper text, and selected tags mirror naturally.
- `textDirection`: Labels, option text, helper text, and tag labels use dir="auto" through the composed primitives.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Fixed:** `Autocomplete` matches Arabic names across common vowel marks, tatweel and alef variants. Pass `arabicAutocompleteMessages` for empty results and remove buttons.

### 0.5.0 (2026-10-16)

- **Changed:** Autocomplete moves the active option to the first enabled match when filtering removes the one that was active, instead of leaving no option active.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/autocomplete.tsx: Autocomplete, arabicAutocompleteMessages, defaultFilterOptions` |
| `parts` | `Autocomplete` |
| `registryDependencies` | `input`, `popover`, `select`, `tag` |
| `features` | `filtering`, `keyboard navigation`, `controlled value`, `controlled input value`, `controlled open state`, `selected tags`, `empty state` |
| `modes` | `single`, `multiple` |
| `sizes` | `sm`, `md` |
| `states` | `default`, `filled`, `error`, `disabled` |
| `tokens` | `--bh-autocomplete-menu-max-height`, `--bh-content-subtle`, `--bh-input-icon-size`, `--bh-input-width`, `--bh-select-item-hover-bg`, `--bh-select-item-padding-x`, `--bh-select-menu-width`, `--bh-select-width`, `--bh-shadow-behind`, `--bh-space-18xl-320`, `--bh-space-md-8`, `--bh-space-xs-4`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height` |
| `variants` | `default`, `soft` |
<!-- registry-contract:end -->
