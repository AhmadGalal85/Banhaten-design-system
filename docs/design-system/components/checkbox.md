# Checkbox

Checkbox is the binary selection primitive for forms, preferences, batch actions, and card-style options. It includes the base Radix checkbox control plus `CheckboxCard` for labeled option rows.

## API

```tsx
<Checkbox aria-label="Accept terms" />

<CheckboxCard
  title="Email updates"
  description="Receive product and billing notifications."
  controlPosition="start"
/>
```

| Prop | Values |
| --- | --- |
| `checked` | Radix checkbox checked state |
| `disabled` | `boolean` |
| `CheckboxCard.controlPosition` | `start`, `end` |
| `CheckboxCard.state` | default, selected, disabled |

## Token Contract

Checkbox consumes Banhaten control size, radius, component shadow, border, background, content, interactive, disabled, and typography tokens.

## RTL

`CheckboxCard` uses logical start/end control placement. Labels and descriptions use tokenized body text and `dir="auto"` for mixed Arabic and English copy.

## Accessibility

Use native labels or `aria-label` for standalone checkboxes. Prefer `CheckboxCard` when the selection target needs title and description text.
