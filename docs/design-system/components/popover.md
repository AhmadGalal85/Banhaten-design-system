# Popover

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7781-14392), main components [Popover](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7781-14897).
<!-- component-status:end -->

Popover presents contextual controls, filters, actions, settings, and short help content near a trigger. It supports controlled and uncontrolled state, click, focus, and hover-capable triggers, positioned content, optional arrow, alignment, offsets, sizes, close affordance, and RTL-safe composition.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Small interactive panels anchored to a trigger, such as a filter form, color picker, or quick edit
- Rich help content with a title, description, and actions

### Avoid

- A list of actions; use Menu
- A one-line hint; use Tooltip
- Long or multi-step tasks; use Modal or Sheet
<!-- usage-guidance:end -->

## API

```tsx
<Popover>
  <PopoverTrigger>Filters</PopoverTrigger>
  <PopoverContent side="bottom" align="start">
    <PopoverHeader>
      <PopoverTitle>Filters</PopoverTitle>
      <PopoverClose />
    </PopoverHeader>
    <PopoverBody>Filter shipments by status.</PopoverBody>
  </PopoverContent>
</Popover>
```

| Prop | Values |
| --- | --- |
| `open`, `defaultOpen`, `onOpenChange` | controlled or uncontrolled state |
| `side` | `top`, `right`, `bottom`, `left` |
| `align` | `start`, `center`, `end` |
| `size` | `sm`, `md`, `lg`, `auto` |
| `offset` | `tight`, `default`, `loose` |
| `showArrow` | `boolean` |
| `container` | element to portal into; default `document.body` |


## Token Contract

Popover uses Banhaten popover width, padding, arrow, offset, surface, border, radius, shadow, trigger, typography, and z-index tokens.

## RTL

Top and bottom alignment use logical start/end behavior. Title and description slots use `dir="auto"` and product content can inherit the nearest direction.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 2 tests | `playground/e2e/components.spec.ts` (1), `playground/src/test/overlay-behavior.test.tsx` (1) |
| Roles, names and states | Tested, 3 tests | `playground/e2e/components.spec.ts` (1), `playground/src/test/overlay-behavior.test.tsx` (2) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/components.spec.ts` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Use popovers for non-modal contextual content. Use Dialog or Sheet for workflows that require focus trapping or stronger dismissal semantics.

## Install

```bash
npx banhaten add popover
```

## Examples

Primary registry example: `examples/popover-demo.tsx`.

Open the live component page or run `npx banhaten docs popover` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `alignment`: Top and bottom alignments use logical start/end so the panel edge and arrow align correctly in LTR and RTL.
- `spacing`: Uses logical layout and Banhaten spacing tokens for headers, bodies, footers, arrows, and trigger gaps.
- `textDirection`: Title and description slots use dir="auto" while product content can inherit the nearest direction.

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
| `since` | `0.1.3` |
| `supportedExports` | `components/popover.tsx: Popover, PopoverAnchor, PopoverBody, PopoverClose, PopoverContent, PopoverDescription, PopoverFooter, PopoverHeader, PopoverRoot, PopoverTitle, PopoverTrigger, popoverContentVariants` |
| `parts` | `Popover`, `PopoverRoot`, `PopoverAnchor`, `PopoverTrigger`, `PopoverContent`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverBody`, `PopoverFooter`, `PopoverClose` |
| `registryDependencies` | None |
| `alignments` | `start`, `center`, `end` |
| `features` | `filter popover`, `settings popover`, `actions popover`, `focus trigger`, `text link trigger`, `icon button trigger`, `optional arrow`, `RTL` |
| `offsets` | `tight`, `default`, `loose` |
| `sides` | `top`, `right`, `bottom`, `left` |
| `sizes` | `sm`, `md`, `lg`, `auto` |
| `tokens` | `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-control-default`, `--bh-font-family`, `--bh-interactive-ghost-hover`, `--bh-popover-arrow-depth`, `--bh-popover-arrow-width`, `--bh-popover-bg`, `--bh-popover-body-gap`, `--bh-popover-border`, `--bh-popover-close-icon-size`, `--bh-popover-close-size`, `--bh-popover-content-gap`, `--bh-popover-footer-gap`, `--bh-popover-header-gap`, `--bh-popover-lg-width`, `--bh-popover-max-width`, `--bh-popover-md-width`, `--bh-popover-offset`, `--bh-popover-offset-default`, `--bh-popover-offset-loose`, `--bh-popover-offset-tight`, `--bh-popover-padding`, `--bh-popover-radius`, `--bh-popover-sm-width`, `--bh-popover-trigger-gap`, `--bh-radius-full`, `--bh-shadow-behind`, `--bh-surface-ring`, `--bh-text-base-letter-spacing`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-z-popover`, `--elevation-button-focus`, `--elevation-component-focus-ring-sm`, `--elevation-popover-ring`, `--elevation-popover-shadow` |
<!-- registry-contract:end -->
