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

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into `registry/styles/globals.css` as a `--bh-*` token or alias first.

- Backgrounds: `--bh-bg-danger-subtle`, `--bh-bg-success-subtle`, `--bh-bg-warning-subtle`, `--bh-bg-info-subtle`, `--bh-bg-neutral-subtle`
- Borders: `--bh-border-danger-subtle`, `--bh-border-success-subtle`, `--bh-border-warning-subtle`, `--bh-border-info-subtle`, `--bh-border-subtle`, `--bh-border-default`
- Content: `--bh-content-danger-strong`, `--bh-content-success-strong`, `--bh-content-warning-strong`, `--bh-content-brand-strong`, `--bh-content-default`
- Shape: `--bh-radius-lg-8`, `--bh-radius-xl-10`, `--bh-radius-full`
- Space: `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-3xl-16`, `--bh-space-4xl-20`

## Accessibility

- The close affordance is a real button.
- Action links are rendered as real buttons to support product actions.
- `dir` controls visual and reading direction for English and Arabic states.

## Install

```bash
npx banhaten add alert
```

## Examples

Primary registry example: `examples/alert-demo.tsx`.

Open the live component page or run `npx banhaten docs alert` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: false
- `textAlignment`: Uses dir="auto" on title and description while the root dir prop mirrors icon, action, and close placement.
- `spacing`: Uses flexbox, gap, and logical direction so compact and expandable RTL layouts match the Figma matrix.
