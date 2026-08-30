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
| `tabs.fullWidth` | `boolean` | `true`; set `false` for content-width triggers |
| `dir` | `ltr` or `rtl` | `ltr` |

## Structure

The implementation follows the Figma hierarchy:

- Breadcrumb navigation above the section body.
- Title row with optional icon, title, and meta text.
- Action group aligned to the end of the title row.
- Optional body description below the title row.
- Underline `Tabs` spanning the full header width. Triggers take equal shares by default and can opt into content width with `tabs.fullWidth: false`.

The title and description each resolve their own content direction. This keeps punctuation attached to the content when its script opposes the surrounding page direction, without changing the mirrored header layout.

`PageHeader` reuses the existing `Button` and `Tabs` components instead of duplicating their behavior or visual contracts. Action descriptors render as `secondary`, default-density Buttons; PageHeader owns only their grouping and placement.

Breadcrumb items retain Breadcrumbs' icon-slot contract: populated slots use the canonical icon geometry, while empty slots collapse instead of reserving space inside the header.

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

- Content: `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-heading`, `--bh-content-muted`, `--bh-content-subtle`
- Actions inherit Button's secondary surface, border, typography, focus, and disabled tokens instead of redeclaring them in PageHeader.
- Breadcrumb icon visibility and geometry remain owned by Breadcrumbs.

## Pixel Rules

- Header root is vertically padded by `20px`.
- Breadcrumb and body text use `15px / 24px`.
- Title uses `24px / 28px` at weight `600`.
- Meta text uses `12px / 16px`.
- Title row and action group are separated by `40px`.
- Populated breadcrumb icon slots remain `20px`; empty slots collapse to `0px`.
- Actions use Button's `secondary`, `density="default"` contract (`36px` high, resolving to `sm`); PageHeader owns only action-group placement and gap.
- Tabs use the existing `underline`, `md`, `fullWidth` treatment by default. Full-width triggers keep equal shares while labels fit; both full and content-width modes preserve intrinsic label width and scroll horizontally when the row is narrower than its labels.

## Accessibility

- Breadcrumbs render as `<nav aria-label="Breadcrumb">` with an ordered list.
- Mark the current breadcrumb with `current: true` so it receives `aria-current="page"`.
- Separators are decorative and hidden from assistive technology.
- Action items render as real buttons or anchors.
- Action focus and disabled states come from Button; breadcrumb focus remains visible for keyboard users.
- Tab labels remain complete and non-overlapping; constrained rows scroll locally instead of truncating or painting one label over another.

## Install

```bash
npx banhaten add page-header
```

## Examples

Primary registry example: `examples/expanded/page-header-demo.tsx`.

Open the live component page or run `npx banhaten docs page-header` to inspect source files, install command, and examples.

## RTL Rules

The header layout inherits document direction and uses logical spacing. The title and description independently use `dir="auto"`, so Latin copy in an RTL header (and Arabic copy in an LTR header) keeps neutral punctuation at its content end while breadcrumbs, actions, metadata, and tabs retain the header direction. Horizontal tab overflow follows that inherited direction without changing or truncating label copy.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/expanded/PageHeader.tsx: PageHeader` |
| `parts` | `PageHeader` |
| `registryDependencies` | `breadcrumbs`, `button`, `tabs` |
| `features` | `Breadcrumb-owned icon-slot visibility`, `Button-owned default-density secondary action styling`, `content-safe horizontal tab overflow`, `full-width tab opt-out` |
| `modes` | `breadcrumbs`, `metadata`, `description`, `actions`, `tabs` |
| `states` | `default`, `without-icon`, `without-actions`, `without-tabs` |
| `tokens` | `--bh-button-label-padding-x`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-focus-ring-width`, `--bh-font-family`, `--bh-icon-stroke-190`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-7xl-40`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-heading-md-semibold-font-size`, `--bh-text-heading-md-semibold-font-weight`, `--bh-text-heading-md-semibold-line-height` |
<!-- registry-contract:end -->
