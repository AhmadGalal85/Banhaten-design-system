# Empty State

Empty State is a reusable result-state composition for no-results, first-run, or cleared workflow moments. It uses a neutral tokenized icon halo, 17px semibold title text, 15px regular supporting copy, and optional Banhaten Button actions.

## API

```tsx
<EmptyState
  title="No results found"
  description="Try adjusting your search or filters"
  actions={[
    { label: "Reset filters", variant: "secondary" },
    { label: "Create item" },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `title` | `ReactNode` | required |
| `description` | `ReactNode` | none |
| `icon` | `ReactNode` | `SearchIcon` |
| `iconLabel` | `string` | decorative icon |
| `actions` | `EmptyStateAction[]` | `[]` |
| `align` | `center`, `start` | `center` |
| `size` | `default`, `compact` | `default` |
| `dir` | `ltr`, `rtl`, `auto` | `ltr` |

## Token Contract

- Icon halo: `--bh-bg-neutral-subtle`, `--bh-bg-neutral-soft`, `--bh-radius-full`
- Title: `--bh-text-heading-xs-semibold-*`, `--bh-content-default`
- Description: `--bh-text-body-md-regular-*`, `--bh-content-subtle`
- Spacing and sizing: `--bh-space-*`
- Actions: existing `Button` component variants and token contract

## RTL Rules

`EmptyState` inherits logical alignment through `dir`. Text uses `dir="auto"` so Arabic and English copy resolve naturally, while the action row preserves logical order in RTL containers.

## Install

```bash
npx banhaten add empty-state
```

## Examples

Primary registry example: `examples/expanded/empty-state-demo.tsx`.

Open the live component page or run `npx banhaten docs empty-state` to inspect source files, install command, and examples.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/expanded/EmptyState.tsx: EmptyState` |
| `parts` | `EmptyState` |
| `registryDependencies` | `button` |
| `alignments` | `center`, `start` |
| `features` | `neutral icon halo`, `title and description copy`, `primary and secondary actions`, `custom icon`, `RTL` |
| `sizes` | `default`, `compact` |
| `tokens` | `--bh-bg-neutral-subtle`, `--bh-content-default`, `--bh-content-subtle`, `--bh-empty-state-icon-stroke-width`, `--bh-font-family`, `--bh-radius-full`, `--bh-space-10xl-80`, `--bh-space-13xl-160`, `--bh-space-16xl-256`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-9xl-64`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-base-letter-spacing`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-heading-xs-semibold-font-size`, `--bh-text-heading-xs-semibold-font-weight`, `--bh-text-heading-xs-semibold-letter-spacing`, `--bh-text-heading-xs-semibold-line-height` |
<!-- registry-contract:end -->
