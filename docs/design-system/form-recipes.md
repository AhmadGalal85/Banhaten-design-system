# Form Recipes

## Labeled field with validation

Compose `Field`, `FieldLabel`, `FieldControl`, `FieldDescription`, and `FieldError`. Associate the input with its label, keep help text stable, and announce errors only when validation has run.

```tsx
<Field invalid={Boolean(error)}>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <FieldControl>
    <Input id="email" state={error ? "error" : "default"} />
  </FieldControl>
  <FieldDescription>Use your work email.</FieldDescription>
  {error ? <FieldError>{error}</FieldError> : null}
</Field>
```

## Selection and dates

Use `Select` for a bounded option set, `Autocomplete` for searchable options, and `DatePicker`/`DateRangePicker` for calendar input. Controlled values are preferred when validation, persistence, or URL state owns the result.

## RTL forms

Set direction at the form or application boundary. Labels and helper text use logical alignment; OTP, calendar, pagination, and selection keyboard movement resolve the inherited direction. Localize labels, placeholders, validation messages, date formatting, and number formatting in the product layer.
