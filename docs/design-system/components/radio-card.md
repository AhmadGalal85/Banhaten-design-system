# Radio Card

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=197-46365), main components [Radio Card](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=197-46462).
<!-- component-status:end -->

Radio Card is a Figma-matched option card for richer single-choice selections. It supports icon, payment, avatar, company, support-label, icon-radio-left, icon-radio-right, and label-only layouts across default, active, disabled, LTR, and RTL states.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A single choice between options that need a title, description, icon, or price, such as plans or delivery methods
- Onboarding and setup steps with a few rich options

### Avoid

- Short one-word options; use Radio Group or Segmented Control
- Multiple selections; use the checkbox card from Checkbox
<!-- usage-guidance:end -->

## API

```tsx
<RadioCard
  label="First class"
  description="AC, reserved seat, EGP 75"
  inputProps={{ name: "seat-class", value: "first" }}
  type="with-icon"
/>
```

| Prop | Values |
| --- | --- |
| `type` | `with-icon`, `icon-radio-right`, `payment`, `with-avatar`, `company-icon`, `icon-radio-left`, `radio-label` |
| `checked` | Controlled selection; pair it with `inputProps.onChange` |
| `inputProps` | Props for the native radio: `name`, `value`, `defaultChecked`, `onChange` |
| `state` | `default`, `active`, `disabled`; forces a look for static previews only |
| `direction` | `ltr`, `rtl` |

Cards that share `inputProps.name` form one radio group. The card reads its own input, so an uncontrolled group (`defaultChecked`) selects, unselects and shows focus with no state of your own. Layout is the same in every state: hovering or selecting only changes the fill and border.

## Token Contract

Radio Card consumes Banhaten card spacing, border, radius, shadow, typography, radio-control, hover, active, disabled, and semantic content tokens.

## RTL

Each RTL card is the exact mirror of its LTR layout: the card carries `dir`, children stay in reading order and text aligns to the start. Icon Radio – Left keeps its support items in RTL too.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/component-smoke.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Use Radio Card inside a semantic radio group or connect it to a native radio input in product code. Do not rely on the visual active state alone for form submission.

## Install

```bash
npx banhaten add radio-card
```

## Examples

Primary registry example: `examples/radio-card-demo.tsx`.

Open the live component page or run `npx banhaten docs radio-card` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: false
- `layout`: Uses the explicit Figma RTL physical order while text nodes use RTL direction and right alignment.
- `spacing`: Company icon and icon-radio-left RTL variants use the Figma 12px card gap; other variants use the 10px card gap.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Fixed:** `RadioCard` selects when you click it. The selected look came only from the `checked` prop, so an uncontrolled card (or a `defaultChecked` group) checked its hidden radio but never showed it, and a card that a sibling in the same `name` group unchecked kept looking selected. The border, radio dot and focus ring now read the card's own input, so cards that share `inputProps.name` work as a radio group with no state of your own, including arrow keys. Cards show a pointer cursor, and disabled cards a not-allowed cursor. Hover and selection no longer move anything inside the card: Avatar and Company cards stay centred, With Icon keeps a 4px label gap, and RTL uses the same 10px gaps as LTR, where hovering or selecting had re-aligned the content and grown With Icon by 2px. Icon Radio – Left caps its support text at half the row so the label no longer wraps into a narrow column (94px tall, as in Figma, instead of 134px), and keeps its support items in RTL. RTL cards are exact mirrors of LTR. A selected disabled card shows a disabled radio, as Radio does, instead of a brand one. The docs examples and registry demo are live groups.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/radio-card.tsx: RadioCard, radioCardVariants` |
| `parts` | `RadioCard` |
| `registryDependencies` | None |
| `states` | `default`, `active`, `disabled` |
| `tokens` | `--bh-bg-accent-blue-soft`, `--bh-bg-accent-purple-soft`, `--bh-bg-always-white`, `--bh-bg-default`, `--bh-bg-disabled`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-bg-raised-hover`, `--bh-border-brand-strong`, `--bh-border-default`, `--bh-border-disabled`, `--bh-border-input`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-press`, `--bh-easing-emphasized`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-interactive-radiobutton-default`, `--bh-opacity-disabled-media`, `--bh-radio-card-bg`, `--bh-radio-card-border`, `--bh-radio-card-border-width`, `--bh-radio-card-border-width-active`, `--bh-radio-card-company-mark-color`, `--bh-radio-card-payment-height`, `--bh-radio-card-payment-logo-color`, `--bh-radio-card-payment-logo-height`, `--bh-radio-card-payment-logo-width`, `--bh-radio-card-payment-width`, `--bh-radio-card-width`, `--bh-radio-control-border`, `--bh-radio-control-fill`, `--bh-radio-control-fill-width`, `--bh-radius-full`, `--bh-radius-md-6`, `--bh-radius-xl-10`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-7xl-40`, `--bh-space-lg-10`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-component-default`, `--elevation-component-focus-ring`, `--elevation-radio-card`, `--elevation-radio-card-current`, `--elevation-radio-card-surface`, `--elevation-radio-control` |
| `types` | `with-icon`, `icon-radio-right`, `payment`, `with-avatar`, `company-icon`, `icon-radio-left`, `radio-label` |
<!-- registry-contract:end -->
