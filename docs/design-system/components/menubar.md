# Menubar

Menubar wraps Radix Menubar for application-style top menus.

## API

```tsx
<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

## Token Contract

Menubar uses Banhaten menu, surface, border, shadow, hover, spacing, and body typography tokens.

## RTL

Triggers, menu items, and shortcuts use logical spacing and inherited direction.

## Accessibility

Radix provides menubar roles, keyboard navigation, open state, and submenu behavior.
