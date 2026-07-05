# Radio Group

Radio Group is the native-input single-choice primitive. It includes `Radio`, `RadioField`, `RadioGroup`, and `RadioGroupItem` for grouped labels, descriptions, errors, disabled state, controlled or uncontrolled values, and horizontal or vertical layout.

## API

```tsx
<RadioGroup
  label="Billing interval"
  defaultValue="monthly"
  orientation="vertical"
>
  <RadioGroupItem value="monthly" label="Monthly" />
  <RadioGroupItem value="annual" label="Annual" />
</RadioGroup>
```

| Prop | Values |
| --- | --- |
| `value`, `defaultValue` | controlled or uncontrolled value |
| `orientation` | `vertical`, `horizontal` |
| `state` | `default`, `error`, `disabled` |
| `label`, `description`, `errorMessage` | `ReactNode` |
| `controlPosition` | `start`, `end` on field/item rows |

## Token Contract

Radio Group uses Banhaten radio control, field gap, group spacing, text, helper, error, disabled, border, and focus tokens.

## RTL

`RadioField` and `RadioGroupItem` use logical start/end control placement. Labels, descriptions, and error text use `dir="auto"` and tokenized typography.

## Accessibility

The group uses `fieldset`, shared native radio names, label wrapping, and platform keyboard behavior. Provide visible error text when the group is invalid.

## Install

```bash
npx banhaten add radio-group
```

## Examples

Primary registry example: `examples/radio-group-demo.tsx`.

Open the live component page or run `npx banhaten docs radio-group` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `controlPlacement`: RadioField and RadioGroupItem use start/end control placement so the radio mirrors correctly in RTL.
- `textDirection`: Group labels, item labels, descriptions, and error text use dir="auto" with tokenized body typography.
- `semantics`: Uses native radio inputs with a shared group name, fieldset grouping, and label wrapping for platform keyboard and form behavior.
