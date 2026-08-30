# Chart

Chart provides Recharts wrappers with Banhaten chart tokens, responsive sizing, tooltip content, and legend content.

## API

```tsx
<ChartContainer config={{ revenue: { color: "var(--bh-chart-1)" } }}>
  <LineChart data={data}>
    <ChartTooltip content={<ChartTooltipContent />} />
    <Line dataKey="revenue" stroke="var(--color-revenue)" />
  </LineChart>
</ChartContainer>
```

## Token Contract

Chart adds `--bh-chart-1` through `--bh-chart-5` via the token build. `ChartContainer` maps config entries to `--color-*` variables.

## RTL

Chart layout depends on the Recharts configuration. Surrounding labels and legends use logical layout.

## Accessibility

Pair charts with text summaries or tables for critical data. Tooltips are supplemental.

## Install

```bash
npx banhaten add chart
```

## Examples

Primary registry example: `examples/chart-demo.tsx`.

Open the live component page or run `npx banhaten docs chart` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `layout`: Chart labels and legends should use logical layout; chart geometry is controlled by Recharts.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/chart.tsx: ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent` |
| `parts` | `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent` |
| `registryDependencies` | None |
| `features` | `responsive container`, `tooltip content`, `legend content`, `config colors` |
| `tokens` | `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-subtle`, `--bh-chart-categorical-aqua`, `--bh-chart-categorical-brand`, `--bh-chart-categorical-danger`, `--bh-chart-categorical-fuchsia`, `--bh-chart-categorical-information`, `--bh-chart-categorical-purple`, `--bh-chart-categorical-success`, `--bh-chart-categorical-warning`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-space-17xl-288`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--elevation-popover` |
<!-- registry-contract:end -->
