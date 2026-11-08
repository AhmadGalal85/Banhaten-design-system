# Checkbox

Checkbox is the binary selection primitive for forms, preferences, batch actions, and card-style options. It includes the base Radix checkbox control plus `CheckboxCard` for labeled option rows.

## API

```tsx
<Checkbox aria-label="Accept terms" />

<CheckboxCard
  title="Email updates"
  description="Receive product and billing notifications."
  controlPosition="start"
/>
```

| Prop | Values |
| --- | --- |
| `checked` | Radix checkbox checked state |
| `disabled` | `boolean` |
| `CheckboxCard.controlPosition` | `start`, `end` |
| `CheckboxCard.state` | default, selected, disabled |

## Token Contract

Checkbox consumes Banhaten control size, radius, component shadow, border, background, content, interactive, disabled, and typography tokens.

## RTL

`CheckboxCard` uses logical start/end control placement. Labels and descriptions use tokenized body text and `dir="auto"` for mixed Arabic and English copy.

## Accessibility

Use native labels or `aria-label` for standalone checkboxes. Prefer `CheckboxCard` when the selection target needs title and description text.

## Install

```bash
npx banhaten add checkbox
```

## Examples

Primary registry example: `examples/checkbox-demo.tsx`.

Open the live component page or run `npx banhaten docs checkbox` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `controlPlacement`: The card uses start/end control placement so the checkbox mirrors correctly in RTL.
- `textDirection`: Labels and descriptions use dir="auto" and tokenized body-md/body-sm typography.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/checkbox.tsx: Checkbox, CheckboxCard, checkboxCardVariants, checkboxVariants` |
| `parts` | `Checkbox`, `CheckboxCard` |
| `registryDependencies` | None |
| `cardPositions` | `start`, `end` |
| `states` | `unchecked`, `checked`, `indeterminate`, `selected`, `disabled` |
| `tokens` | `--bh-bg-default`, `--bh-bg-disabled`, `--bh-bg-raised`, `--bh-bg-raised-hover`, `--bh-border-brand-strong`, `--bh-border-disabled`, `--bh-border-input`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-checkbox-card-border`, `--bh-checkbox-card-border-width`, `--bh-checkbox-card-border-width-active`, `--bh-checkbox-card-border-width-current`, `--bh-checkbox-card-content-gap`, `--bh-checkbox-card-gap`, `--bh-checkbox-card-label-gap`, `--bh-checkbox-card-media-icon-size`, `--bh-checkbox-card-padding`, `--bh-checkbox-card-radius`, `--bh-checkbox-card-text-gap`, `--bh-checkbox-card-width`, `--bh-checkbox-control-border`, `--bh-checkbox-control-radius`, `--bh-checkbox-control-size`, `--bh-checkbox-icon-size`, `--bh-checkbox-root-size`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-icon-stroke-300`, `--bh-interactive-checkbox-content`, `--bh-interactive-checkbox-default`, `--bh-interactive-checkbox-hover`, `--bh-opacity-60`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-checkbox-card`, `--elevation-checkbox-card-focus`, `--elevation-checkbox-control`, `--elevation-checkbox-focus`, `--elevation-component-default` |
<!-- registry-contract:end -->
