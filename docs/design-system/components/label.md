# Label

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Label renders accessible control labels with Banhaten typography, required markers, optional text, tone variants, and RTL-safe copy. It is backed by Radix Label.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Naming a form control, with required or optional markers
- Custom controls that need a programmatic label

### Avoid

- Full form rows with descriptions and errors; use Field
- Headings or body copy that do not name a control
<!-- usage-guidance:end -->

## API

```tsx
<Label htmlFor="email" required>
  Email address
</Label>
```

| Prop | Values |
| --- | --- |
| `htmlFor` | target control id |
| `tone` | `default`, `subtle`, `danger` |
| `required` | `boolean` |
| `optionalText` | `ReactNode` |

## Token Contract

Label consumes Banhaten body-sm, body-xs, content, danger, spacing, and disabled-state tokens.

## RTL

Label uses logical inline spacing and `dir="auto"` for label and optional text.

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

Use `htmlFor` for native controls. For complete form rows with description and error text, use `Field`.

## Install

```bash
npx banhaten add label
```

## Examples

Primary registry example: `examples/label-demo.tsx`.

Open the live component page or run `npx banhaten docs label` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textDirection`: Label and optional text use dir="auto" so Arabic and English labels resolve naturally.
- `spacing`: Uses logical inline spacing between label text, required marker, and optional text.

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
| `supportedExports` | `components/label.tsx: Label, labelVariants` |
| `parts` | `Label` |
| `registryDependencies` | None |
| `features` | `required marker`, `optional text`, `disabled styling` |
| `tokens` | `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-space-xs-4`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height` |
| `tones` | `default`, `subtle`, `danger` |
<!-- registry-contract:end -->
