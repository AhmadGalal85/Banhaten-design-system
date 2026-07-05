# Kbd

Kbd renders compact keyboard hints for shortcuts, command rows, and form help text.

## API

```tsx
<Kbd>⌘</Kbd>
<Kbd>K</Kbd>
<Kbd size="md">Shift</Kbd>
```

| Prop | Values |
| --- | --- |
| `size` | `sm`, `md` |

## Token Contract

Kbd uses Banhaten border, soft interactive background, radius, body-xs typography, and button shadow tokens.

## RTL

Kbd is direction-neutral. Use surrounding text direction for shortcut descriptions.

## Accessibility

Use Kbd as supporting text, not as the only label for an action.
