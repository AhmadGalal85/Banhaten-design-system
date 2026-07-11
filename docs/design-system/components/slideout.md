# Slideout

`Slideout` renders a right- or left-aligned panel for focused secondary workflows. It supports desktop and mobile breakpoints, three desktop widths, optional header action, optional footer actions, and LTR/RTL direction.

Figma reference: `Slideout`, node `256:19065`.

## Examples

The local implementation includes these Figma slot-content examples:

| Example | Figma node |
| --- | --- |
| Filters | `256:18779` |
| User profile activity | `256:18872` |
| Payment detail | `256:18901` |
| Payment detail 02 | `256:18964` |

## API

```tsx
<Slideout size="small" breakpoint="desktop" dir="ltr">
  <SlideoutFiltersExample />
</Slideout>
```

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `small`, `medium`, `large` | `small` |
| `breakpoint` | `desktop`, `mobile` | `desktop` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `title` | `string` | none |
| `headerAction` | `boolean` | `true` |
| `footer` | `boolean` | `true` |
| `secondaryAction` | `boolean` | `true` |

## Layout

- Desktop outer sizes match the Figma matrix: small `356px`, medium `416px`, and large `516px`, each at `900px` height.
- Mobile uses `375px x 812px` and removes the desktop panel corner radius.
- Header and footer are fixed-height regions; the body owns vertical scrolling.
- Slot content is passed as children so product workflows can compose filters, activity, payment details, forms, or custom content without changing the panel API.

## Accessibility

- The panel uses `role="dialog"` with the current title as its accessible label.
- Close and action controls are real buttons.
- Slot examples keep text content as real text and mirror layout through `dir="rtl"` rather than separate component APIs.

## Install

```bash
npx banhaten add slideout
```

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/expanded/slideout.css`, `components/expanded/Slideout.tsx`.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/expanded/Slideout.tsx: Slideout` |
| `parts` | `Slideout` |
| `registryDependencies` | None |
| `tokens` | `--bh-bg-accent-amber-soft`, `--bh-bg-accent-aqua-soft`, `--bh-bg-accent-purple-default`, `--bh-bg-accent-rose-soft`, `--bh-bg-always-dark`, `--bh-bg-always-white`, `--bh-bg-brand-default`, `--bh-bg-default`, `--bh-bg-dim`, `--bh-bg-inverse`, `--bh-bg-muted`, `--bh-bg-neutral-medium`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-bg-success-default`, `--bh-bg-warning-soft`, `--bh-bg-warning-subtle`, `--bh-border-default`, `--bh-border-input`, `--bh-border-subtle`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-link`, `--bh-content-on-brand`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-control-default`, `--bh-font-family`, `--bh-font-weight-bold`, `--bh-font-weight-medium`, `--bh-icon-stroke-220`, `--bh-interactive-brand-default`, `--bh-interactive-ghost-hover`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-sm-4`, `--bh-space-11xl-96`, `--bh-space-12xl-128`, `--bh-space-18xl-320`, `--bh-space-19xl-384`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-3xs-semibold-font-size`, `--bh-text-body-3xs-semibold-font-weight`, `--bh-text-body-3xs-semibold-line-height`, `--bh-text-body-lg-regular-font-size`, `--bh-text-body-lg-regular-line-height`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-heading-md-semibold-font-size`, `--bh-text-heading-md-semibold-line-height`, `--bh-text-heading-sm-medium-font-size`, `--bh-text-heading-sm-medium-font-weight`, `--bh-text-heading-sm-medium-line-height`, `--bh-text-heading-xs-medium-font-size`, `--bh-text-heading-xs-medium-font-weight`, `--bh-text-heading-xs-medium-line-height`, `--shadow-button-raised`, `--shadow-button-soft`, `--shadow-checkbox-control`, `--shadow-component-default`, `--shadow-input` |
<!-- registry-contract:end -->
