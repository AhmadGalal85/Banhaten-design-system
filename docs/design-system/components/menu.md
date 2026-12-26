# Menu

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=172-7615), main components [Menu](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=393-90076), [Menu item](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=174-15047).
<!-- component-status:end -->

Menu is a Radix DropdownMenu-backed action surface for contextual commands, navigation, progress rows, labels, captions, call-to-action rows, submenus, and rich item media.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A list of actions behind a trigger, such as a row's more menu or a profile menu
- Grouped actions with labels, shortcuts, badges, switches, and submenus

### Avoid

- Choosing a form value; use Select or Autocomplete
- Site or app navigation; use Sidebar or Navigation Menu
- Right-click actions; use Context Menu
<!-- usage-guidance:end -->

## API

```tsx
<MenuRoot>
  <MenuTrigger>Open menu</MenuTrigger>
  <MenuContent width="menu">
    <MenuItem>Profile</MenuItem>
    <MenuSeparator />
    <MenuItem kind="button">Pay EGP 2,400</MenuItem>
  </MenuContent>
</MenuRoot>
```

| Part | Purpose |
| --- | --- |
| `MenuRoot`, `MenuTrigger`, `MenuContent`, `MenuPortal` | Radix-backed menu shell |
| `MenuItem`, `MenuItemContent`, media slots | interactive rows |
| `MenuRadioGroup`, `MenuRadioItem` | one choice among items, such as a display time zone |
| `MenuSub`, `MenuSubTrigger`, `MenuSubContent` | nested menus |
| `MenuLabel`, `MenuCaption`, `MenuSeparator` | non-interactive structure |

| Prop | Values |
| --- | --- |
| `width` | `menu`, `default`, `multiline`, `action`, `auto` |
| `kind` | `default`, `multiline`, `action`, `progress`, `button` |
| `MenuItemBadge.color` | `neutral` (default), `blue`, `green`, `amber`, `danger`, `purple`, `sky`, `golden` |
| `MenuItem.onSelect` | `(event: Event) => void` |
| `MenuRadioGroup.value`, `MenuRadioGroup.onValueChange` | the chosen value; `(value: string) => void` |
| `MenuRadioItem.value` | the value the item stands for |

`MenuItem.onSelect` uses Radix's native selection `Event`, not React's DOM text-selection event. Selection closes the menu by default; prevent it when a toggle or multi-select flow should remain open:

```tsx
<MenuItem onSelect={(event: Event) => event.preventDefault()}>
  Train alerts
</MenuItem>
```

Use `MenuRadioGroup` and `MenuRadioItem` when the menu sets one value. Items are `menuitemradio` with `aria-checked`, and the chosen one shows a trailing check. Choosing an item closes the menu and calls `onValueChange`. They also render in `MenuPreview`, where the group's `value` marks the chosen item.

```tsx
<MenuRoot>
  <MenuTrigger asChild>
    <Button variant="outline">Cairo · UTC+2</Button>
  </MenuTrigger>
  <MenuContent align="end">
    <MenuRadioGroup value={zone} onValueChange={setZone}>
      <MenuRadioItem value="Africa/Cairo">Cairo · UTC+2</MenuRadioItem>
      <MenuRadioItem value="Asia/Dubai">Dubai · UTC+4</MenuRadioItem>
    </MenuRadioGroup>
  </MenuContent>
</MenuRoot>
```

## Token Contract

Menu uses Banhaten raised surface, menu shadow, item typography, border, radius, spacing, progress, badge, switch, and focus tokens. Leading glyphs are 20px, filling their 20px slots; trailing 16px affordances remain unchanged.

## RTL

Menu uses logical padding and flex direction so leading icons, trailing actions, badges, switches, meta text, and submenus mirror naturally. Directional icons should use `data-rtl-flip="true"`.

<!-- keyboard:start -->
## Keyboard

Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.

| Where | Keys | Action |
| --- | --- | --- |
| Trigger | `Enter` or `Space` or `ArrowDown` | Opens the menu and focuses the first item. |
| Open menu | `ArrowDown` or `ArrowUp` | Moves focus to the next or previous item. |
| Open menu | `Home` or `End` | Moves focus to the first or last available item. |
| Open menu | `Enter` or `Space` | Activates the focused item. |
| Open menu | `ArrowRight` | On a submenu trigger, opens the submenu and focuses its first item. In RTL, use ArrowLeft. |
| Open menu | `ArrowLeft` | Closes the submenu and returns focus to its trigger. In RTL, use ArrowRight. |
| Open menu | `A-Z` | Moves focus to the next item whose label starts with the typed letter. |
| Open menu | `Escape` | Closes the menu and returns focus to the trigger. |
<!-- keyboard:end -->

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 3 tests | `playground/src/test/overlay-behavior.test.tsx` (2), `playground/src/test/overlay-layers.test.tsx` (1) |
| Roles, names and states | Tested, 7 tests | `playground/src/test/component-smoke.test.tsx` (2), `playground/src/test/overlay-behavior.test.tsx` (4), `playground/src/test/overlay-layers.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 7; the [changelog](../../../CHANGELOG.md) has the rest.

### Next release

- **Changed:** **Menu**: rows highlight without a fade, so nothing trails behind the pointer.
- **Fixed:** **Menu**, **Context Menu** and **Menubar** dividers have 6px above and below instead of 2px, so a highlighted row keeps the same space on every side.

### 0.14.0 (2026-11-30)

- **Added:** `MenuItemBadge` takes a `color`: `neutral` (the default, as before), `blue`, `green`, `amber`, `danger`, `purple`, `sky` or `golden`, the light Badge colours, matching the Badge colour property on the Figma Menu item. The Menu docs page has new examples to match the Figma Menu examples: Account, Switch account, Assign to, With shortcuts, Submenu, With switches, Usage and plan, With actions and Right to left, with people's portraits where a person appears. Dropdown, Radio items and Widths stay; the single-part examples they replace (Groups, Caption, With avatar, With badge, Multiline, Call to action, Progress, Button, Disabled) are all covered inside the new ones.
- **Changed:** `MenuCaption` text starts at the menu's leading edge (left in left to right, right in right to left), 12px in, where a row without an icon starts its text, as in the Figma Menu item's Caption; it was centred.
- **Changed:** Menu rows touch: `--bh-menu-gap` is 0 (was 4px), like most other systems' menus. This removes the space between rows and between groups in `Menu`, `Menubar` menus, `ContextMenu` and the `NavigationMenu` dropdown; the menu's 6px padding and 36px rows are unchanged, and a five-row menu is 16px shorter.

### 0.13.0 (2026-11-19)

- **Fixed:** `Menu` no longer declares an unused `MenuCollisionPadding` type. Projects that build with `noUnusedLocals`, the create-vite default, failed to compile as soon as Menu or anything that uses it was installed.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/menu.tsx: Menu, MenuCaption, MenuContent, MenuItem, MenuItemAction, MenuItemAvatar, MenuItemBadge, MenuItemContent, MenuItemDescription, MenuItemIcon, MenuItemMeta, MenuItemSwitch, MenuItemText, MenuItemTitle, MenuLabel, MenuPortal, MenuPreview, MenuProgress, MenuRadioGroup, MenuRadioItem, MenuRoot, MenuSeparator, MenuSub, MenuSubContent, MenuSubTrigger, MenuSurface, MenuTrigger, menuItemContentVariants, menuItemIconVariants, menuItemVariants, menuVariants` |
| `parts` | `Menu`, `MenuPreview`, `MenuSurface`, `MenuRoot`, `MenuTrigger`, `MenuContent`, `MenuPortal`, `MenuSub`, `MenuSubTrigger`, `MenuSubContent`, `MenuItem`, `MenuItemContent`, `MenuItemIcon`, `MenuItemAvatar`, `MenuItemText`, `MenuItemTitle`, `MenuItemDescription`, `MenuItemMeta`, `MenuItemBadge`, `MenuItemSwitch`, `MenuItemAction`, `MenuRadioGroup`, `MenuRadioItem`, `MenuProgress`, `MenuSeparator`, `MenuLabel`, `MenuCaption` |
| `registryDependencies` | `kbd` |
| `props.onSelect` | `(event: Event) => void; default null; MenuItem selection handler. Uses Radix's native selection Event, not React's DOM text-selection event; call event.preventDefault() to keep toggle or multi-select menus open.` |
| `props.onValueChange` | `(value: string) => void; default null; MenuRadioGroup only. Receives the value of the MenuRadioItem that was chosen.; since 0.6.0` |
| `props.value` | `string; default null; MenuRadioGroup: the chosen value. MenuRadioItem: the value the item stands for; the item matching its group's value is checked, with role menuitemradio, aria-checked and a trailing check.; since 0.6.0` |
| `itemKinds` | `default`, `multiline`, `action`, `progress`, `button` |
| `states` | `default`, `disabled`, `checked` |
| `tokens` | `--bh-bg-accent-amber-subtle`, `--bh-bg-accent-blue-subtle`, `--bh-bg-accent-golden-subtle`, `--bh-bg-accent-green-subtle`, `--bh-bg-accent-purple-subtle`, `--bh-bg-accent-red-subtle`, `--bh-bg-accent-sky-subtle`, `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`, `--bh-border-brand-strong`, `--bh-border-default`, `--bh-border-subtle`, `--bh-content-accent-amber-strong`, `--bh-content-accent-blue-strong`, `--bh-content-accent-golden-strong`, `--bh-content-accent-green-strong`, `--bh-content-accent-purple-strong`, `--bh-content-accent-red-strong`, `--bh-content-accent-sky-strong`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-control-default`, `--bh-duration-moderate`, `--bh-duration-slow`, `--bh-easing-emphasized`, `--bh-easing-pop`, `--bh-icon-stroke-300`, `--bh-interactive-indicator-default`, `--bh-interactive-outlined-default`, `--bh-interactive-outlined-hover`, `--bh-interactive-switch-active`, `--bh-interactive-switch-default`, `--bh-interactive-switch-disabled`, `--bh-interactive-switch-handle`, `--bh-interactive-switch-handle-disabled`, `--bh-menu-action-gap`, `--bh-menu-action-height`, `--bh-menu-action-padding-x`, `--bh-menu-badge-height`, `--bh-menu-badge-padding-x`, `--bh-menu-bg`, `--bh-menu-divider-padding-y`, `--bh-menu-gap`, `--bh-menu-icon-padding`, `--bh-menu-item-action-height`, `--bh-menu-item-action-width`, `--bh-menu-item-bg`, `--bh-menu-item-button-height`, `--bh-menu-item-caption-height`, `--bh-menu-item-content-compact-padding-y`, `--bh-menu-item-content-padding`, `--bh-menu-item-default-height`, `--bh-menu-item-default-width`, `--bh-menu-item-divider-height`, `--bh-menu-item-gap`, `--bh-menu-item-hover-bg`, `--bh-menu-item-label-height`, `--bh-menu-item-multiline-height`, `--bh-menu-item-multiline-width`, `--bh-menu-item-padding-x`, `--bh-menu-item-progress-height`, `--bh-menu-item-radius`, `--bh-menu-item-slot-gap`, `--bh-menu-label-padding-x`, `--bh-menu-leading-icon-size`, `--bh-menu-leading-icon-slot-size`, `--bh-menu-padding-y`, `--bh-menu-progress-gap`, `--bh-menu-progress-height`, `--bh-menu-radius`, `--bh-menu-switch-handle-size`, `--bh-menu-switch-height`, `--bh-menu-switch-padding`, `--bh-menu-switch-width`, `--bh-menu-trailing-icon-size`, `--bh-menu-width`, `--bh-opacity-60`, `--bh-radius-full`, `--bh-shadow-behind`, `--bh-space-5xl-24`, `--bh-space-7xl-40`, `--bh-space-md-8`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-surface-ring`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-3xs-medium-font-size`, `--bh-text-body-3xs-medium-font-weight`, `--bh-text-body-3xs-medium-letter-spacing`, `--bh-text-body-3xs-medium-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-z-overlay`, `--elevation-menu-ring`, `--elevation-menu-shadow` |
| `widths` | `menu`, `default`, `multiline`, `action`, `auto` |
<!-- registry-contract:end -->
