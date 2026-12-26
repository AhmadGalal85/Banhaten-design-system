# Progress

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=177-7990), main components [Progress bar](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=177-7992), [Progress + Label](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=177-8141).
<!-- component-status:end -->

Progress is a read-only progress meter for upload, setup, usage, and completion states. It supports top label, bottom label, helper-only, and inline indicator layouts, two track sizes, helper text, optional label text, an information icon, a spinner indicator, and inherited LTR/RTL direction.

The implementation follows the Figma progress components at `Design system 3.0 Copy / Progress` (`177:7992`) and `Progress Label` (`177:8141`).

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Showing how far a task has run, such as an upload, import, or profile completion
- Read-only meters with a label, value, and helper text

### Avoid

- Work with no known end; use Spinner or Skeleton
- Values the user can change; use Slider
- Steps of a flow; use Steps
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Use Progress when you know how far along the work is, such as an upload or an import. | Show a progress bar for work with no known end. Use Spinner or Skeleton. |
| Label the bar and show its value, so people know what is progressing and how far. | Show a bare bar with no label or value. |
| Use Slider when people set the value themselves. | Make a progress bar draggable or clickable. |
<!-- do-dont:end -->

## API

```tsx
<Progress
  aria-label="Portfolio upload progress"
  helperText="2 of 5 files uploaded"
  label="Portfolio"
  optional="(Optional)"
  showInfo
  showSpinner
  value={40}
/>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `lg`, `sm` |
| `labelPosition` | `top`, `bottom`, `none`, `inline` |
| `tone` | `default`, `green`, `golden`, `amber`, `red`, `purple`, `sky`, `neutral` (fill color; default is the brand indicator) |
| `value` | number clamped between `min` and `max` |
| `showIndicator` | `boolean` |
| `showInfo` | `boolean` |
| `showSpinner` | `boolean` (same as `status="loading"`) |
| `status` | `loading`, `completed`, `error`: the icon after the indicator text, matching the library _Progress Indicator types |
| `statusIcon` | custom icon after the indicator text (library Custom icon type); overrides the status icon |
| `helperTone` | `default`, `danger`; defaults to `danger` when `status="error"` |

## Tokens

Progress uses existing Banhaten tokens only:

| Part | Token |
| --- | --- |
| Fill | `--bh-interactive-indicator-default` (`tone="default"`) |
| Tone fills | `--bh-bg-success-default` (green), `--bh-bg-accent-golden-default`, `--bh-bg-accent-amber-default`, `--bh-bg-danger-default` (red), `--bh-bg-accent-purple-default`, `--bh-bg-accent-sky-default`, `--bh-bg-neutral-default` |
| Track | `--bh-bg-neutral-soft` |
| Radius | `--bh-radius-full` |
| Label | `--bh-text-body-xs-medium-*`, `--bh-content-default` |
| Optional and indicator | `--bh-text-body-xs-regular-*`, `--bh-text-body-2xs-regular-*`, `--bh-content-subtle` |
| Track height | `--bh-space-md-8`, `--bh-space-xs-4` |
| Status icons | `--bh-content-muted` (loading, custom), `--bh-content-success-default` (completed), `--bh-content-danger-default` (error) |
| Danger helper text | `--bh-content-danger-default` |

## RTL

Progress inherits `dir` from its parent. The fill is anchored to the logical start edge, so LTR fills from the left and RTL fills from the right. Text nodes use `dir="auto"` and tokenized body styles.

## Install

```bash
npx banhaten add progress
```

## Examples

Primary registry example: `examples/progress-demo.tsx`.

Open the live component page or run `npx banhaten docs progress` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/progress.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `valueDirection`: The fill is anchored with logical start positioning, so LTR fills from left and RTL fills from right.
- `spacing`: Label, optional text, indicator, and helper copy use inherited direction, logical text alignment, and tokenized gaps.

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

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Fixed:** `Progress` at 0% no longer paints a dot at the start of the track; the fill keeps its round-cap minimum width only above 0.

### 0.13.0 (2026-11-19)

- **Fixed:** `Progress` with `labelPosition="inline"` or `"none"` has an accessible name. Those positions don't render the label, but the bar still pointed `aria-labelledby` at it, so screen readers announced an unnamed progress bar. A plain-text `label` now becomes the bar's `aria-label` when it isn't shown.

### 0.12.0 (2026-11-17)

- **Added:** `Progress` takes a `tone`: `default`, `green`, `golden`, `amber`, `red`, `purple`, `sky` or `neutral`, the eight fills of the Figma progress line. It also exports `progressFillVariants` and the `ProgressTone` type.
- **Added:** `Progress` takes `status` (loading, completed or error, with Figma's indicator icons), `statusIcon` and `helperTone`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/progress.tsx: Progress, progressFillVariants, progressTrackVariants, progressVariants` |
| `parts` | `Progress` |
| `registryDependencies` | None |
| `features` | `progressbar semantics`, `helper text`, `optional label text`, `info icon`, `spinner indicator`, `logical start fill`, `tone fills`, `status icons`, `danger helper text` |
| `labelPositions` | `top`, `bottom`, `none`, `inline` |
| `sizes` | `sm`, `lg` |
| `tokens` | `--bh-bg-accent-amber-default`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-purple-default`, `--bh-bg-accent-sky-default`, `--bh-bg-danger-default`, `--bh-bg-neutral-default`, `--bh-bg-neutral-soft`, `--bh-bg-success-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-duration-slow`, `--bh-easing-emphasized`, `--bh-interactive-indicator-default`, `--bh-progress-gap`, `--bh-progress-indicator-size`, `--bh-progress-track-height-current`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height` |
| `tones` | `default`, `green`, `golden`, `amber`, `red`, `purple`, `sky`, `neutral` |
<!-- registry-contract:end -->
