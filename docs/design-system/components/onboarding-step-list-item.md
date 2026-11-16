# Onboarding Step List Item

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=586-19686), main components [OnboardingStepList](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=587-27345), [OnboardingStepListItem](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=587-27227).
<!-- component-status:end -->

`OnboardingStepListItem` renders one vertical progress-list row for onboarding, setup, or guided task flows. It should be composed into a list by the parent flow, which controls line visibility for first and last items.

Figma reference: `OnboardingStepListItem`, node `587:27227`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Setup checklists where users see finished, current, and upcoming tasks
- Getting-started panels in a sidebar or dashboard

### Avoid

- A linear wizard inside one form; use Steps
- Agent work progress; use Task List
<!-- usage-guidance:end -->

## Variants

The Figma component defines these variants:

| State | Direction |
| --- | --- |
| `Finished` | LTR and RTL |
| `Active` | LTR and RTL |
| `inactive` | LTR and RTL |

Code uses lowercase semantic state values: `finished`, `active`, and `inactive`.

## API

```tsx
<OnboardingStepListItem
  state="finished"
  label="Sign your contract"
  dir="ltr"
  showLeadingLine
  showTrailingLine
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `state` | `finished`, `active`, `inactive` | `finished` |
| `label` | `string` | `Label` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `showLeadingLine` | `boolean` | `true` |
| `showTrailingLine` | `boolean` | `true` |

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

- Backgrounds: `--bh-bg-raised`
- Borders: `--bh-border-brand-strong`, `--bh-border-default`
- Content: `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-content-success-default`
- Shape: `--bh-control-default`
- Space: `--bh-space-lg-10`, `--bh-space-xl-12`

## Pixel Rules

- The row is `280px` wide and `40px` tall.
- Padding is `8px 12px` with a `10px` gap between the line wrap and label.
- Text uses Inter Medium `15px / 24px` with zero letter spacing.
- The line wrap is `24px` square.
- Finished uses an `18px` success check-circle glyph in a `20px` slot with `2px` default connector lines.
- Active uses a `2px x 20px` brand line, a default border, white raised fill, `8px` radius, and component shadow.
- Inactive uses a `2px x 40px` default connector line and subtle content color.
- RTL mirrors visual order through `dir="rtl"` and right-aligns the label.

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

- Connector lines and the finished icon are decorative in this primitive and are hidden from assistive technology.
- Parent onboarding lists should expose the overall progress semantics, current step, and completion status.
- Keep labels as real text and avoid using this row as the only status announcement.

## Install

```bash
npx banhaten add onboarding-step
```

## Examples

Primary registry example: `examples/expanded/onboarding-step-demo.tsx`.

Open the live component page or run `npx banhaten docs onboarding-step` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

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
| `supportedExports` | `components/expanded/OnboardingStepListItem.tsx: OnboardingStepListItem` |
| `parts` | `OnboardingStepListItem` |
| `registryDependencies` | None |
| `states` | `finished`, `active`, `inactive` |
| `tokens` | `--bh-bg-raised`, `--bh-border-brand-strong`, `--bh-border-default`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-control-default`, `--bh-font-family`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-icon-stroke-225`, `--bh-space-17xl-288`, `--bh-space-2xl-14`, `--bh-space-5xl-24`, `--bh-space-7xl-40`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-letter-spacing`, `--bh-text-body-md-medium-line-height`, `--elevation-component-default` |
<!-- registry-contract:end -->
