# Context Menu

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Context Menu wraps Radix ContextMenu for right-click actions with labels, separators, submenus, checkboxes, radios, and shortcuts.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Right-click or long-press actions on rows, files, canvas items, and editor content
- Power-user shortcuts that repeat actions already available elsewhere

### Avoid

- Actions that exist nowhere else; touch and keyboard users may never find them
- A visible more-actions button; use Menu
<!-- usage-guidance:end -->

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

It follows the Figma Menu spacing, the same as `Menu`: `6px` padding around the list (`--bh-menu-padding-y`, `--bh-menu-item-padding-x`), so the hover highlight is inset `6px`; items sit `4px` apart (`--bh-menu-gap`) and are `36px` tall with `6px` inner padding.

## RTL

Items and shortcuts use logical spacing. Directional submenu icons flip in RTL.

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Context Menu**: 6px padding, 36px items 4px apart, and 6px around separators.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/context-menu.tsx: ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger` |
| `parts` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent` |
| `registryDependencies` | `kbd` |
| `features` | `right click trigger`, `submenus`, `checkbox items`, `radio items`, `shortcuts` |
| `tokens` | `--bh-bg-raised`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-menu-divider-padding-y`, `--bh-menu-gap`, `--bh-menu-item-content-padding`, `--bh-menu-item-default-height`, `--bh-menu-item-hover-bg`, `--bh-menu-item-padding-x`, `--bh-menu-item-radius`, `--bh-menu-padding-y`, `--bh-menu-width`, `--bh-radius-xl-10`, `--bh-shadow-behind`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-8xl-48`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-surface-ring`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-z-overlay`, `--elevation-menu-ring`, `--elevation-menu-shadow` |
<!-- registry-contract:end -->
