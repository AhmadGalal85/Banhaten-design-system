# Input

Input is the text-entry field primitive for forms, filters, search, numeric entry, tags, shortcuts, add-ons, and action-adorned fields. It supports default and soft variants, md/lg sizing, helper and error text, and RTL-safe slot placement.

## API

```tsx
<Input label="Email" placeholder="name@example.com" />
<Input state="error" label="Amount" message="Enter a valid amount" />
```

| Prop | Values |
| --- | --- |
| `kind` | `default`, `shortcut`, `add-on`, `inline-add-on`, `tags`, `inline-tags`, `trailing-dropdown`, `leading-dropdown`, `quantity`, `quantity-2`, `trailing-button`, `leading-button` |
| `variant` | `default`, `soft` |
| `size` | `md`, `lg` |
| `state` | `default`, `filled`, `error`, `disabled` |
| `label`, `message` | `ReactNode` |

## Token Contract

Input consumes Banhaten field, control, typography, spacing, border, radius, content, disabled, error, and focus tokens. Add-on and button segments should use logical borders and shared field tokens.

## RTL

Input uses logical start/end slots and `text-start`. Labels, values, add-ons, tags, and helper text use `dir="auto"` where string copy is rendered.

## Accessibility

Connect labels and helper/error text through the component props when possible. Use `state="error"` with visible error copy instead of relying only on red borders.

## Install

```bash
npx banhaten add input
```

## Examples

Primary registry example: `examples/input-demo.tsx`.

Open the live component page or run `npx banhaten docs input` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textAlignment`: Uses text-start and dir="auto" so Arabic and English labels, values, add-ons, tags, and helper text align naturally.
- `spacing`: Uses logical start/end borders and inherited direction so leading and trailing segments mirror in RTL.
