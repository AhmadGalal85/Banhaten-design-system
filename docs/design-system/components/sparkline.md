# Sparkline

<!-- component-status:start -->
> **Beta** component, not released yet. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6647-2174), main components [Chart / Sparkline](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=8208-5856).
<!-- component-status:end -->

`Sparkline` is a small trend line with a fade underneath, drawn in a chart series color. Use it beside a number in a table row, stat card or list where a full chart would be too much. It has no axes, labels or tooltip.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A trend beside a number in a table row, stat card, or list item
- Many small series side by side where axes and tooltips would be noise

### Avoid

- Readers need exact values, axes, or a tooltip; use a Line or Area chart
- The only place a trend is stated; say the change in text, such as +12%
<!-- usage-guidance:end -->

## API

```tsx
import { Sparkline } from "@/components/ui/sparkline"

<Sparkline color="success" data={[12, 18, 15, 22, 19, 27]} label="Mentions this week, rising" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `number[]` | Required | Values, oldest first. Fewer than two, or all equal, draw a flat line across the middle. |
| `color` | `"brand" \| "success" \| "warning" \| "danger" \| "information" \| "purple" \| "aqua" \| "fuchsia" \| "neutral"` | `"brand"` | Series color. |
| `area` | `boolean` | `true` | Fade under the line. |
| `width` | `number` | `96` | Width in px. |
| `height` | `number` | `28` | Height in px. |
| `strokeWidth` | `number` | `--bh-icon-stroke-200` (2px) | Line width in px. |
| `label` | `string` | None | Accessible name; same as `aria-label`. |

Other SVG attributes pass through to the `<svg>`.

## Install

Preview only. Installation will be available after the first npm release.

## Examples

Primary registry example: `examples/sparkline-demo.tsx`.

## Token Contract

The line uses `--bh-chart-categorical-{brand,success,warning,danger,information,purple,aqua,fuchsia}`, or `--bh-chart-neutral-default` for `neutral`, at `--bh-icon-stroke-200`, as chart lines do. The fade starts at `--bh-chart-area-opacity` (30%) at the top and ends clear at the bottom, the same fade as area charts.

Covered source files: `components/sparkline.tsx`.

## RTL Rules

- Time runs with the reading direction, as in the charts: right to left, the line is mirrored so the latest value sits at the start.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 2 tests | `playground/src/test/sparkline.test.tsx` (2) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/sparkline.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Without `label` or `aria-label` the sparkline is decorative (`aria-hidden`); say the trend in text beside it, such as +12%. With a label it is an `img` with that name.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Added:** `Sparkline` (beta): a small trend line for table rows, stat cards and lists, drawn as a smooth curve that never overshoots the data, with a fade underneath (`area`, on by default). `color` is one of the eight chart categorical colors or `neutral`; `width` and `height` default to 96×28. It is decorative unless it gets a `label` or `aria-label`, and it mirrors right to left like the chart time axis.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `unreleased` |
| `supportedExports` | `components/sparkline.tsx: Sparkline` |
| `parts` | `Sparkline` |
| `registryDependencies` | None |
| `props.data` | `number[]; default null; Required. The values, oldest first. Fewer than two values, or all equal values, draw a flat line across the middle.` |
| `props.color` | `"brand" \| "success" \| "warning" \| "danger" \| "information" \| "purple" \| "aqua" \| "fuchsia" \| "neutral"; default "brand"; The series color, from the chart categorical palette; neutral uses the chart neutral.` |
| `props.area` | `boolean; default true; Fades the series color under the line, from --bh-chart-area-opacity at the top to clear at the bottom, as area charts do.` |
| `props.width` | `number; default 96; Width in px; the values spread evenly across it.` |
| `props.height` | `number; default 28; Height in px.` |
| `props.strokeWidth` | `number; default null; Line width in px. Without it the line uses the chart line width, --bh-icon-stroke-200 (2px).` |
| `props.label` | `string; default null; Names the trend for screen readers (role img). Without it or aria-label the sparkline is decorative and hidden from assistive technology.` |
| `colors` | `brand`, `success`, `warning`, `danger`, `information`, `purple`, `aqua`, `fuchsia`, `neutral` |
| `tokens` | `--bh-chart-area-opacity`, `--bh-chart-categorical-aqua`, `--bh-chart-categorical-brand`, `--bh-chart-categorical-danger`, `--bh-chart-categorical-fuchsia`, `--bh-chart-categorical-information`, `--bh-chart-categorical-purple`, `--bh-chart-categorical-success`, `--bh-chart-categorical-warning`, `--bh-chart-neutral-default`, `--bh-icon-stroke-200` |
<!-- registry-contract:end -->
