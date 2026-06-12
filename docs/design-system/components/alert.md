# Alert

`Alert` presents contextual feedback with compact and expandable layouts.

Figma reference: `Design system 3.0 Copy / Alert`, node `158:4645`.

## Variants

The implementation covers the Alert matrix from Figma:

| Prop | Values |
| --- | --- |
| `status` | `danger`, `success`, `warning`, `info`, `neutral` |
| `isExpandable` | `false`, `true` |
| `dir` | `ltr`, `rtl` |

## API

```tsx
<Alert status="danger" />
<Alert status="success" isExpandable dir="rtl" />
```

| Prop | Default |
| --- | --- |
| `status` | `danger` |
| `isExpandable` | `false` |
| `dir` | `ltr` |
| `title` | localized demo title |
| `description` | localized demo description |
| `actions` | localized link actions |
| `showActions` | `true` |
| `showCloseButton` | `true` |
| `onClose` | none |

## Pixel Rules

- Compact alerts are `470px` wide and `56px` tall with `16px` padding.
- Expandable alerts are `500px` wide with `20px 16px` padding.
- Compact rows use `8px` radius; expandable rows use `10px` radius.
- Status icons and close controls are `20px`; the close glyph is `16px`.
- Compact content uses `8px` between icon and title.
- Expandable content uses `12px` between icon, copy, close, and action rows.
- Titles use `15px / 24px` medium text.
- Descriptions use `14px / 20px` regular text at `80%` opacity.

## Token Contract

The component consumes semantic CSS custom properties with Figma fallbacks:

- Backgrounds: `--bg-danger-subtle`, `--bg-success-subtle`, `--bg-warning-subtle`, `--bg-info-subtle`, `--bg-neutral-subtle`
- Borders: `--border-danger-subtle`, `--border-success-subtle`, `--border-warning-subtle`, `--border-info-subtle`, `--border-subtle`, `--border-default`
- Content: `--content-danger-strong`, `--content-success-strong`, `--content-warning-strong`, `--content-brand-strong`, `--content-default`
- Shape: `--radius-lg-8`, `--radius-xl-10`, `--radius-full`
- Space: `--space-md-8`, `--space-xl-12`, `--space-3xl-16`, `--space-4xl-20`

## Accessibility

- The close affordance is a real button.
- Action links are rendered as real buttons to support product actions.
- `dir` controls visual and reading direction for English and Arabic states.
