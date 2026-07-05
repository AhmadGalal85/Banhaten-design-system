# Button

Button is the primary action primitive for forms, workflows, navigation actions, and destructive confirmations. It supports semantic variants, text and icon sizes, loading composition, link composition through `asChild`, and RTL-safe icon behavior.

## API

```tsx
<Button variant="default" size="default">
  Save changes
</Button>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `secondary`, `soft`, `outline`, `ghost`, `ghost-primary`, `danger`, `soft-danger`, `white` | `default` |
| `size` | `xs`, `sm`, `default`, `lg`, `xl`, `icon-xs`, `icon-sm`, `icon`, `icon-lg`, `icon-xl` | `default` |
| `asChild` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `aria-busy` | `boolean` | none |

## Examples

```tsx
<Button>
  <PlusIcon data-icon="inline-start" />
  New item
</Button>

<Button variant="outline">
  Continue
  <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
</Button>

<Button disabled aria-busy="true">
  <Spinner data-icon="inline-start" />
  Loading
</Button>
```

```tsx
<div dir="rtl">
  <Button>إرسال</Button>
  <Button variant="outline">
    متابعة
    <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
</div>
```

## Token Contract

Button consumes semantic interaction, content, border, radius, typography, spacing, opacity, and shadow tokens. Component source should not hard-code Figma color, spacing, radius, or shadow literals.

- Typography: `--bh-text-button-font-size`, `--bh-text-button-line-height`, `--bh-text-button-font-weight`, `--bh-text-button-letter-spacing`
- Shape: `--bh-control-default`
- Heights and padding: `--bh-button-*-height`, `--bh-button-*-padding-x`, `--bh-button-*-padding-y`
- Icon rhythm: `--bh-button-icon-size`, `--bh-button-icon-offset`, `--bh-button-label-padding-x`
- Effects: `--shadow-button-raised`, `--shadow-button-secondary`, `--shadow-button-soft`, `--shadow-button-focus`, `--shadow-button-danger-focus`

## RTL Rules

- Button inherits `dir` from the nearest parent.
- Text labels render with `dir="auto"` so Arabic and English labels resolve naturally.
- Use `data-icon="inline-start"` and `data-icon="inline-end"` for optical icon offsets.
- Use `data-rtl-flip="true"` only for directional icons that should mirror, such as arrows and chevrons.

## Accessibility

- Use native `type`, `disabled`, and `aria-busy` attributes for behavior.
- Icon-only buttons must have an accessible name through `aria-label`.
- Use `asChild` for anchors or router links instead of nesting interactive elements.

## Install

```bash
npx banhaten add button
```
