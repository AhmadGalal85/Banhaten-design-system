# Payment Icon

<!-- component-status:start -->
> **Beta** component, not released yet. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-9550), main components [Payment Icon](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=168-1872).
<!-- component-status:end -->

`PaymentIcon` shows a card network or wallet mark (Visa, Mastercard, American Express, Apple Pay, PayPal, or a generic card) on a card-shaped tile with a hairline edge. It matches the Payment Icon component on the Assets page of the Figma library.

The marks are artwork, so their colors stay the same in every theme.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- The payment method in billing settings, checkout summaries, invoices, and table rows
- Accepted card networks under a payment form

### Avoid

- Card number or card form fields; the icon only shows the network
- A company or workspace; use Company Logo
<!-- usage-guidance:end -->

## API

```tsx
import { PaymentIcon } from "@/components/ui/payment-icon"

<PaymentIcon type="visa" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"default" \| "visa" \| "mastercard" \| "amex" \| "apple-pay" \| "paypal"` | `"default"` | Which mark to draw. `default` is a generic card on a gray tile. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 34×24, 46×32 or 58×40px. |
| `aria-label` | `string` | the method's name | Replaces the default name, such as "Visa ending 4242". |

## Install

Preview only. Installation will be available after the first npm release.

## Examples

Primary registry example: `examples/payment-icon-demo.tsx`.

## Token Contract

Heights use `--bh-space-5xl-24`, `--bh-space-6xl-32` and `--bh-space-7xl-40`. Widths keep the Figma card ratio (34, 46 and 58px) as sums of space tokens, such as `--bh-space-8xl-48` minus `--bh-space-xxs-2`. The tile and mark colors are fixed artwork, not tokens.

Covered source files: `components/payment-icon.tsx`.

## RTL Rules

- Marks never mirror. They sit at the start of the card details in either direction.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 3 tests | `playground/src/test/payment-icon.test.tsx` (3) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Unlike the other asset components, the icon is a named `img` by default: "Visa", "Mastercard", "American Express", "Apple Pay", "PayPal" or "Card", because it is often the only thing that says the method. When text beside it already names the method, pass `aria-hidden` so it is not read twice.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Added:** `PaymentIcon` (beta): Visa, Mastercard, American Express, Apple Pay, PayPal and a generic card on a card-shaped tile, `sm` 34×24, `md` 46×32 or `lg` 58×40. It is a named image by default ("Visa"); pass `aria-hidden` when text beside it names the method. It matches the Payment Icon component on the Figma Assets page.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `unreleased` |
| `supportedExports` | `components/payment-icon.tsx: PaymentIcon, paymentIconVariants` |
| `parts` | `PaymentIcon` |
| `registryDependencies` | None |
| `props.type` | `"default" \| "visa" \| "mastercard" \| "amex" \| "apple-pay" \| "paypal"; default "default"; Which mark to draw. default is a generic card on a gray tile.` |
| `props.size` | `"sm" \| "md" \| "lg"; default "md"; 34×24, 46×32, or 58×40px.` |
| `props.aria-label` | `string; default null; Replaces the default name. The icon is a named img by default ("Visa", "Mastercard", "American Express", "Apple Pay", "PayPal", "Card"); pass aria-hidden when text beside it already names the method.` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-lg-10`, `--bh-space-xxs-2` |
| `types` | `default`, `visa`, `mastercard`, `amex`, `apple-pay`, `paypal` |
<!-- registry-contract:end -->
