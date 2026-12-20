# Catalog Components

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Catalog Components is an expanded-tier showcase bundle for catalog-style product pages. It brings together breadcrumbs, catalog-only dividers, catalog tag previews, file upload states, and table previews.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Reviewing catalog previews of breadcrumbs, dividers, tags, file upload states, and tables together
- Visual QA of the expanded catalog in one place

### Avoid

- Building product screens; install the individual components instead, such as Breadcrumbs, Divider, Tag, File Upload, and Table
<!-- usage-guidance:end -->

## API

```tsx
<CatalogComponentsShowcase dir="ltr" />
```

| Included part | Source |
| --- | --- |
| `Breadcrumbs` | expanded breadcrumbs component |
| `CatalogContentDivider`, `CatalogDivider` | catalog divider visuals |
| `Tag` | core tag component, previewed in the showcase |
| `FileUpload` | expanded upload states |
| `Table` | expanded table preview |

## Token Contract

The bundle uses expanded-tier CSS files plus Banhaten button, surface, border, spacing, typography, tag, upload, and table tokens. Treat this as a composition bundle, not a new primitive token namespace.

## RTL

Catalog examples include LTR and RTL states through the child components. Breadcrumbs, upload rows, table content, and tags should inherit direction from the wrapper.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.13.0 (2026-11-19)

- **Changed:** Catalog Components showcase cards no longer use the control shadow (`--elevation-component-default`, with its dark bottom inset). They are 1px `border-subtle` cards with no shadow, like the Figma library's cards. The unused `--slideout-elevation-surface` variable is gone. The control shadow stays on controls and on the places Figma uses `component/default`: the FileUpload icon tile and file rows, and the active Onboarding Step.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/CatalogComponentsShowcase.tsx: CatalogComponentsShowcase`, `components/expanded/CatalogDivider.tsx: CatalogContentDivider, CatalogDivider` |
| `parts` | `CatalogContentDivider`, `CatalogDivider`, `CatalogComponentsShowcase` |
| `registryDependencies` | `breadcrumbs`, `button`, `file-upload`, `table`, `tag` |
| `modes` | `showcase`, `divider`, `content-divider` |
| `states` | `label`, `action`, `disabled-action` |
| `tokens` | `--bh-bg-raised`, `--bh-border-subtle`, `--bh-catalog-file-grid-max`, `--bh-catalog-file-grid-min`, `--bh-catalog-file-preview-max`, `--bh-catalog-file-preview-min`, `--bh-content-default`, `--bh-content-subtle`, `--bh-font-family`, `--bh-font-weight-regular`, `--bh-radius-lg-8`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-base-letter-spacing`, `--bh-text-body-md-font-size`, `--bh-text-body-md-line-height`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-heading-xs-semibold-font-size`, `--bh-text-heading-xs-semibold-font-weight`, `--bh-text-heading-xs-semibold-line-height` |
| `variants` | `solid-divider`, `dotted-divider` |
<!-- registry-contract:end -->
