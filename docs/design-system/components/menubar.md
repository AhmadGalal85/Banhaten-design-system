# Menubar

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Menubar wraps Radix Menubar for application-style top menus, with labels, separators, submenus, checkboxes, radios, and shortcuts.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Desktop-style application menus such as File, Edit, and View in editors and tools
- Many commands grouped under a persistent row of top-level menus

### Avoid

- Website or workspace navigation; use Navigation Menu or Sidebar
- A single overflow of actions; use Menu
- Mobile layouts where a horizontal menu row does not fit
<!-- usage-guidance:end -->

## API

```tsx
<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New</MenubarItem>
      <MenubarSub>
        <MenubarSubTrigger>Open recent</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem>Launch plan</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

A submenu is a `MenubarSub` holding a `MenubarSubTrigger` row and a `MenubarSubContent` menu. The trigger draws its own chevron and takes `inset` like `MenubarItem`.

## Token Contract

Menubar uses Banhaten menu, surface, border, shadow, hover, spacing, and body typography tokens.

- Bar: 40px tall on `--bh-bg-raised` with an 8px radius, a 1px `--bh-border-subtle` inset ring and the control shadow, `--elevation-component-default`. Triggers are 32px tall and sit 4px inside it.
- Menu: the Menu surface. `--bh-menu-bg`, `--bh-menu-radius` (10px) and `--elevation-menu` (`--elevation-04`), with no border, because the elevation draws the edge. It has a 6px inset, rows 36px tall and 4px apart, and text 12px from the edge.
- Placement: a menu opens 4px under the bar and lines up with the bar's edge. `MenubarContent` defaults to `sideOffset={8}`, `alignOffset={-4}` and `collisionPadding={8}`; pass your own to change them.
- Submenus: `MenubarSubContent` is the same surface. It opens 4px beside its menu, with its first row level with the row that opened it (`sideOffset={10}`, `alignOffset={-6}`). The `MenubarSubTrigger` row keeps the hover fill while its submenu is open.
- Focus: a trigger with keyboard focus shows a 1px `--bh-border-brand-strong` line and the button halo, `--elevation-button-focus`.
- Shortcuts use body-2xs regular in `--bh-content-subtle`, like Menu's trailing text.

## RTL

Triggers, menu items, and shortcuts use logical spacing and inherited direction. Submenus open toward the inline end, and their chevrons flip in RTL.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Radix provides menubar roles, keyboard navigation, open state, and submenu behavior.

## Install

```bash
npx banhaten add menubar
```

## Examples

Primary registry example: `examples/menubar-demo.tsx`.

Open the live component page or run `npx banhaten docs menubar` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Triggers, items, and shortcuts use logical spacing.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `Menubar` has submenus: `MenubarSubTrigger` and `MenubarSubContent`. `MenubarSub` was already exported, but without these two parts a submenu could not be built. `MenubarSubTrigger` is a menu row with a 16px chevron at its end that flips in right to left; it keeps the hover fill while its submenu is open and takes `inset` like `MenubarItem`. `MenubarSubContent` is the same surface as the menu, portalled to `document.body`. It opens 4px beside its menu with its first row level with the row that opened it (`sideOffset` 10, `alignOffset` -6, both overridable). The Menubar docs page has a "Submenus" example.
- **Fixed:** `Menubar` menus open below the bar. `MenubarContent` had no offset, so a menu started at its trigger's bottom edge and covered the bar's bottom 4px, border included. It now opens 4px under the bar (`sideOffset` 8) and 4px back from its trigger (`alignOffset` -4), so the first menu lines up with the bar's edge and item text starts where the trigger label starts, in both directions. It also keeps 8px from the screen edge. All three are props you can override. Triggers show the focus ring on keyboard focus, a 1px brand line and the 3px button halo; they only had the hover fill, so focus and hover looked the same. A disabled trigger now reads as disabled. The menu is spaced like Menu and Context Menu, where it had 4px padding and no gap between rows: a 6px inset, rows 4px apart (also inside `MenubarGroup` and `MenubarRadioGroup`), text 12px from the edge, and 2px above and below a separator. `MenubarShortcut` uses Menu's trailing text style, body-2xs regular in `--bh-content-subtle` (was 13px medium in `--bh-content-muted`). The bar draws its edge as an inset ring, like Input, instead of a CSS border, so the edge and the control shadow's bottom line no longer stack into two lines.

### 0.13.0 (2026-11-19)

- **Fixed:** `Menubar` no longer imports the unused `ChevronRightIcon`, which failed the same builds. The playground build now type-checks every registry file with `noUnusedLocals` and `noUnusedParameters` (`npm --prefix playground run typecheck:registry`), so this can't ship again.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/menubar.tsx: Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarPortal, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger` |
| `parts` | `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarCheckboxItem`, `MenubarRadioItem`, `MenubarLabel`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent` |
| `registryDependencies` | `kbd` |
| `features` | `top menu`, `keyboard navigation`, `submenus`, `checkbox items`, `radio items`, `shortcuts` |
| `tokens` | `--bh-bg-raised`, `--bh-border-brand-strong`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-interactive-ghost-hover`, `--bh-interactive-soft-default`, `--bh-menu-bg`, `--bh-menu-divider-padding-y`, `--bh-menu-gap`, `--bh-menu-item-content-padding`, `--bh-menu-item-default-height`, `--bh-menu-item-hover-bg`, `--bh-menu-item-padding-x`, `--bh-menu-item-radius`, `--bh-menu-padding-y`, `--bh-menu-radius`, `--bh-menu-width`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-shadow-behind`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-surface-ring`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-z-overlay`, `--elevation-button-focus`, `--elevation-component-default`, `--elevation-menu-ring`, `--elevation-menu-shadow` |
<!-- registry-contract:end -->
