# Progress Slider

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Progress Slider is an adjustable, start-anchored progress control. It is built on Radix Slider and keeps the filled surface growing from the logical start edge while the grip handle remains at the active value edge.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Media or playback positions that users can also drag, with the fill growing from the start edge
- Progress values that need a draggable handle

### Avoid

- Read-only progress; use Progress
- Choosing a setting value; use Slider
<!-- usage-guidance:end -->

## API

```tsx
<ProgressSlider value={[45]} aria-label="Upload progress" />
<ProgressSlider defaultValue={[70]} tone="success" showTicks />
```

| Prop | Values |
| --- | --- |
| `value`, `defaultValue` | Radix slider value array |
| `size` | `default`, `lg` |
| `tone` | `brand`, `neutral`, `success`, `warning`, `danger` |
| `disabled` | `boolean` |
| `showTicks` | `boolean` |

## Token Contract

Progress Slider uses Banhaten slider, progress, semantic tone, track, handle, pill radius, focus, and disabled tokens. Keep tone styling semantic so alert and status palettes can theme consistently.

## RTL

Radix receives the inherited `dir` attribute for keyboard and value direction. The fill stays anchored to the logical start edge in both LTR and RTL.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Provide an accessible name through `aria-label` or `aria-labelledby`. Use `aria-valuetext` when the numeric value needs domain-specific phrasing.

## Install

```bash
npx banhaten add progress-slider
```

## Examples

Primary registry example: `examples/progress-slider-demo.tsx`.

Open the live component page or run `npx banhaten docs progress-slider` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `valueDirection`: Radix Slider handles direction and keyboard behavior through the inherited dir attribute; the fill stays anchored to the logical start edge.
- `spacing`: Uses tokenized pill geometry and logical direction through Radix.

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
| `since` | `0.1.1` |
| `supportedExports` | `components/progress-slider.tsx: ProgressSlider, progressSliderVariants` |
| `parts` | `ProgressSlider` |
| `registryDependencies` | None |
| `features` | `start-anchored fill`, `grip handle`, `ticks` |
| `sizes` | `default`, `lg` |
| `states` | `default`, `disabled` |
| `tokens` | `--bh-bg-brand-soft`, `--bh-bg-brand-subtle`, `--bh-bg-danger-soft`, `--bh-bg-danger-subtle`, `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`, `--bh-bg-success-soft`, `--bh-bg-success-subtle`, `--bh-bg-warning-soft`, `--bh-bg-warning-subtle`, `--bh-border-brand-strong`, `--bh-border-brand-subtle`, `--bh-border-danger-strong`, `--bh-border-danger-subtle`, `--bh-border-strong`, `--bh-border-subtle`, `--bh-border-success-strong`, `--bh-border-success-subtle`, `--bh-border-warning-strong`, `--bh-border-warning-subtle`, `--bh-content-disabled`, `--bh-opacity-60`, `--bh-progress-slider-border-width-current`, `--bh-progress-slider-border-width-lg`, `--bh-progress-slider-border-width-md`, `--bh-progress-slider-fill-bg`, `--bh-progress-slider-fill-border`, `--bh-progress-slider-grip-bg`, `--bh-progress-slider-grip-height-current`, `--bh-progress-slider-grip-height-lg`, `--bh-progress-slider-grip-height-md`, `--bh-progress-slider-grip-width`, `--bh-progress-slider-handle-width-current`, `--bh-progress-slider-handle-width-lg`, `--bh-progress-slider-handle-width-md`, `--bh-progress-slider-height-current`, `--bh-progress-slider-height-lg`, `--bh-progress-slider-height-md`, `--bh-progress-slider-radius`, `--bh-progress-slider-tick-bg`, `--bh-progress-slider-tick-gap`, `--bh-progress-slider-tick-padding`, `--bh-progress-slider-tick-size`, `--bh-progress-slider-track-bg`, `--bh-progress-slider-width-current`, `--bh-progress-slider-width-lg`, `--bh-progress-slider-width-md`, `--bh-radius-full`, `--bh-z-overlay`, `--bh-z-popover`, `--bh-z-raised`, `--elevation-progress-slider-thumb-focus` |
| `tones` | `brand`, `neutral`, `success`, `warning`, `danger` |
<!-- registry-contract:end -->
