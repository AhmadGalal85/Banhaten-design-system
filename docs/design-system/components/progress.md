# Progress

Progress is a read-only progress meter for upload, setup, usage, and completion states. It supports top label, bottom label, helper-only, and inline indicator layouts, two track sizes, helper text, optional label text, an information icon, a spinner indicator, and inherited LTR/RTL direction.

The implementation follows the Figma progress components at `Design system 3.0 Copy / Progress` (`177:7992`) and `Progress Label` (`177:8141`).

## API

```tsx
<Progress
  aria-label="Upload progress"
  helperText="Preparing the final file"
  label="Upload"
  optional="(Optional)"
  showInfo
  showSpinner
  value={40}
/>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `lg`, `sm` |
| `labelPosition` | `top`, `bottom`, `none`, `inline` |
| `value` | number clamped between `min` and `max` |
| `showIndicator` | `boolean` |
| `showInfo` | `boolean` |
| `showSpinner` | `boolean` |

## Tokens

Progress uses existing Banhaten tokens only:

| Part | Token |
| --- | --- |
| Fill | `--bh-interactive-indicator-default` |
| Track | `--bh-bg-neutral-soft` |
| Radius | `--bh-radius-full` |
| Label | `--bh-text-body-xs-medium-*`, `--bh-content-default` |
| Optional and indicator | `--bh-text-body-xs-regular-*`, `--bh-text-body-2xs-regular-*`, `--bh-content-subtle` |
| Track height | `--bh-space-md-8`, `--bh-space-xs-4` |

## RTL

Progress inherits `dir` from its parent. The fill is anchored to the logical start edge, so LTR fills from the left and RTL fills from the right. Text nodes use `dir="auto"` and tokenized body styles.

## Install

```bash
npx banhaten add progress
```

## Examples

Primary registry example: `examples/progress-demo.tsx`.

Open the live component page or run `npx banhaten docs progress` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/progress.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `valueDirection`: The fill is anchored with logical start positioning, so LTR fills from left and RTL fills from right.
- `spacing`: Label, optional text, indicator, and helper copy use inherited direction, logical text alignment, and tokenized gaps.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/progress.tsx: Progress, progressTrackVariants, progressVariants` |
| `parts` | `Progress` |
| `registryDependencies` | None |
| `features` | `progressbar semantics`, `helper text`, `optional label text`, `info icon`, `spinner indicator`, `logical start fill` |
| `labelPositions` | `top`, `bottom`, `none`, `inline` |
| `sizes` | `sm`, `lg` |
| `tokens` | `--bh-bg-neutral-soft`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-interactive-indicator-default`, `--bh-progress-gap`, `--bh-progress-indicator-size`, `--bh-progress-track-height-current`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height` |
<!-- registry-contract:end -->
