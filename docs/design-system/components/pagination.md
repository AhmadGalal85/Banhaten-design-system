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
