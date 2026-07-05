# Context Menu

Context Menu wraps Radix ContextMenu for right-click actions with labels, separators, submenus, checkboxes, radios, and shortcuts.

## API

```tsx
<ContextMenu>
  <ContextMenuTrigger>Right click</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Open</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

## Token Contract

Context Menu reuses Banhaten menu width, item height, raised surface, hover, shadow, spacing, and typography tokens.

## RTL

Items and shortcuts use logical spacing. Directional submenu icons flip in RTL.

## Accessibility

Radix manages keyboard navigation, focus movement, item state, and submenu behavior.

## Install

```bash
npx banhaten add context-menu
```

## Examples

Primary registry example: `examples/context-menu-demo.tsx`.

Open the live component page or run `npx banhaten docs context-menu` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `directionalIconFlip`: Submenu chevrons flip in RTL.
- `spacing`: Items and shortcuts use logical spacing.
