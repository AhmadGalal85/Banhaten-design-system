# Timeline

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=584-17827), main components [TimelineVetical](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=572-6768), [TimeLineHorizontal](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=584-4501).
<!-- component-status:end -->

Timelines show ordered progress or dated events. Use `Timeline` for a complete sequence and `TimelineItem` when a consumer needs to compose a custom layout.

Figma references:

- `TimelineVetical`, node `572:6768`
- `TimeLineHorizontal`, node `584:4501`
- `TimelineVerticalItem`, node `572:6444`
- `TimelineHorizontalItem`, node `582:4214`

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Dated milestones or events in order, such as a contract's history or a project's phases
- Horizontal or vertical sequences with captions and active or finished states

### Avoid

- Who-did-what feeds with avatars and actions; use Activity Feed
- Steps of a flow the user is in; use Steps
<!-- usage-guidance:end -->

## Variants

| Prop | Values |
| --- | --- |
| `orientation` | `vertical`, `horizontal` |
| `variant` | `default`, `icon` |
| `state` | `finished`, `active`, `inactive` |
| `dir` | `ltr`, `rtl` |

The Figma source includes vertical timelines with seven steps and horizontal timelines with six steps. Code accepts any `steps` array.

## API

```tsx
<Timeline
  orientation="vertical"
  variant="default"
  dir="ltr"
  steps={[
    { label: "Banha", caption: "Left at 07:40", date: "16 Nov 2026", state: "finished" },
    { label: "Tanta", caption: "Due at 08:15", date: "16 Nov 2026", state: "active" },
    { label: "Alexandria", caption: "Due at 09:40", date: "16 Nov 2026", state: "inactive" },
  ]}
/>
```

`TimelineStep` supports `label`, `caption`, `date`, `topDate`, `bottomDate`, `state`, `icon`, and visibility flags for leading/top/bottom dates, caption, connector line, and bottom padding.

## Token Contract

- `--bg-brand-default`: filled icon marker
- `--bg-default`: default marker center
- `--bg-muted`: inactive icon marker
- `--border-brand-strong`: finished connector line
- `--border-default`: active and inactive connector line
- `--content-default`: labels and inactive check
- `--content-subtle`: dates and captions
- `--radius-full`: marker and line radius

## Pixel Rules

- Dates are `12px / 16px`, regular.
- Labels are `15px / 24px`, semibold.
- Captions are `14px / 20px`, regular.
- Default markers are a `16px` ring with a `2.5px` stroke in a `20px` column (vertical) or row (horizontal), so a horizontal default item is `128px` tall. The ring uses the brand strong border when finished or active and the default border when inactive.
- Icon markers are `28px` circles with an 18px check glyph, in a `28px` column or row.
- Connector lines are `2.5px` wide in vertical items and `3px` tall in horizontal items.
- Vertical item gaps use `12px`; horizontal item body spacing uses `10px`.
- Finished connector lines use the brand border color.
- Active and inactive connector lines use the default border color.
- RTL mirrors the date/content placement while preserving source step order.

## Install

```bash
npx banhaten add timeline
```

## Examples

Primary registry example: `examples/expanded/timeline-demo.tsx`.

Open the live component page or run `npx banhaten docs timeline` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/component-smoke.test.tsx` (2). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Timeline**:
  - Default markers are a 16px ring in a 20px slot.
  - Leading dates use a fixed 75px column (`--bh-timeline-leading-date-width`), so markers line up across items.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/Timeline.tsx: Timeline, TimelineItem` |
| `parts` | `Timeline`, `TimelineItem` |
| `registryDependencies` | None |
| `orientations` | `vertical`, `horizontal` |
| `states` | `finished`, `active`, `inactive` |
| `tokens` | `--bh-bg-brand-default`, `--bh-bg-default`, `--bh-bg-muted`, `--bh-border-brand-strong`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-font-family`, `--bh-font-weight-regular`, `--bh-font-weight-semibold`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-base-letter-spacing`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-md-font-size`, `--bh-text-body-md-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-line-height`, `--bh-timeline-grid-width`, `--bh-timeline-leading-date-width`, `--bh-timeline-narrow-width`, `--bh-timeline-sidebar-width`, `--elevation-component-focus-ring` |
| `variants` | `default`, `icon` |
<!-- registry-contract:end -->
