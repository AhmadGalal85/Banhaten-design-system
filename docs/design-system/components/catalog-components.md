# Catalog Components

Catalog Components is an expanded-tier showcase bundle for catalog-style product pages. It brings together breadcrumbs, catalog-only dividers, catalog tag previews, file upload states, and table previews.

## API

```tsx
<CatalogComponentsShowcase dir="ltr" />
```

| Included part | Source |
| --- | --- |
| `Breadcrumbs` | expanded breadcrumbs component |
| `CatalogContentDivider`, `CatalogDivider` | catalog divider visuals |
| `CatalogTag` | catalog tag previews |
| `FileUpload` | expanded upload states |
| `Table` | expanded table preview |

## Token Contract

The bundle uses expanded-tier CSS files plus Banhaten button, surface, border, spacing, typography, tag, upload, and table tokens. Treat this as a composition bundle, not a new primitive token namespace.

## RTL

Catalog examples include LTR and RTL states through the child components. Breadcrumbs, upload rows, table content, and tags should inherit direction from the wrapper.

## Accessibility

Use the individual child component docs for production semantics. This page is a bundled visual reference for catalog composition and component fit.

## Install

```bash
npx banhaten add catalog-components
```

## Examples

Primary registry example: `examples/expanded/catalog-components-demo.tsx`.

Open the live component page or run `npx banhaten docs catalog-components` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/expanded/CatalogComponentsShowcase.tsx: CatalogComponentsShowcase`, `components/expanded/CatalogDivider.tsx: CatalogContentDivider, CatalogDivider`, `components/expanded/CatalogTag.tsx: CatalogTag` |
| `parts` | `CatalogContentDivider`, `CatalogDivider`, `CatalogComponentsShowcase`, `CatalogTag` |
| `registryDependencies` | `breadcrumbs`, `button`, `file-upload`, `table` |
| `tokens` | `--bh-bg-brand-soft`, `--bh-bg-danger-default`, `--bh-bg-default`, `--bh-bg-inverse`, `--bh-bg-muted`, `--bh-bg-raised`, `--bh-border-brand-strong`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-catalog-file-grid-max`, `--bh-catalog-file-grid-min`, `--bh-catalog-file-preview-max`, `--bh-catalog-file-preview-min`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-control-default`, `--bh-focus-ring-width`, `--bh-font-family`, `--bh-font-weight-bold`, `--bh-font-weight-medium`, `--bh-font-weight-regular`, `--bh-icon-stroke-225`, `--bh-interactive-ghost-hover`, `--bh-interactive-soft-default`, `--bh-opacity-65`, `--bh-opacity-tag-muted`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-xs-2`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-base-letter-spacing`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-3xs-regular-font-size`, `--bh-text-body-md-font-size`, `--bh-text-body-md-line-height`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-heading-xs-semibold-font-size`, `--bh-text-heading-xs-semibold-font-weight`, `--bh-text-heading-xs-semibold-line-height`, `--shadow-button-focus`, `--shadow-component-default` |
<!-- registry-contract:end -->
