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
