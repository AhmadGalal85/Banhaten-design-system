# Toast

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7568-162255), main components [Toast](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7568-162480).
<!-- component-status:end -->

Toast provides transient feedback for saves, errors, warnings, background work, and undoable actions. Each toast is a Banhaten card that floats above the page, built from library parts as in the Figma Toast: an intent icon, a title, an optional description, link actions and a ghost close button. Sonner only queues, stacks, times and swipes the toasts; it draws none of them.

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
| `toast.loading`, `toast.promise` | a spinner toast that waits; update it by `id`, or let `promise` turn it into success or danger |
| `toast.dismiss` | close one toast by `id`, or all of them |

| `Toaster` prop | Values |
| --- | --- |
| `dir` | `ltr`, `rtl` |
| `messages` | `close` and `notifications` accessible names, English by default |
| `side` | `start`, `end` |
| `position` | Sonner position override |
| `closeButton` | `boolean`, default `true` |

| `toast` option | Values |
| --- | --- |
| `intent` | `default`, `success`, `warning`, `danger`, `info`, `loading` |
| `description` | text under the title |
| `action` | `{ label, onClick }`, a Primary link. It closes the toast unless `onClick` calls `event.preventDefault()`. |
| `cancel` | `{ label, onClick }`, a Neutral link after the action. It closes the toast. |
| `closeButton` | `boolean`, overrides the Toaster for this toast |
| `icon` | replaces the intent icon; `null` hides it |
| `id`, `duration`, `toasterId`, `onDismiss`, `onAutoClose` | as in Sonner |

## Anatomy

| Part | Spec |
| --- | --- |
| Surface | `--bh-bg-raised`, `--elevation-05`, `--bh-radius-2xl-12`, 16px padding, 384px wide (`--bh-width-sm-384`) |
| Icon | 20px slot, the same icons as Alert. Default has none; Loading shows `Spinner`. Colors: success, warning, danger and information `content/*/default`; loading `content/subtle` |
| Title | body-sm medium, `--bh-content-default` |
| Description | body-sm regular, `--bh-content-subtle`, 4px under the title |
| Actions | inline Link Buttons (`Button variant="link" inline size="lg"`), Primary then Neutral, 16px apart, 12px under the text |
| Close | `CloseButton` Ghost `sm` (20px) in the top-end corner, 12px from the content. Loading toasts have none. |

## Token Contract

Toast uses `--bh-bg-raised`, `--elevation-05`, `--bh-radius-2xl-12`, body-sm typography and the intent content colors. It has no tokens of its own: the actions and close button take their tokens from Button, and the loading icon from Spinner.

## RTL

`side="end"` resolves to top-right in LTR and top-left in RTL. Use `side="start"` for the opposite logical edge.

Use `<Toaster dir="rtl" messages={arabicToastMessages} />` for Arabic close buttons and the notification region. If you previously relied on `dir="rtl"` to translate the close button, add the messages prop. Direct `containerAriaLabel` and `toastOptions.closeButtonAriaLabel` values take precedence.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 2 tests | `playground/src/test/component-smoke.test.tsx` (1), `playground/src/test/direction-and-localization.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/direction-and-localization.test.tsx` (1). |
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

### Next release

- **Fixed:** **Toast**: the closing motion plays to the end. The toast used to be removed halfway through.

### 0.15.0 (2026-12-20)

- **Fixed:** `Toaster` uses `messages={arabicToastMessages}` for the notification region and close button. RTL alone now leaves the close button in English.

### 0.14.0 (2026-11-30)

- **Changed:** Toast has a new look, matching the new Toast component in the Figma library (page Toast). Each toast is now a Banhaten card built from library parts; Sonner only queues, stacks, times and swipes them. The card is 384px wide on `--bh-bg-raised` with `--elevation-05` (was a 1px border over the flat `--elevation-component-default` button shadow) and a 12px radius (was 10px). The intent icon uses the same icons and colors as Alert (was Sonner's own icons). The title and description are both 14/20, with the description in `--bh-content-subtle` (was a 13px semibold title and a 12px description). `action` and `cancel` are inline Link Buttons under the text, Primary then Neutral (were Sonner's 24px filled buttons at the end of the row). The close button is the library `CloseButton` (Ghost, `sm`) inside the top-end corner; it was Sonner's 20px round badge hanging off the opposite corner. New: a `loading` intent with `Spinner`, used by `toast.loading` and `toast.promise`; `closeButton` and `icon` options per toast. `richColors` and Sonner's `icons` no longer change anything.
- **Fixed:** Toast: the card's children repeat its background (see Changed for the new Toast). If you override the shadow of a popup surface, set `--bh-shadow-behind` as well: inside a popup, that variable draws the shadow.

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
| `supportedExports` | `components/toast.tsx: Toaster, arabicToastMessages, toast` |
| `parts` | `Toaster` |
| `registryDependencies` | `button`, `spinner` |
| `features` | `semantic shortcuts`, `action and cancel links`, `close button`, `loading and promise toasts`, `logical placement` |
| `intents` | `default`, `success`, `danger`, `warning`, `info`, `loading` |
| `sides` | `start`, `end` |
| `tokens` | `--bh-bg-raised`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-information-default`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-content-warning-default`, `--bh-duration-fast`, `--bh-duration-slow`, `--bh-easing-emphasized`, `--bh-font-family`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-radius-2xl-12`, `--bh-space-3xl-16`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-surface-ring`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-width-sm-384`, `--elevation-05`, `--elevation-05-ring`, `--elevation-05-shadow`, `--elevation-component-focus-ring-md` |
<!-- registry-contract:end -->
