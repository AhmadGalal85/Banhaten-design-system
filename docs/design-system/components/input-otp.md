# Input OTP

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Input OTP captures one-time passcodes and short verification codes. It reuses the Banhaten Input surface and typography while adding grouped slots, paste distribution, hidden form value, masking, custom length, and RTL-aware keyboard navigation.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- One-time codes from SMS, email, or an authenticator app
- Short fixed-length codes that benefit from paste and per-slot entry

### Avoid

- Passwords or variable-length secrets; use Input with type password
- Long codes such as license keys; use Input
<!-- usage-guidance:end -->

## API

```tsx
<InputOTP
  label="Verification code"
  length={6}
  name="code"
  onValueChange={setCode}
/>
```

| Prop | Values |
| --- | --- |
| `value`, `defaultValue` | controlled or uncontrolled string |
| `length` | slot count |
| `groupSize` | slots per group, defaults to 3 |
| `mask` | `boolean` |
| `pattern` | native pattern for each slot, defaults to `[0-9٠-٩۰-۹]*` |
| `messages.slotLabel` | `(position, total) => string` for the accessible name of each slot, counting from 1 |
| `onComplete` | receives the code when all slots are filled and match the pattern |
| `variant` | `default`, `soft` |
| `size` | `sm`, `md`, `lg` |
| `state` | `default`, `filled`, `error`, `disabled` |

## Token Contract

Input OTP uses Input field tokens for surfaces, typography, focus, border, error, helper text, labels, slot gaps, and disabled states.

## RTL

Slot groups inherit direction. Arrow navigation mirrors in RTL so visual previous and next follow the rendered direction. Slot names default to English in either direction. Pass the Arabic messages to localize them.

```tsx
import { InputOTP, arabicInputOTPMessages } from "@/components/ui/input-otp"

<InputOTP dir="rtl" label="رمز التحقق" messages={arabicInputOTPMessages} name="code" />
```

Typing and pasting accept Western (`123`), Arabic-Indic (`١٢٣`) and Eastern Arabic-Indic (`۱۲۳`) digits by default. The displayed slots, callbacks and submitted value preserve the digits as entered. If your server requires ASCII digits, convert them before verification or set `pattern="[0-9]*"` to require Western digits.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 2 tests | `playground/src/test/input-otp.test.tsx` (2) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/input-otp.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Provide a clear label and helper text describing how many digits are expected. The hidden form value lets the component participate in standard form submission.

## Install

```bash
npx banhaten add input-otp
```

## Examples

Primary registry example: `examples/input-otp-demo.tsx`.

Open the live component page or run `npx banhaten docs input-otp` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `keyboard`: Arrow navigation mirrors for RTL: visual previous and next follow the inherited direction.
- `spacing`: Slot groups, separators, labels, and helper text use inherited direction plus Input spacing tokens.
- `composition`: Each slot reuses the Banhaten Input surface and control typography instead of a separate field style.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Fixed:** `InputOTP` accepts Western, Arabic-Indic and Eastern Arabic-Indic digits, preserves them through submission and checks the slot pattern before completion. Focus advances immediately during fast entry. Pass `arabicInputOTPMessages` for Arabic slot names.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/input-otp.tsx: InputOTP, InputOTPSeparator, arabicInputOTPMessages` |
| `parts` | `InputOTP`, `InputOTPSeparator` |
| `registryDependencies` | `input` |
| `features` | `controlled value`, `uncontrolled value`, `paste distribution`, `hidden form value`, `masked slots`, `custom length`, `custom grouping` |
| `sizes` | `sm`, `md`, `lg` |
| `states` | `default`, `filled`, `error`, `disabled` |
| `tokens` | `--bh-bg-brand-soft`, `--bh-border-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-input-helper-gap`, `--bh-input-inline-gap`, `--bh-input-label-gap`, `--bh-input-md-height`, `--bh-input-otp-group-gap`, `--bh-input-otp-separator-height`, `--bh-input-otp-separator-width`, `--bh-input-otp-slot-gap`, `--bh-input-otp-slot-lg-width`, `--bh-input-otp-slot-md-width`, `--bh-input-otp-slot-sm-width`, `--bh-input-otp-width`, `--bh-radius-full`, `--bh-space-none`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height` |
| `variants` | `default`, `soft` |
<!-- registry-contract:end -->
