# Tag

Tags identify compact metadata, filters, or removable selections.

The implementation follows the Figma component at `Design system 3.0 Copy / Tag` (`188:64712`). It supports every variant in the matrix: `simple`, `dot`, `flag`, `avatar`, and `icon`; `default`, `active`, and `disabled` states with native hover and focus-visible styling; `xs`, `md`, and `lg` sizes; optional close button; LTR and RTL.

## API

```tsx
<Tag
  type="simple"
  size="md"
  state="default"
  showCloseButton={false}
  dir="ltr"
>
  Label
</Tag>
```

| Prop | Values | Default |
| --- | --- | --- |
| `type` | `simple`, `dot`, `flag`, `avatar`, `icon` | `simple` |
| `size` | `xs`, `md`, `lg` | `md` |
| `state` | `default`, `active`, `disabled` | `default` |
| `showCloseButton` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `dir` | `ltr`, `rtl`, `auto` | `auto` |
| `avatar` | `ReactNode` | initials placeholder |
| `flag` | `ReactNode` | token-colored placeholder |
| `icon` | `ReactNode` | plus icon |
| `onClose` | close-button click handler | none |

## Token Contract

The component consumes semantic design-system tokens only:

- Text and icons: `content.default`, `content.disabled`, `content.primary`, `content.onColor`, `content.muted`
- Backgrounds: `background.default`, `background.hover`, `background.pressed`, `background.disabled`, `background.selected`, `background.danger`
- Borders: `border.default`, `border.disabled`, `border.brand`, `border.focus`, `border.subtle`
- Shape: `shape.control`, `shape.badge`, `shape.avatar`
- Density: `density.controlHeight`, `density.controlPaddingX`

## Pixel Rules

- `xs` tags are `24px` tall and use body-xs medium text.
- `md` tags are `28px` tall and use body-sm medium text.
- `lg` tags are `36px` tall and use body-md medium text.
- Simple tags use centered text and no leading slot.
- Dot, flag, avatar, and icon tags use a `20px` leading slot.
- Close buttons are `16px` with a `12px` icon.
- Focused tags use a brand border plus an outside focus ring at reduced opacity.
- Active tags use selected/brand treatment and a stronger brand border.
- Disabled tags use disabled background, border, and content tokens.
- RTL uses logical inline padding and inherited direction so leading media, label, and close button mirror naturally.

## Install

```bash
npx banhaten add tag
```

## Examples

Primary registry example: `examples/tag-demo.tsx`.

Open the live component page or run `npx banhaten docs tag` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses logical inline padding and inherited flex direction so the leading media, label, and close button mirror naturally.
- `textDirection`: Text labels use dir="auto" for short Arabic and English tag labels.
- `closeButton`: The close affordance is a 16px token-sized icon button using currentColor and the tag disabled state.

## Accessibility

This component relies on `@radix-ui/react-slot` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.
