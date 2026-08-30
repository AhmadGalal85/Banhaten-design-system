# Collapsible

Collapsible wraps Radix Collapsible for disclosure sections with Banhaten trigger and content styling.

## API

```tsx
<Collapsible defaultOpen>
  <CollapsibleTrigger>Workspace details</CollapsibleTrigger>
  <CollapsibleContent>Billing and team settings.</CollapsibleContent>
</Collapsible>
```

| Part | Purpose |
| --- | --- |
| `Collapsible` | Radix root |
| `CollapsibleTrigger` | disclosure button |
| `CollapsibleContent` | expandable content region |

## Token Contract

Collapsible uses Banhaten spacing, radius, body typography, ghost hover, focus, and content tokens.

## RTL

The trigger and content use logical text alignment and inherit document direction.

## Accessibility

Radix manages expanded state, trigger attributes, and content relationships.

## Install

```bash
npx banhaten add collapsible
```

## Examples

Primary registry example: `examples/collapsible-demo.tsx`.

Open the live component page or run `npx banhaten docs collapsible` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textAlignment`: Trigger and content use logical text alignment and inherit direction.
- `spacing`: Icon and label spacing uses flex gap so it mirrors with document direction.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/collapsible.tsx: Collapsible, CollapsibleContent, CollapsibleTrigger` |
| `parts` | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` |
| `registryDependencies` | None |
| `features` | `controlled state`, `uncontrolled state`, `keyboard trigger`, `RTL` |
| `tokens` | `--bh-content-default`, `--bh-content-subtle`, `--bh-icon-stroke-200`, `--bh-interactive-ghost-hover`, `--bh-radius-lg-8`, `--bh-space-3xl-16`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-letter-spacing`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-button-focus` |
<!-- registry-contract:end -->
