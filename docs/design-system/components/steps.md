# Steps

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=255-125877), main components [HorizontalSteps](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=570-2780), [VerticalSteps](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=567-76719).
<!-- component-status:end -->

Steps show progress through a sequential task. The implementation follows the Figma nodes `HorizontalSteps` (`570:2780`), `VerticalSteps` (`567:76719`), `VerticalStepItem` (`567:5342`), and `HorizontalStepItem` (`569:78346`).

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Multi-step flows such as onboarding, checkout, or a request wizard, showing the current step
- Progress through a fixed sequence of stages

### Avoid

- Dated events or history; use Timeline or Activity Feed
- A checklist users complete in any order; use Onboarding Step List Item
- Continuous progress; use Progress
<!-- usage-guidance:end -->

## API

```tsx
<Steps
  direction="horizontal"
  indicator="icon"
  dir="ltr"
  items={[
    { label: "Sender", caption: "Pickup in Banha", supportText: "Step 1 of 6" },
    { label: "Receiver", caption: "Name and address", supportText: "Step 2 of 6" },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `direction` | `horizontal`, `vertical` | `horizontal` |
| `indicator` | `icon`, `number`, `dot-sm`, `dot-lg` | `icon` |
| `color` | `inverted`, `default`, `green`, `aqua`, `sky`, `blue`, `purple`, `fuchsia`, `rose`, `red`, `amber`, `golden` | `inverted` |
| `alignment` | `leading`, `trailing` | `leading` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `items` | `StepItem[]` | six default steps |

## Pixel Rules

- Step markers are `28px` circles using `--bg-inverse` with white icon or semibold number text.
- `color` follows Figma `StepNumberItem`: `default` is `--bh-bg-muted` with a `1px` `--bh-border-default` ring and `--bh-content-default` text; the accents fill with `--bh-bg-accent-{color}-default` (`sky` uses `-base`) and `--bh-content-on-color` text, except `golden`, which uses `--bh-content-on-light`. A `StepItem` can set its own `color`.
- `dot-sm` and `dot-lg` follow Figma `StepIconItem`: a `12px` or `20px` `--bh-bg-neutral-medium` dot centred in the `28px` marker box.
- Connector lines are `1px` using `--border-default`.
- Horizontal items are `240px` wide in standalone mode and flex equally inside `HorizontalSteps`.
- Horizontal item content uses `15px / 24px` medium labels and `14px / 20px` captions.
- Vertical items are `384px` wide with a `24px` gap between marker rail and content.
- Vertical item labels use `17px / 28px`; support text and captions use `15px / 24px`.
- Vertical slot content is `76px` tall with the purple subtle background and dashed purple border.
- Action buttons are `36px` tall with the design-system primary and secondary treatment.
- RTL mirrors marker placement, text alignment, support text order, and horizontal connector direction.

## Install

```bash
npx banhaten add steps
```

## Examples

Primary registry example: `examples/expanded/steps-demo.tsx`.

Open the live component page or run `npx banhaten docs steps` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/expanded/steps.css`, `components/expanded/Steps.tsx`.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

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

### 0.12.0 (2026-11-17)

- **Added:** Steps take `color` and `indicator="dot-sm" | "dot-lg"`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/Steps.tsx: HorizontalStepItem, ProgressSteps, Steps, VerticalStepItem` |
| `parts` | `HorizontalStepItem`, `ProgressSteps`, `Steps`, `VerticalStepItem` |
| `registryDependencies` | `button` |
| `props.Steps.indicator` | `"icon" \| "number" \| "dot-sm" \| "dot-lg"; default "icon"; Marker type: a check icon, the step number, or a 12px (dot-sm) or 20px (dot-lg) bg/neutral/medium dot in the 28px marker box (Figma StepIconItem / StepNumberItem).; since 0.12.0` |
| `props.Steps.color` | `"inverted" \| "default" \| "green" \| "aqua" \| "sky" \| "blue" \| "purple" \| "fuchsia" \| "rose" \| "red" \| "amber" \| "golden"; default "inverted"; Marker fill for icon and number markers (Figma StepNumberItem color). inverted is the dark bg/inverse marker; default is bg/muted with a border/default ring; accents fill with content/on-color (golden uses content/on-light). Items can override it with item.color; HorizontalStepItem and VerticalStepItem take the same color prop.; since 0.12.0` |
| `colors` | `inverted`, `default`, `green`, `aqua`, `sky`, `blue`, `purple`, `fuchsia`, `rose`, `red`, `amber`, `golden` |
| `modes` | `steps`, `progress-steps`, `horizontal-item`, `vertical-item` |
| `orientations` | `horizontal`, `vertical` |
| `states` | `complete`, `active`, `todo` |
| `tokens` | `--bh-bg-accent-amber-default`, `--bh-bg-accent-aqua-default`, `--bh-bg-accent-blue-default`, `--bh-bg-accent-fuchsia-default`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-green-default`, `--bh-bg-accent-purple-default`, `--bh-bg-accent-purple-subtle`, `--bh-bg-accent-red-default`, `--bh-bg-accent-rose-default`, `--bh-bg-accent-sky-default`, `--bh-bg-inverse`, `--bh-bg-muted`, `--bh-bg-neutral-medium`, `--bh-border-accent-purple-strong`, `--bh-border-default`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-inverse`, `--bh-content-on-brand`, `--bh-content-on-color`, `--bh-content-on-light`, `--bh-content-subtle`, `--bh-control-default`, `--bh-duration-default`, `--bh-easing-standard`, `--bh-font-family`, `--bh-font-weight-medium`, `--bh-font-weight-regular`, `--bh-font-weight-semibold`, `--bh-interactive-brand-default`, `--bh-interactive-secondary-default`, `--bh-radius-full`, `--bh-radius-sm-4`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-9xl-64`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxxs-1`, `--bh-steps-horizontal-width`, `--bh-steps-indicator-panel-width`, `--bh-steps-vertical-width`, `--bh-text-base-letter-spacing`, `--bh-text-body-lg-medium-font-size`, `--bh-text-body-lg-medium-line-height`, `--bh-text-body-md-font-size`, `--bh-text-body-md-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size` |
| `variants` | `icon`, `number`, `dot-sm`, `dot-lg` |
<!-- registry-contract:end -->
`ProgressSteps` covers compact bar progress and status-aware marker sequences used in setup and enrollment flows.
