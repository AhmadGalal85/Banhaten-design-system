# Appearance Presets

Appearance presets change the feel of the design system without changing component APIs.

Components keep semantic variants such as `primary`, `secondary`, `subtle`, `danger`, and `ghost`. Presets decide how those meanings look through design tokens: color, radius, density, border, and elevation.

## Presets

- `default`: The baseline product UI. Gray application background, white cards, modest radius, conservative spacing.
- `rounded`: A softer UI. White application background, stronger radius, relaxed spacing, gentler separation.
- `sharp`: A precise UI. Square edges, tighter spacing, clearer borders, minimal elevation.

Each preset has its own markdown file:

- [Default](./appearances/default.md)
- [Rounded](./appearances/rounded.md)
- [Sharp](./appearances/sharp.md)

Component specs:

- [Icons](./icons.md)
- [Tabs](./tabs.md)
- [Tag](./components/tag.md)
- [Timeline](./components/timeline.md)

Component guidance lives in:

- [Components](./components/README.md)
- [Banner](./components/banner.md)
- [Breadcrumbs](./components/breadcrumbs.md)
- [Divider](./components/divider.md)
- [File Upload](./components/file-upload.md)
- [Tag](./components/tag.md)
- [Timeline](./components/timeline.md)

## Token Contract

The design system should use semantic tokens instead of importing naming patterns from a framework. Tokens describe where they are used, not how they happen to look in one theme.

### Content

`content` tokens apply to text and icons.

- `content.default`
- `content.primary`
- `content.subtle`
- `content.muted`
- `content.disabled`
- `content.inverse`
- `content.link`
- `content.linkHover`
- `content.onColor`
- `content.onLight`
- `content.onBrand`
- `content.success`
- `content.warning`
- `content.danger`

### Background

`background` tokens apply to page, layout, component, and interactive fills.

- `background.app`
- `background.default`
- `background.card`
- `background.subtle`
- `background.muted`
- `background.disabled`
- `background.inverse`
- `background.overlay`
- `background.brand`
- `background.brandHover`
- `background.brandPressed`
- `background.selected`
- `background.hover`
- `background.pressed`
- `background.success`
- `background.warning`
- `background.danger`

### Border

`border` tokens apply to component outlines, dividers, focus states, and validation states.

- `border.default`
- `border.subtle`
- `border.strong`
- `border.disabled`
- `border.focus`
- `border.brand`
- `border.success`
- `border.warning`
- `border.danger`

### Shape

`shape` tokens control radius by usage, not component name.

- `shape.action`
- `shape.control`
- `shape.card`
- `shape.panel`
- `shape.modal`
- `shape.popover`
- `shape.badge`
- `shape.avatar`

### Density

`density` tokens control repeated spacing and sizing decisions.

- `density.controlHeight`
- `density.controlPaddingX`
- `density.cardPadding`
- `density.panelPadding`
- `density.sectionGap`
- `density.listRowHeight`
- `density.tableRowHeight`

### Elevation

`elevation` tokens control shadows and stacking treatment.

- `elevation.card`
- `elevation.panel`
- `elevation.popover`
- `elevation.modal`
- `elevation.none`

## Component Rule

Components consume semantic tokens and component-scoped aliases. They must not hard-code preset-specific values or Figma fallback literals in component source.

If a Figma reference exposes a literal color, size, radius, shadow, or opacity, promote it into the structured token contract or a component-level `--bh-*` alias in `tokens/banhaten.tokens.json`, then consume that token from the component. Reserve `tokens/banhaten.utilities.css` for authored global CSS that cannot be represented as token data. Component docs may record Figma references for audit and QA, but those literals are not implementation fallbacks.

Good:

```tsx
<Button variant="primary" />
<Card />
```

Avoid:

```tsx
<Button rounded />
<Card sharp />
<Card className="rounded-[16px]" />
```

The preset is selected at the design-system root:

```tsx
<DesignSystemProvider appearance="default">
  <App />
</DesignSystemProvider>
```

or through a root attribute:

```html
<body data-appearance="default">
```

## Preset Responsibilities

An appearance preset may change:

- Page and layout background treatment
- Card and panel background treatment
- Radius for actions, controls, cards, modals, popovers, badges, and tabs
- Component density and padding
- Border prominence
- Elevation and shadow strength
- Hover, pressed, selected, and disabled treatment

An appearance preset should not change:

- Component behavior
- Component variant names
- Accessibility requirements
- Interaction contracts
- Information hierarchy
- Meaning of semantic color roles
