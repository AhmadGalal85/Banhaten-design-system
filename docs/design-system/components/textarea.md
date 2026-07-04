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
