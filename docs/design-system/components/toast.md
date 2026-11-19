# Toast

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Toast provides transient feedback for saves, errors, warnings, background work, and undoable actions. It uses a Sonner-style API with Banhaten token styling, semantic intents, action support, and logical LTR/RTL placement.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Brief confirmations after an action, such as Saved or Invite sent, with an optional Undo
- Background events that finish while the user keeps working

### Avoid

- Errors the user must fix in a form; show them inline with Field
- Messages that must stay visible; use Alert or Banner
- Decisions; use Alert Dialog
<!-- usage-guidance:end -->

## API

```tsx
<Toaster />

toast.success("Payroll saved")
toast.danger("Payment failed", {
  action: { label: "Retry", onClick: retry },
})
```

| Export | Purpose |
| --- | --- |
| `Toaster` | app-level toast viewport |
| `toast` | imperative toast API |
| `toast.success`, `toast.info`, `toast.warning`, `toast.danger` | semantic shortcuts |

| Prop | Values |
| --- | --- |
| `dir` | `ltr`, `rtl` |
| `side` | `start`, `end` |
| `position` | Sonner position override |

## Token Contract

Toast uses Banhaten raised surface, border, shadow, radius, body typography, action, danger, warning, success, info, and content tokens. Sonner's own stylesheet is unlayered, so the toast sets the font and Sonner's `--border-radius` on the toast element and marks its shadow important; rendered toasts use `--bh-font-family`, `--bh-radius-xl-10`, and `--elevation-component-default`.

## RTL

`side="end"` resolves to top-right in LTR and top-left in RTL. Use `side="start"` for the opposite logical edge.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep toast copy short and pair destructive failures with a visible retry or recovery path when possible. Do not use toasts as the only place for critical validation errors.

## Install

```bash
npx banhaten add toast
```

## Examples

Primary registry example: `examples/toast-demo.tsx`.

Open the live component page or run `npx banhaten docs toast` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `placement`: side="end" resolves to top-right in LTR and top-left in RTL; side="start" resolves to the opposite edge.
- `textDirection`: Toast content inherits the Toaster direction and uses tokenized typography classes.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.13.0 (2026-11-19)

- **Fixed:** `Toast` intents are visible. `toast.success`, `toast.danger`, `toast.warning` and `toast.info` show sonner's intent icon in the intent's accent color and set `data-type`; before, every intent looked like a default toast.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/toast.tsx: Toaster, toast` |
| `parts` | `Toaster` |
| `registryDependencies` | None |
| `features` | `semantic shortcuts`, `action slot`, `close button`, `logical placement`, `toast promise support` |
| `intents` | `default`, `success`, `danger`, `warning`, `info` |
| `sides` | `start`, `end` |
| `tokens` | `--bh-bg-brand-subtle`, `--bh-bg-danger-subtle`, `--bh-bg-info-subtle`, `--bh-bg-neutral-soft`, `--bh-bg-raised`, `--bh-bg-success-subtle`, `--bh-bg-warning-subtle`, `--bh-border-danger-subtle`, `--bh-border-info-subtle`, `--bh-border-subtle`, `--bh-border-success-subtle`, `--bh-border-warning-subtle`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-content-warning-default`, `--bh-control-default`, `--bh-font-family`, `--bh-interactive-brand-default`, `--bh-radius-xl-10`, `--bh-space-lg-10`, `--bh-space-xs-4`, `--bh-text-body-sm-semibold-font-size`, `--bh-text-body-sm-semibold-font-weight`, `--bh-text-body-sm-semibold-letter-spacing`, `--bh-text-body-sm-semibold-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-toast-accent`, `--bh-toast-accent-bg`, `--elevation-button-focus`, `--elevation-component-default` |
<!-- registry-contract:end -->
