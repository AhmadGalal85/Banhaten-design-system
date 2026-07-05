# Native Select

Native Select is a tokenized native `<select>` field for platform forms, mobile fallback, and lightweight option sets.

## API

```tsx
<NativeSelect
  label="Workspace"
  options={[
    { label: "Design", value: "design" },
    { label: "Engineering", value: "engineering" },
  ]}
/>
```

| Prop | Values |
| --- | --- |
| `size` | `md`, `lg` |
| `variant` | `default`, `soft` |
| `state` | `default`, `filled`, `error`, `disabled` |
| `options` | array of `{ label, value, disabled }` |

## Token Contract

Native Select reuses Banhaten select width, label, helper, trigger, border, focus, icon, and validation tokens.

## RTL

Native Select accepts `dir` and uses logical padding plus an inline-end chevron.

## Accessibility

Prefer `label` or an external `<Label htmlFor>` and use helper or error copy for validation context.

## Install

```bash
npx banhaten add native-select
```

## Examples

Primary registry example: `examples/native-select-demo.tsx`.

Open the live component page or run `npx banhaten docs native-select` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses logical padding and inline-end chevron placement.
- `textDirection`: Label and helper copy use dir="auto" through Label and helper text.
