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
