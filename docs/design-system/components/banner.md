# Banner

`Banner` presents short product announcements, notices, or lightweight calls to action.

Figma reference: `Design system 3.0 Copy / Banner`, node `237:39513`.

## Variants

The implementation covers the Banner matrix from Figma:

| Prop | Values |
| --- | --- |
| `type` | `slim`, `single-action-inline`, `single-action`, `input` |
| `size` | `floating`, `full-width` |
| `content` | `title`, `title-description` |
| `color` | `brand`, `grey`, `brand-light` |
| `dir` | `ltr`, `rtl` |

## API

```tsx
<Banner
  type="single-action"
  size="floating"
  content="title"
  color="brand"
  dir="ltr"
/>
```

| Prop | Default |
| --- | --- |
| `title` | localized demo title |
| `description` | localized demo description |
| `linkLabel` | `Link button` |
| `actionLabel` | `Button` |
| `inputPlaceholder` | `Placeholder` |
| `showIcon` | `true` |
| `showInlineAction` | `true` |
| `onAction` | none |
| `onClose` | none |

## Pixel Rules

- Root padding is `12px 16px`.
- Slim title rows are `48px`; slim title-description rows are `52px`.
- Single-action, inline-action, and input rows are `60px`.
- Floating rows use `10px` radius; full-width rows have square edges.
- Leading icon is `20px`; close icon is `16px`.
- Action controls and text inputs are `36px` tall with `8px` radius.
- LTR body text uses `15px / 24px`. RTL title-only body text uses `12px / 16px`.
- Title-description content uses a semibold title, a `17px / 28px` separator dot, and regular description text.

## Token Contract

The component consumes semantic CSS custom properties with Figma fallbacks:

- Backgrounds: `--bg-brand-default`, `--bg-brand-soft`, `--bg-muted`, `--bg-always-white`
- Content: `--content-default`, `--content-inverse`, `--content-link`, `--content-muted`, `--content-subtle`
- Borders: `--border-subtle`, `--border-input`
- Shape: `--control-default`, `--radius-lg-8`, `--radius-xl-10`
- Space: `--space-xs-4`, `--space-md-8`, `--space-lg-10`, `--space-xl-12`, `--space-3xl-16`

## Accessibility

- The banner root exposes an `aria-label`.
- Link, action, and close affordances are real buttons.
- The input variant uses a real text input with an `aria-label`.
- RTL is controlled through `dir="rtl"` so icon, text, action, input, and close placement mirror logically.
