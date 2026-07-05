# Navigation Menu

Navigation Menu wraps Radix NavigationMenu for top navigation with trigger, content, link, viewport, and indicator parts.

## API

```tsx
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Product</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="#">Components</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>
```

## Token Contract

Navigation Menu uses Banhaten ghost hover, soft active state, raised content, popover shadow, radius, and body typography tokens.

## RTL

The list and content inherit direction. Links use logical text alignment.

## Accessibility

Radix handles trigger relationships, viewport sizing, keyboard navigation, and focus.

## Install

```bash
npx banhaten add navigation-menu
```

## Examples

Primary registry example: `examples/navigation-menu-demo.tsx`.

Open the live component page or run `npx banhaten docs navigation-menu` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Triggers, links, and content use logical layout and inherited direction.
