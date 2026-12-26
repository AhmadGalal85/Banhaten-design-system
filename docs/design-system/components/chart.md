# Chart

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6647-2174), main components [Chart block](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6647-103202).
<!-- component-status:end -->

Eight ECharts families and 18 ready-made blocks adapted from [EvilCharts](https://evilcharts.com/docs/echarts/area-chart/blocks), using Banhaten tokens throughout. Existing Recharts wrappers remain compatible.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Trends, comparisons, and parts of a whole across five or more values
- Dashboard blocks that need token colors, tooltips, and legends that follow the theme

### Avoid

- One or two numbers; show them as text or with Rolling Count
- Exact values readers must look up; use Table
- Daily activity over weeks; use Activity Heatmap
<!-- usage-guidance:end -->

## Install

```bash
npx banhaten add chart
```

This installs the source modules and declares `echarts` and `recharts`. The playground loads the chart page separately; chart instances initialize when visible.

## API

Use `DataChart` for application data. Every series uses a Banhaten categorical palette index; raw colors are not part of the specification.

```tsx
import { DataChart } from "@/components/ui/data-chart"
import type { ChartSpec } from "@/components/ui/chart-options"

const spec: ChartSpec = {
  family: "area",
  variant: "gradient",
  categoryKey: "month",
  data: [
    { month: "Jan", revenue: 120, costs: 80 },
    { month: "Feb", revenue: 180, costs: 95 },
    { month: "Mar", revenue: 150, costs: 90 },
  ],
  series: [
    { key: "revenue", label: "Revenue", colorIndex: 0 },
    { key: "costs", label: "Costs", colorIndex: 1 },
  ],
  legend: true,
  brush: true,
}

<DataChart label="Revenue and costs" description="Revenue exceeds costs in each month." spec={spec} />
```

`DataChart` accepts `spec`, required `label`, optional `description`, `loading`, `loadingLabel`, `emptyLabel`, and container attributes. `ChartSpec` selects `area`, `line`, `bar`, `composed`, `radar`, `pie`, `radial`, or `sankey`. Use `stack="stacked"` or `stack="percent"`, `horizontal`, `labels`, `grid`, `max`, `nodes`, and `links` where applicable. Pie and donut charts show only their slices and legend by default; pass `labels: "inside"` for a percentage on each slice or `labels: "outside"` for names on leader lines. The Figma Chart / Pie component matches with a Show labels property, off by default. Curves are native ECharts approximations, matching the reference implementation; named spline variants are not mathematical spline implementations.

Shared parts support seven `legendIndicator` shapes; series `dotStyle` and `activeDotStyle`; `tooltipRadius`, `tooltipSurface`, `tooltipPosition`, and `tooltipCursor`. Translucent tooltips use the Banhaten opacity token. Brush controls are enabled with `brush: true`. Forecast `buffer` tails apply to independent series; stacked series retain their complete data to preserve totals.

Use `EChart` for advanced native options. Its `option(theme)` factory receives resolved inherited Banhaten colors, font metrics, spacing, radii, opacity, direction, and reduced-motion preference. An optional `onReady(chart, theme)` callback can attach interactions and return their cleanup. Native options supplied by callers must also use these tokens.

```tsx
import { ChartBlock } from "@/components/ui/chart-block"

<ChartBlock block="latency" />
```

`ChartBlock` provides example compositions with illustrative datasets. Time-range controls update both chart data and summaries. List rows show each share as a neutral `Badge`. Use `DataChart` for your own production data or adapt the installed block source.

| Family | Block IDs |
| --- | --- |
| Area | `latency`, `portfolio`, `benchmark`, `audience` |
| Line | `payouts`, `shipments` |
| Bar | `peak`, `grid`, `monospace` |
| Pie | `market-share`, `progress-rings`, `revenue-mix`, `reliability-score` |
| Radial | `budget`, `ride`, `cache-tiers` |
| Sankey | `allocation`, `pipeline` |

Legacy `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, and `ChartLegendContent` still compose with Recharts. Their `config` maps series names to `--color-*` CSS variables. `ChartTooltipContent` draws the Figma Chart / Tooltip, like the native tooltip: `--bh-bg-raised` with a 1px `--bh-border-subtle` border, `--bh-radius-lg-8`, 8px by 12px padding, and no shadow. A body-xs regular title sits over one "Series: value" row per series, with the value in medium weight, and the tooltip sizes to its content. `ChartLegendContent` draws the Figma Chart / Legend item: an 8px rounded-square swatch at `--bh-radius-xs-2`, 4px from a body-xs regular label in `--bh-content-default`, with 16px between items. The native ECharts legend uses the same 4px gap.

## Token Contract

- Marks use the eight `--bh-chart-categorical-*` colors. Neutral tracks, surfaces, borders, and text use existing semantic tokens.
- Fonts, weights, sizes, line heights, spacing, radii, opacity, and animation duration resolve from the chart's inherited Banhaten tokens. No duplicate theme palette is maintained.
- Theme, font, radius, and direction changes update mounted charts. Existing legend selections and brush range survive theme updates.
- Gradient fills and patterns remain available. Colored blur shadows and glow variants are omitted. Tooltips have no shadow.
- Numeric data, chart percentages, angles, and geometry ratios describe the visualization rather than design tokens.
- All source modules, including TypeScript helpers, are included in token governance checks.

### Chart corner radii

Keep chart marks subtly rounded so their endpoints and stacked joins remain easy to compare. Use `--bh-radius-sm-4` for exposed bar ends and separated donut slices: 4px in the default theme, 6px in rounded mode, and 0px in sharp mode. The native `option(theme)` API exposes this as `theme.markRadius` separately from surface and tooltip radii.

| Mark | Corner treatment |
| --- | --- |
| Bars, including composed charts | Small radius at the exposed value end; square at the baseline. |
| Stacked bars | Square between segments; Small radius only at the outer end of the stack. |
| Standard pie and donut slices | Square slice corners (0px). |
| Separated and petal donut slices | Small radius; avoid pill-shaped corners. |

## RTL

`DataChart` inherits direction or accepts `dir="rtl"`. Cartesian category axes and value-axis placement mirror. Block controls, summaries, and tables follow logical layout. Data order is preserved. Text uses the active Banhaten Arabic and English font tokens.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 3 tests | `playground/src/test/chart-block.test.tsx` (2), `playground/src/test/echart.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Supply a meaningful `label` and a concise `description` of the finding. Charts are labelled figures; hover tooltips supplement that description. Blocks provide keyboard-operable time ranges and text summaries; they do not include data tables. For application data, provide a corresponding table or text summary when precise values matter. Do not rely on color alone: use labels, patterns, dashed strokes, or point markers. Reduced motion disables animations and moving dashes.

## Examples

Primary registry example: `examples/chart-demo.tsx`. Ready-made block example: `examples/chart-block-demo.tsx`.

The live Chart page contains all eight families, all 18 blocks, and an Arabic RTL example. Examples include gradients, texture fills, grouped/stacked/percentage series, dots, brush controls, circular and polygon radar grids, pie labels, radial progress, and Sankey links.

## RTL Rules

- `inheritsDirection`: true
- `layout`: Cartesian axes mirror; block layouts use logical properties. Legacy Recharts geometry remains caller-controlled.

## Source attribution

Chart designs and illustrative block data are adapted from the MIT-licensed [EvilCharts repository](https://github.com/legions-developer/evilcharts). Its notice is included in the installed chart files. The shared renderer uses Apache ECharts under Apache-2.0. Banhaten's token layer, family builders, and lifecycle replace duplicated source chart implementations.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Fixed:** `DataChart` and `EChart` honour a height class: `className="h-[240px]"` used to be ignored and every chart rendered 288px tall, because the default height lived in unlayered CSS. The 288px default is now a utility class that a caller's `h-*` replaces.

### 0.13.0 (2026-11-19)

- **Fixed:** `ChartContainer` axis labels use `--bh-content-muted` again. Recharts 3 moved tick text out of `.recharts-cartesian-axis-tick`, so the old rule stopped matching and every tick label fell back to Recharts' fixed `#666` gray, in dark mode too.

### 0.12.0 (2026-11-17)

- **Changed:** `ChartBlock` formats amounts in Egyptian pounds (`EGP 27B`, `EGP 920,000`), and its sample series and descriptions read in EGP instead of USD. Its sample blocks tell Banha stories too: `latency` is Ticket Queue Wait at Banha station, `portfolio` is Pharmacy Branch Sales, `benchmark` is Course Enrollment and `payouts` is Overtime Pay, as on the Figma Charts page, and the other blocks get local series and descriptions. Block ids and data are unchanged.
- **Changed:** Chart legends sit 4px from their swatch.
- **Changed:** `ChartLegendContent` uses regular body-xs labels in the default color with rounded-square swatches.

### 0.7.0 (2026-11-02)

- **Changed:** `ChartBlock` no longer renders the "Illustrative data" footer or its expandable data table, matching the Charts 3.0 Figma blocks.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/chart.tsx: ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent`, `components/chart-block.tsx: ChartBlock, chartBlocks`, `components/chart-options.ts: createChartOption`, `components/data-chart.tsx: DataChart`, `components/echart.tsx: EChart` |
| `parts` | `DataChart`, `ChartBlock`, `EChart`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent` |
| `registryDependencies` | `badge`, `button`, `progress` |
| `props.spec` | `ChartSpec; default null; DataChart: family, data, series, variant, stacking, labels, brush, and interaction options. Series colors are Banhaten palette indices.` |
| `props.label` | `string; default null; DataChart / EChart: required accessible chart name.` |
| `props.description` | `string; default null; DataChart / EChart: optional accessible text summary.` |
| `props.block` | `ChartBlockId; default null; ChartBlock: one of 18 documented blocks, with illustrative data and period controls where applicable.` |
| `props.option` | `(theme: EChartTheme) => EChartsOption; default null; EChart: advanced option factory receives resolved inherited Banhaten tokens.` |
| `props.onReady` | `(chart, theme) => void \| (() => void); default null; EChart: attach custom interactions and return their cleanup.` |
| `props.config` | `ChartConfig; default null; Legacy ChartContainer: maps series names to CSS color variables.` |
| `features` | `eight chart families`, `18 ready-made blocks`, `live theme and font tokens`, `responsive SVG`, `tooltips and legends`, `range brush`, `pattern fills`, `reduced motion`, `RTL`, `Recharts compatibility` |
| `tokens` | `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-chart-area-opacity`, `--bh-chart-categorical-aqua`, `--bh-chart-categorical-brand`, `--bh-chart-categorical-danger`, `--bh-chart-categorical-fuchsia`, `--bh-chart-categorical-information`, `--bh-chart-categorical-purple`, `--bh-chart-categorical-success`, `--bh-chart-categorical-warning`, `--bh-chart-neutral-default`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-state`, `--bh-easing-standard`, `--bh-font-family`, `--bh-font-family-mono`, `--bh-icon-stroke-200`, `--bh-interactive-ghost-hover`, `--bh-opacity-15`, `--bh-opacity-30`, `--bh-opacity-90`, `--bh-opacity-muted`, `--bh-radius-3xl-16`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-radius-sm-4`, `--bh-radius-xl-10`, `--bh-radius-xs-2`, `--bh-space-11xl-96`, `--bh-space-12xl-128`, `--bh-space-15xl-224`, `--bh-space-17xl-288`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-3xs-regular-font-size`, `--bh-text-body-3xs-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-text-heading-lg-semibold-font-size`, `--bh-text-heading-lg-semibold-font-weight`, `--bh-text-heading-lg-semibold-letter-spacing`, `--bh-text-heading-lg-semibold-line-height`, `--bh-text-heading-md-semibold-font-size`, `--bh-text-heading-md-semibold-font-weight`, `--bh-text-heading-md-semibold-letter-spacing`, `--bh-text-heading-md-semibold-line-height`, `--bh-text-heading-xs-semibold-font-size`, `--bh-text-heading-xs-semibold-font-weight`, `--bh-text-heading-xs-semibold-letter-spacing`, `--bh-text-heading-xs-semibold-line-height`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
