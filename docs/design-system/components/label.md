# Label

Label renders accessible control labels with Banhaten typography, required markers, optional text, tone variants, and RTL-safe copy. It is backed by Radix Label.

## API

```tsx
<Label htmlFor="email" required>
  Email address
</Label>
```

| Prop | Values |
| --- | --- |
| `htmlFor` | target control id |
| `tone` | `default`, `subtle`, `danger` |
| `required` | `boolean` |
| `optionalText` | `ReactNode` |

## Token Contract

Label consumes Banhaten body-sm, body-xs, content, danger, spacing, and disabled-state tokens.

## RTL

Label uses logical inline spacing and `dir="auto"` for label and optional text.

## Accessibility

Use `htmlFor` for native controls. For complete form rows with description and error text, use `Field`.
