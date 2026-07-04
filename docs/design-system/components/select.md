# Select

Select is a Radix Select-backed field and menu system. It supports default and soft trigger styles, md/lg sizing, error, filled and disabled states, menu surfaces, checkbox or check selection, and item media for text, icons, avatars, companies, payment methods, and status dots.

## API

```tsx
<Select label="Country" placeholder="Choose country">
  <SelectMenuItem value="eg">Egypt</SelectMenuItem>
  <SelectMenuItem value="sa">Saudi Arabia</SelectMenuItem>
</Select>
```

| Prop | Values |
| --- | --- |
| `variant` | `default`, `soft` |
| `size` | `lg`, `md` |
| `state` | `default`, `filled`, `error`, `disabled` |
| `itemType` | `default`, `icon`, `avatar`, `company`, `payment`, `dot` |
| `selectionType` | `default`, `checkbox` |

## Token Contract

Select consumes Banhaten field, trigger, menu, item, checkbox, status, avatar, payment, typography, spacing, border, radius, shadow, and focus tokens.

## RTL

Values, labels, helper text, and menu item text use `text-start` and `dir="auto"`. Trigger icons and selected checks use logical placement so they mirror in RTL.

## Accessibility

Radix provides listbox semantics, focus management, typeahead, selection state, and keyboard behavior. Use visible helper or error text for validation states.
