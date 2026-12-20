# Usage Card

<!-- component-status:start -->
> **Beta** component, available since 0.14.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Usage card](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7914-6409).
<!-- component-status:end -->

`UsageCard` shows plan limits that reset on a date. Each row has a label, what has been used, a bar, and when the limit resets. A badge beside the title can name the plan, and a footer can hold an action such as "See plans".

Count what has been **used** on every row. A card that says "62% used" on one row and "3 of 5 left" on the next makes the bars hard to read, because every bar fills with use.

For how full one chat is, use [Context Meter](./context-meter.md) and [Context Window](./context-window.md) instead.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Showing how much of a plan's weekly or monthly limits is used, in an account menu or settings
- Limits that reset on a date

### Avoid

- How full one chat's context is; use Context Meter and Context Window
- Dashboards of business metrics; use Card with a chart
<!-- usage-guidance:end -->

## API

```tsx
import { UsageCard } from "@/components/ui/usage-card"

<UsageCard
  badge={<Badge badgeStyle="light" color="blue" size="sm">Pro plan</Badge>}
  footer={<Button size="sm" variant="ghost-primary">See plans</Button>}
  items={[
    { hint: "Resets Monday at 9:00", id: "messages", label: "Messages this week", value: 62, valueLabel: "62% used" },
    { hint: "Resets on 1 December", id: "research", label: "Deep research", max: 5, value: 2, valueLabel: "2 of 5 used" },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly UsageCardItem[]` | – | One row per limit: `id`, `label`, `value`, and an optional `max` (`100`), `valueLabel`, `hint`, and `tone`. |
| `title` | `React.ReactNode` | `"Usage"` | Heading. |
| `badge` | `React.ReactNode` | – | Shown beside the heading. |
| `footer` | `React.ReactNode` | – | Under a hairline at the bottom. |

`tone` takes the Progress tones. Use `amber` or `red` on a row that is close to or at its limit.

## Install

```bash
npx banhaten add usage-card
```

## Examples

Primary registry example: `examples/usage-card-demo.tsx`.

## Token Contract

The card uses `--bh-bg-raised`, `--bh-radius-2xl-12`, `--elevation-04`, and `--bh-space-3xl-16` padding, with `--bh-space-2xl-14` between rows and a width of `--bh-space-18xl-320`. Row labels use `body-xs-medium`, values `body-xs` in `--bh-content-subtle`, and hints `body-2xs` in `--bh-content-subtle`. Bars are the small Progress. The footer starts with a `--bh-border-subtle` hairline.

Covered source files: `components/usage-card.tsx`, `components/usage-card.css`, and the `progress` registry dependency.

## RTL Rules

- Labels start each row and values end it.
- Progress fills from the reading start.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 3 tests | `playground/src/test/ai/usage-card.test.tsx` (3) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The card is a `group` named by its heading and the rows are a list. Each bar is a Progress labelled by its row label, so it is announced as, for example, "Messages this week, 62%". The value text and the reset hint are plain text in reading order.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `UsageCard` (beta): plan limits that reset on a date, one row per limit with a label, what has been used, a small Progress and a hint, plus a `badge` and a `footer`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `0.14.0` |
| `supportedExports` | `components/usage-card.tsx: UsageCard` |
| `parts` | `UsageCard` |
| `registryDependencies` | `progress` |
| `props.items` | `readonly UsageCardItem[]; default null; Limits with id, label, value, and an optional max, valueLabel, hint, and tone.` |
| `props.title` | `React.ReactNode; default "Usage"; Heading of the card.` |
| `props.badge` | `React.ReactNode; default null; Shown beside the title, such as a Badge naming the plan.` |
| `props.footer` | `React.ReactNode; default null; Under a hairline at the bottom, such as a See plans Button.` |
| `features` | `RTL` |
| `tokens` | `--bh-bg-raised`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-font-family`, `--bh-radius-2xl-12`, `--bh-space-18xl-320`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-semibold-font-size`, `--bh-text-body-sm-semibold-font-weight`, `--bh-text-body-sm-semibold-letter-spacing`, `--bh-text-body-sm-semibold-line-height`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--elevation-04`, `--elevation-04-ring`, `--elevation-04-shadow` |
<!-- registry-contract:end -->
