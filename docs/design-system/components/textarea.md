# Textarea

Textarea is the multiline field primitive for comments, notes, descriptions, and tag-style text entry. It supports label, helper and error text, default and tags modes, placeholder, filled, disabled, and RTL states.

## API

```tsx
<Textarea label="Comments" placeholder="Add context..." />
<Textarea mode="tags" label="Tags" defaultValue="Design, System" />
```

| Prop | Values |
| --- | --- |
| `mode` | `default`, `tags` |
| `state` | `placeholder`, `filled`, `disabled` |
| `hasError` | `boolean` |
| `label`, `helperText` | `ReactNode` |
| `dir` | `ltr`, `rtl` |

## Token Contract

Textarea uses Banhaten field surface, text, label, helper, error, tag, spacing, border, radius, disabled, and focus tokens.

## RTL

Textarea uses `text-start`, inherited direction, and logical field layout. Labels, helper text, and tag chips mirror without physical left/right styling.

## Accessibility

Connect labels and helper/error text through component props. Use visible error text with `hasError` rather than color alone.

## Install

```bash
npx banhaten add textarea
```

## Examples

Primary registry example: `examples/textarea-demo.tsx`.

Open the live component page or run `npx banhaten docs textarea` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textAlignment`: Uses text-start and dir="auto" so Arabic and English content align naturally.
- `spacing`: Uses inherited direction and flex order so labels, helper icons, and tag chips mirror without physical left/right rules.
