# Menu

Menu is a Radix DropdownMenu-backed action surface for contextual commands, navigation, progress rows, labels, captions, call-to-action rows, submenus, and rich item media.

## API

```tsx
<MenuRoot>
  <MenuTrigger>Open menu</MenuTrigger>
  <MenuContent width="menu">
    <MenuItem>Profile</MenuItem>
    <MenuSeparator />
    <MenuItem kind="button">Upgrade plan</MenuItem>
  </MenuContent>
</MenuRoot>
```

| Part | Purpose |
| --- | --- |
| `MenuRoot`, `MenuTrigger`, `MenuContent`, `MenuPortal` | Radix-backed menu shell |
| `MenuItem`, `MenuItemContent`, media slots | interactive rows |
| `MenuSub`, `MenuSubTrigger`, `MenuSubContent` | nested menus |
| `MenuLabel`, `MenuCaption`, `MenuSeparator` | non-interactive structure |

| Prop | Values |
| --- | --- |
| `width` | `menu`, `default`, `multiline`, `action`, `auto` |
| `kind` | `default`, `multiline`, `action`, `progress`, `button` |

## Token Contract

Menu uses Banhaten raised surface, menu shadow, item typography, border, radius, spacing, progress, badge, switch, and focus tokens.

## RTL

Menu uses logical padding and flex direction so leading icons, trailing actions, badges, switches, meta text, and submenus mirror naturally. Directional icons should use `data-rtl-flip="true"`.

## Accessibility

Radix provides menu roles, focus management, typeahead, keyboard navigation, Escape handling, and outside dismissal. Keep non-command copy in labels or captions, not disabled menu items.

## Install

```bash
npx banhaten add menu
```

## Examples

Primary registry example: `examples/menu-demo.tsx`.

Open the live component page or run `npx banhaten docs menu` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses logical padding and flex direction so leading, trailing, badge, switch, right text, and action slots mirror naturally.
- `directionalIconFlip`: Use data-rtl-flip="true" on chevrons and arrows that should mirror.
- `textDirection`: Text slots use dir="auto" by default for Arabic and English labels.
