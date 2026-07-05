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
