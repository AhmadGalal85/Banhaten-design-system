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
