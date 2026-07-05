# Hover Card

Hover Card wraps Radix HoverCard for rich preview content on hover and focus.

## API

```tsx
<HoverCard>
  <HoverCardTrigger>Workspace profile</HoverCardTrigger>
  <HoverCardContent>Preview content</HoverCardContent>
</HoverCard>
```

| Part | Purpose |
| --- | --- |
| `HoverCard`, `HoverCardTrigger`, `HoverCardPortal` | Radix shell |
| `HoverCardContent` | tokenized preview surface |

## Token Contract

Hover Card uses Banhaten raised background, popover shadow, radius, spacing, and content tokens.

## RTL

Content inherits direction and uses logical text alignment.

## Accessibility

Radix manages hover/focus timing and content relationships.

## Install

```bash
npx banhaten add hover-card
```

## Examples

Primary registry example: `examples/hover-card-demo.tsx`.

Open the live component page or run `npx banhaten docs hover-card` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textDirection`: Content inherits direction and uses logical text alignment.
