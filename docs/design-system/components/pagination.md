# Pagination

Pagination navigates paged result sets, tables, and long lists. It supports numeric, simple, and summary layouts, soft and ghost styles, exact control geometry, captions, and RTL labels.

## API

```tsx
<Pagination page={3} totalPages={12} type="numeric" />
<Pagination dir="rtl" page={2} totalPages={8} type="summary" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `type` | `numeric`, `simple`, `summary` | `numeric` |
| `variant` | `soft`, `ghost` | `soft` |
| `page` | number | `1` |
| `totalPages` | number | required |
| `labels` | localized label overrides | direction-aware defaults |

## Token Contract

Pagination uses Banhaten control height, radius, border, background, content, focus, icon, caption, and shadow tokens.

## RTL

Passing `dir="rtl"` switches default labels to Arabic and mirrors previous/next directional icons with `data-rtl-flip="true"`.

## Accessibility

Wrap pagination in a navigation landmark with a descriptive label. Current page controls should expose current state, and previous/next buttons should have readable labels.

## Install

```bash
npx banhaten add pagination
```

## Examples

Primary registry example: `examples/pagination-demo.tsx`.

Open the live component page or run `npx banhaten docs pagination` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `labels`: Defaults to Arabic labels when dir="rtl" is provided or the document direction is RTL.
- `directionalIconFlip`: Inline Figma arrow vectors use data-rtl-flip="true" so previous and next controls mirror in RTL.
- `spacing`: Uses logical flex direction, gap, and text direction so English and Arabic captions align naturally.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the registry contract, not this table.

| Field | Values |
| --- | --- |
| `parts` | `Pagination` |
| `registryDependencies` | None |
| `tokens` | `--bh-border-brand-strong`, `--bh-content-disabled`, `--bh-icon-stroke-225`, `--bh-pagination-action-gap`, `--bh-pagination-active-bg`, `--bh-pagination-active-border`, `--bh-pagination-active-content`, `--bh-pagination-caption-content`, `--bh-pagination-caption-font-weight`, `--bh-pagination-caption-width`, `--bh-pagination-control-content`, `--bh-pagination-control-gap`, `--bh-pagination-control-ghost-bg`, `--bh-pagination-control-ghost-hover`, `--bh-pagination-control-ghost-pressed`, `--bh-pagination-control-label-padding-x`, `--bh-pagination-control-label-rtl-padding-x`, `--bh-pagination-control-soft-bg`, `--bh-pagination-control-soft-hover`, `--bh-pagination-control-soft-pressed`, `--bh-pagination-control-text-gap`, `--bh-pagination-control-text-padding-x`, `--bh-pagination-control-text-rtl-gap`, `--bh-pagination-control-text-rtl-padding-x`, `--bh-pagination-font-size`, `--bh-pagination-icon-size`, `--bh-pagination-item-size`, `--bh-pagination-label-font-weight`, `--bh-pagination-letter-spacing`, `--bh-pagination-line-height`, `--bh-pagination-numeric-width`, `--bh-pagination-page-bg`, `--bh-pagination-page-content`, `--bh-pagination-page-gap`, `--bh-pagination-page-hover`, `--bh-pagination-page-pressed`, `--bh-pagination-radius`, `--bh-pagination-root-gap`, `--bh-pagination-simple-width`, `--bh-space-md-8`, `--shadow-pagination-active`, `--shadow-pagination-control`, `--shadow-pagination-focus` |
| `types` | `numeric`, `simple`, `summary` |
| `variants` | `soft`, `ghost` |
<!-- registry-contract:end -->
