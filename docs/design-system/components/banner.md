# Banner

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=237-34822), main components [Banner](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=237-39513).
<!-- component-status:end -->

`Banner` presents short product announcements, notices, or lightweight calls to action.

Figma reference: `Design system 3.0 Copy / Banner`, node `237:39513`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Announcements across the top of a page or app, such as maintenance, trials, or new features
- Persistent notices with a single action or an input, such as joining a waitlist

### Avoid

- Messages about one section or form; use Alert
- Feedback about the action just taken; use Toast
- Stacking several banners at once
<!-- usage-guidance:end -->

## Variants

The implementation covers the Banner matrix from Figma:

| Prop | Values |
| --- | --- |
| `type` | `slim`, `single-action-inline`, `single-action`, `input` |
| `size` | `floating`, `full-width` |
| `content` | `title`, `title-description` |
| `color` | `brand`, `grey`, `brand-light` |
| `dir` | `ltr`, `rtl` |

## API

```tsx
<Banner
  type="single-action"
  size="floating"
  content="title"
  color="brand"
  dir="ltr"
/>
```

| Prop | Default |
| --- | --- |
| `title` | localized demo title |
| `description` | localized demo description |
| `linkLabel` | `Link button` |
| `actionLabel` | `Button` |
| `inputPlaceholder` | `Placeholder` |
| `showIcon` | `true` |
| `showInlineAction` | `true` |
| `onAction` | none |
| `onClose` | none |

## Pixel Rules

- Root padding is `12px 16px`. Full-width single-action and input banners use `12px 80px` (`--bh-space-10xl-80`) and fall back to `16px` sides below a 640px viewport.
- The brand fill is `--bh-bg-brand-default`.
- Slim title rows are `48px`; slim title-description rows are `52px`.
- Single-action, inline-action, and input rows are `60px`.
- Floating rows use `10px` radius; full-width rows have square edges.
- Banners have no border box, so the heights above are exact. The Grey banner draws its `border/subtle` stroke inside: a bottom rule on full-width rows and a full outline on floating rows.
- The leading glyph is `20px` in a `20px` slot; the close glyph remains `16px`.
- Action controls and text inputs are `36px` tall with `8px` radius.
- LTR body text uses `15px / 24px`. RTL title-only body text uses `12px / 16px`.
- Title-description content uses a semibold title, a `17px / 28px` separator dot, and regular description text.

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

- Backgrounds: `--bh-bg-brand-default`, `--bh-bg-brand-soft`, `--bh-bg-muted`, `--bh-bg-always-white`
- Content: `--bh-content-default`, `--bh-content-inverse`, `--bh-content-link`, `--bh-content-muted`, `--bh-content-subtle`
- Borders: `--bh-border-subtle`, `--bh-border-input`
- Shape: `--bh-control-default`, `--bh-radius-lg-8`, `--bh-radius-xl-10`
- Space: `--bh-space-xs-4`, `--bh-space-md-8`, `--bh-space-lg-10`, `--bh-space-xl-12`, `--bh-space-3xl-16`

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

- The banner root exposes an `aria-label`.
- Link, action, and close affordances are real buttons.
- The input variant uses a real text input with an `aria-label`.
- RTL is controlled through `dir="rtl"` so icon, text, action, input, and close placement mirror logically.

## Install

```bash
npx banhaten add banner
```

## Examples

Primary registry example: `examples/expanded/banner-demo.tsx`.

Open the live component page or run `npx banhaten docs banner` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Banner**: the brand fill uses `--bh-bg-brand-default` instead of the lighter `--bh-bg-brand-bold`. Full-width single-action and input banners have 80px side padding (16px below 640px).
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/Banner.tsx: Banner` |
| `parts` | `Banner` |
| `registryDependencies` | `button`, `input` |
| `modes` | `slim`, `single-action-inline`, `single-action`, `input` |
| `sizes` | `floating`, `full-width` |
| `states` | `title`, `title-description` |
| `tokens` | `--bh-bg-brand-default`, `--bh-bg-brand-soft`, `--bh-bg-muted`, `--bh-border-subtle`, `--bh-content-default`, `--bh-content-link`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-font-family`, `--bh-font-weight-regular`, `--bh-font-weight-semibold`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-input-width`, `--bh-radius-xl-10`, `--bh-space-10xl-80`, `--bh-space-17xl-288`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-6xl-32`, `--bh-space-8xl-48`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-lg-medium-font-size`, `--bh-text-body-lg-medium-font-weight`, `--bh-text-body-lg-medium-line-height`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-letter-spacing`, `--bh-text-body-md-medium-line-height`, `--elevation-05`, `--elevation-05-ring`, `--elevation-05-shadow` |
| `variants` | `brand`, `grey`, `brand-light` |
<!-- registry-contract:end -->
