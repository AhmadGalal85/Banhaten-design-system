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
