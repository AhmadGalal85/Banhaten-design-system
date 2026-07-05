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
