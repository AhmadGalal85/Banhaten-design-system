# Steps

Steps show progress through a sequential task. The implementation follows the Figma nodes `HorizontalSteps` (`570:2780`), `VerticalSteps` (`567:76719`), `VerticalStepItem` (`567:5342`), and `HorizontalStepItem` (`569:78346`).

## API

```tsx
<Steps
  direction="horizontal"
  indicator="icon"
  dir="ltr"
  items={[
    { label: "Label", caption: "Caption", supportText: "Support" },
    { label: "Label", caption: "Caption", supportText: "Support" },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `direction` | `horizontal`, `vertical` | `horizontal` |
| `indicator` | `icon`, `number` | `icon` |
| `alignment` | `leading`, `trailing` | `leading` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `items` | `StepItem[]` | six default steps |

## Pixel Rules

- Step markers are `28px` circles using `--bg-inverse` with white icon or semibold number text.
- Connector lines are `1px` using `--border-default`.
- Horizontal items are `240px` wide in standalone mode and flex equally inside `HorizontalSteps`.
- Horizontal item content uses `15px / 24px` medium labels and `14px / 20px` captions.
- Vertical items are `400px` wide with a `24px` gap between marker rail and content.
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

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/expanded/Steps.tsx: HorizontalStepItem, ProgressSteps, Steps, VerticalStepItem` |
| `parts` | `HorizontalStepItem`, `ProgressSteps`, `Steps`, `VerticalStepItem` |
| `registryDependencies` | `button` |
| `modes` | `steps`, `progress-steps`, `horizontal-item`, `vertical-item` |
| `orientations` | `horizontal`, `vertical` |
| `states` | `complete`, `active`, `todo` |
| `tokens` | `--bh-bg-accent-purple-subtle`, `--bh-bg-inverse`, `--bh-border-accent-purple-strong`, `--bh-border-default`, `--bh-content-default`, `--bh-content-inverse`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-control-default`, `--bh-font-family`, `--bh-font-weight-medium`, `--bh-font-weight-regular`, `--bh-font-weight-semibold`, `--bh-icon-stroke-300`, `--bh-interactive-brand-default`, `--bh-interactive-secondary-default`, `--bh-radius-full`, `--bh-radius-sm-4`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-9xl-64`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxxs-1`, `--bh-steps-horizontal-width`, `--bh-steps-indicator-panel-width`, `--bh-steps-vertical-width`, `--bh-text-base-letter-spacing`, `--bh-text-body-lg-medium-font-size`, `--bh-text-body-lg-medium-line-height`, `--bh-text-body-md-font-size`, `--bh-text-body-md-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size` |
| `variants` | `icon`, `number` |
<!-- registry-contract:end -->
`ProgressSteps` covers compact bar progress and status-aware marker sequences used in setup and enrollment flows.
