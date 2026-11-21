# Slideout

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=256-10410), main components [Slideout](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=256-19065).
<!-- component-status:end -->

`Slideout` renders a right- or left-aligned panel for focused secondary workflows. It supports desktop and mobile breakpoints, three desktop widths, optional header action, optional footer actions, and LTR/RTL direction.

Figma reference: `Slideout`, node `256:19065`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Designing and previewing side panel layouts with header, body, and footer actions at desktop and mobile sizes
- Static or embedded panels that are already part of the page layout

### Avoid

- Panels that open over the page and trap focus; use Sheet or Modal
<!-- usage-guidance:end -->

## Examples

The local implementation includes these Figma slot-content examples:

| Example | Figma node |
| --- | --- |
| Filters | `256:18779` |
| User profile activity | `256:18872` |
| Payment detail | `256:18901` |
| Payment detail 02 | `256:18964` |

## API

```tsx
<Slideout size="small" breakpoint="desktop" dir="ltr">
  <SlideoutFiltersExample />
</Slideout>
```

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `small`, `medium`, `large` | `small` |
| `breakpoint` | `desktop`, `mobile` | `desktop` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `title` | `string` | none |
| `headerAction` | `boolean` | `true` |
| `footer` | `boolean` | `true` |
| `secondaryAction` | `boolean` | `true` |

## Layout

- Panels are `320px`, `384px` and `512px` wide (small, medium, large) from the width scale, plus the 8px outer gutter on each side, each at `900px` height.
- Mobile fills the width of its screen and removes the desktop panel corner radius and outer gutter.
- Header and footer are fixed-height regions; the body owns vertical scrolling.
- Slot content is passed as children so product workflows can compose filters, activity, payment details, forms, or custom content without changing the panel API.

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

- The panel uses `role="dialog"` with the current title as its accessible label.
- Close and action controls are real buttons.
- Slot examples keep text content as real text and mirror layout through `dir="rtl"` rather than separate component APIs.

## Install

```bash
npx banhaten add slideout
```

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/expanded/slideout.css`, `components/expanded/Slideout.tsx`.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Migration:** Slideout's secondary footer button is `soft`.

### 0.3.0 (2026-08-21)

- **Migration:** `Slideout` is an explicitly named presentational region. Use `Sheet` or `Modal` when the experience requires a portal, overlay, focus trap, Escape dismissal, and focus return.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/Slideout.tsx: Slideout` |
| `parts` | `Slideout` |
| `registryDependencies` | `button` |
| `modes` | `desktop`, `mobile` |
| `sizes` | `small`, `medium`, `large` |
| `states` | `header-action`, `footer-actions`, `without-footer`, `primary-only` |
| `tokens` | `--bh-bg-default`, `--bh-bg-dim`, `--bh-bg-muted`, `--bh-bg-neutral-medium`, `--bh-bg-raised`, `--bh-border-default`, `--bh-border-input`, `--bh-border-subtle`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-link`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-control-default`, `--bh-font-family`, `--bh-icon-stroke-220`, `--bh-interactive-ghost-hover`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-space-12xl-128`, `--bh-space-19xl-384`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-heading-sm-medium-font-size`, `--bh-text-heading-sm-medium-font-weight`, `--bh-text-heading-sm-medium-line-height`, `--bh-text-heading-xs-medium-font-size`, `--bh-text-heading-xs-medium-line-height`, `--bh-width-lg-512`, `--bh-width-sm-384`, `--bh-width-xs-320`, `--elevation-component-focus-ring`, `--elevation-component-focus-stroke` |
<!-- registry-contract:end -->
