# Page Header

Page headers introduce a page or section with optional hierarchy, title metadata, actions, description, and local tabs.

Figma reference: `Page Header`, node `1154:2816` in `Design system 3.0 Copy`.

## API

```tsx
<PageHeader
  title="Section Tile"
  metaInfo="Meta info"
  description="Section description"
  breadcrumbs={[{ label: "Home" }, { label: "Home" }]}
  actions={[{ label: "Button" }, { label: "Button" }]}
  tabs={{ items: ["Tab item", "Tab item", "Tab item"] }}
/>
```

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `string` | `Section Tile` |
| `metaInfo` | `string` | `Meta info` |
| `description` | `string` | `Section description` |
| `icon` | `ReactNode` or `false` | home icon |
| `breadcrumbs` | `PageHeaderBreadcrumb[]` or `false` | four `Home` items |
| `actions` | `PageHeaderAction[]` or `false` | four `Button` actions |
| `tabs` | `PageHeaderTabs` or `false` | underline `Tabs` |
| `dir` | `ltr` or `rtl` | `ltr` |

## Structure

The implementation follows the Figma hierarchy:

- Breadcrumb navigation above the section body.
- Title row with optional icon, title, and meta text.
- Action group aligned to the end of the title row.
- Optional body description below the title row.
- Underline `Tabs` spanning the full header width.

`PageHeader` reuses the existing `Tabs` component instead of duplicating tab behavior.

## Token Contract

The component consumes semantic CSS custom properties with Figma fallbacks:

- `--border-default`: `rgba(22, 64, 112, 0.15)`
- `--content-brand-default`: `#245ded`
- `--content-default`: `#101b2e`
- `--content-heading`: `#000000`
- `--content-muted`: `#7f8c9e`
- `--content-subtle`: `#4e596e`
- `--interactive-secondary-default`: `#f9fbfc`
- `--control-default`: `8px`

## Pixel Rules

- Header root is vertically padded by `20px`.
- Breadcrumb and body text use `15px / 24px`.
- Title uses `24px / 28px` at weight `600`.
- Meta text uses `12px / 16px`.
- Title row and action group are separated by `40px`.
- Action buttons are `36px` high with an `8px` radius, subtle border, drop shadow, and inner bottom shadow.
- Tabs use the existing `underline`, `md`, `fullWidth` tab treatment.

## Accessibility

- Breadcrumbs render as `<nav aria-label="Breadcrumb">` with an ordered list.
- Mark the current breadcrumb with `current: true` so it receives `aria-current="page"`.
- Separators are decorative and hidden from assistive technology.
- Action items render as real buttons or anchors.
- Focus states use the brand token and remain visible for keyboard users.
