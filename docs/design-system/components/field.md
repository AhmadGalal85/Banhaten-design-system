# Field

Field composes labels, controls, descriptions, and validation errors into accessible form rows. It gives Banhaten a shared form anatomy without forcing a validation library.

## API

```tsx
<Field invalid>
  <FieldLabel>Email</FieldLabel>
  <FieldControl>
    <Input state="error" />
  </FieldControl>
  <FieldError>Enter a valid email address.</FieldError>
</Field>
```

| Part | Purpose |
| --- | --- |
| `Field` | row context, ids, invalid and disabled state |
| `FieldLabel` | label connected to the control id |
| `FieldControl` | `asChild` slot that wires id and ARIA state |
| `FieldDescription` | helper text |
| `FieldError` | validation message with alert role |
| `FieldSet`, `FieldLegend`, `FieldGroup`, `FieldContent` | grouped form layout |

## Validation Pattern

Use native state for plain forms, or map your validation library state into `invalid`, `FieldError`, and the child control state.

```tsx
<Field invalid={Boolean(errors.email)}>
  <FieldLabel>Email</FieldLabel>
  <FieldControl>
    <Input state={errors.email ? "error" : "default"} />
  </FieldControl>
  {errors.email ? <FieldError>{errors.email.message}</FieldError> : null}
</Field>
```

## Token Contract

Field uses Banhaten spacing, content, danger, field, typography, and disabled tokens. Child controls keep ownership of their own surface tokens.

## RTL

Field uses logical grid and text-start alignment. Horizontal and responsive orientations mirror naturally under inherited `dir`.
