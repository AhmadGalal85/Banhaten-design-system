# Native Select

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Native Select is a tokenized native `<select>` field for platform forms, mobile fallback, and lightweight option sets.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Long or simple option lists on mobile, where the platform picker is easier to use
- Lightweight forms that need native form submission and no rich option content

### Avoid

- Options with icons, descriptions, or multiple selection; use Select
- Searching a large list; use Autocomplete
<!-- usage-guidance:end -->

## API

```tsx
<NativeSelect
  label="Department"
  options={[
    { label: "Design", value: "design" },
    { label: "Engineering", value: "engineering" },
  ]}
/>
```

| Prop | Values |
| --- | --- |
| `size` | `sm`, `md` |
| `variant` | `default`, `soft` |
| `state` | `default`, `filled`, `error`, `disabled` |
| `options` | array of `{ label, value, disabled }` |

## Token Contract

Native Select fills its container, like every Banhaten form field; where the container sizes to its content it is `320px` (`--bh-select-width`). Give it a width class such as `className="w-44"` to fix it. It reuses Banhaten select label, helper, trigger, border, focus, icon, and validation tokens. The value starts 12px from the edge (`--bh-select-trigger-padding-x` plus `--bh-select-value-padding-inline`), like Select and Input.

## RTL

Native Select accepts `dir` and uses logical padding plus an inline-end chevron.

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

Prefer `label` or an external `<Label htmlFor>` and use helper or error copy for validation context.

## Install

```bash
npx banhaten add native-select
```

## Examples

Primary registry example: `examples/native-select-demo.tsx`.

Open the live component page or run `npx banhaten docs native-select` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses logical padding and inline-end chevron placement.
- `textDirection`: Label and helper copy use dir="auto" through Label and helper text.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. No changelog entry is about this component yet; see the [changelog](../../../CHANGELOG.md) for changes across the system.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/native-select.tsx: NativeSelect, nativeSelectControlVariants, nativeSelectRootVariants` |
| `parts` | `NativeSelect` |
| `registryDependencies` | `label` |
| `features` | `options array`, `native children`, `label`, `helper text`, `error text` |
| `sizes` | `sm`, `md` |
| `states` | `default`, `filled`, `error`, `disabled` |
| `tokens` | `--bh-border-focus-danger`, `--bh-border-width-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-input-md-height`, `--bh-input-sm-height`, `--bh-select-field-gap`, `--bh-select-trigger-bg`, `--bh-select-trigger-bg-disabled`, `--bh-select-trigger-bg-soft`, `--bh-select-trigger-bg-soft-disabled`, `--bh-select-trigger-border`, `--bh-select-trigger-border-current`, `--bh-select-trigger-border-disabled`, `--bh-select-trigger-border-error`, `--bh-select-trigger-border-focus`, `--bh-select-trigger-focus-line`, `--bh-select-trigger-icon-color`, `--bh-select-trigger-line`, `--bh-select-trigger-padding-x`, `--bh-select-trigger-radius`, `--bh-select-trigger-soft-line`, `--bh-select-value-padding-inline`, `--bh-select-width`, `--bh-space-3xl-16`, `--bh-space-8xl-48`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--elevation-component-danger-focus-ring`, `--elevation-component-default`, `--elevation-component-focus-ring`, `--elevation-select-trigger` |
| `variants` | `default`, `soft` |
<!-- registry-contract:end -->
