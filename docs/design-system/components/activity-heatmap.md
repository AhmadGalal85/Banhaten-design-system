# Activity Heatmap

<!-- component-status:start -->
> **Stable** pattern, available since 0.3.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

`ActivityHeatmap` visualizes activity as seven-day week columns with five intensity levels. It is domain-neutral: contribution totals, period controls, headings, and product-specific copy belong to the surrounding composition.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Daily activity across weeks or months, such as attendance, commits, or check-ins
- Spotting streaks and gaps at a glance

### Avoid

- Exact daily values readers must compare; use Chart or Table
- Fewer than a few weeks of data; use a bar chart
<!-- usage-guidance:end -->

## API

```tsx
import {
  ActivityHeatmap,
  type ActivityHeatmapItem,
} from "@/components/ui/expanded/ActivityHeatmap"

const items: ActivityHeatmapItem[] = activity.map((level, index) => ({
  id: String(index),
  label: `Day ${index + 1}, activity level ${level} of 4`,
  level,
}))

<ActivityHeatmap
  ariaLabel="Weekly visits to the clinic over the last 39 weeks"
  items={items}
/>
```

Items are supplied in column-major order: the first seven values make the first week, the next seven make the second week, and so on. `level` accepts `0`, `1`, `2`, `3`, or `4`.

## Token Contract

The component introduces no new design tokens and contains no raw visual values. Its complete visual contract is composed from existing Banhaten tokens:

- Cell size: `--bh-space-3xl-16`
- Gap: `--bh-space-xs-4`
- Radius: `--bh-radius-sm-4`
- Empty level: `--bh-bg-neutral-medium`
- Activity levels: `--bh-bg-accent-purple-subtle`, `--bh-bg-accent-purple-soft`, `--bh-bg-accent-purple-default`, `--bh-content-accent-purple-strong`

## RTL Rules

Set `dir="rtl"` or inherit an RTL direction boundary to place the first supplied week at the logical start edge. Item order is never mutated in JavaScript.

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

The heatmap exposes one image-style accessible summary through `ariaLabel`, avoiding hundreds of repetitive focus stops. Give each item a concise `label` to provide a native pointer tooltip. If users must inspect or act on individual days, pair the heatmap with an accessible table or list rather than turning every cell into a button.

## Install

```bash
npx banhaten add activity-heatmap
```

## Examples

Primary registry example: `examples/expanded/activity-heatmap-demo.tsx`.

Open the live component page or run `npx banhaten docs activity-heatmap` to inspect source files, installation, and examples.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.3.0 (2026-08-21)

- **Added:** `ActivityHeatmap`, a token-only expanded component with five intensity levels, accessible summary semantics, responsive overflow, inherited RTL behavior, registry metadata, documentation, and an installable example.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.3.0` |
| `supportedExports` | `components/expanded/ActivityHeatmap.tsx: ActivityHeatmap` |
| `parts` | `ActivityHeatmap` |
| `registryDependencies` | None |
| `props.ariaLabel` | `string; default "Activity heatmap"; Accessible summary for the full visualized period.` |
| `props.dir` | `ltr \| rtl; default "inherited"; Places the first activity column at the logical start edge.` |
| `props.items` | `readonly ActivityHeatmapItem[]; default "[]"; Column-major cells grouped into seven-day weeks, each with a level from zero through four.` |
| `states` | `level-0`, `level-1`, `level-2`, `level-3`, `level-4` |
| `tokens` | `--bh-bg-accent-purple-default`, `--bh-bg-accent-purple-soft`, `--bh-bg-accent-purple-subtle`, `--bh-bg-neutral-medium`, `--bh-border-focus`, `--bh-border-width-default`, `--bh-content-accent-purple-strong`, `--bh-content-default`, `--bh-font-family`, `--bh-radius-sm-4`, `--bh-space-3xl-16`, `--bh-space-xs-4`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
