# Input Group

Input Group provides a tokenized shell for text inputs with protocol add-ons, prefixes, suffixes, and inline actions.

## API

```tsx
<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <InputGroupInput aria-label="Workspace URL" />
  <InputGroupButton>Save</InputGroupButton>
</InputGroup>
```

| Part | Purpose |
| --- | --- |
| `InputGroup` | shared input shell |
| `InputGroupAddon` | prefix or suffix content |
| `InputGroupInput` | native input |
| `InputGroupButton` | inline action |

| Prop | Values |
| --- | --- |
| `size` | `md`, `lg` |
| `variant` | `default`, `soft` |
| `state` | `default`, `error` |

## Token Contract

Input Group reuses Banhaten input width, height, radius, border, shadow, typography, and focus tokens.

## RTL

Use logical add-on order. Border placement uses logical inline sides.

## Accessibility

Give `InputGroupInput` an accessible label through `aria-label`, `aria-labelledby`, or a surrounding Field.
