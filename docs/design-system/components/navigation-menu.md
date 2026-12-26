# Navigation Menu

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Navigation Menu wraps Radix NavigationMenu for top navigation with trigger, content, link, viewport, and indicator parts.

A trigger opens its dropdown on hover or click. Clicking a menu that hover already opened keeps it open; the next click closes it. `NavigationMenuViewport` is portalled to `document.body` and placed under the menu's start edge (its end edge in right to left), so a header, card or scroll area that clips its overflow cannot hide the dropdown. It follows the menu when the page scrolls or resizes, and below 768px it spans the screen with an 8px gutter. A `NavigationMenuLink` placed straight in the list takes the trigger's shape, and `active` marks the current page with the soft fill.

The dropdown uses Menu's spacing and surface tokens, so it reads as the same family: a 6px inset, 36px rows with a 6px radius 4px apart, and text 12px from the edge. A link with a title and a description is at least 48px. Put `NavigationMenuLink`s straight inside `NavigationMenuContent`; it lays them out and sizes to them, from 224px up to 384px.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Top navigation of marketing, docs, and public sites with dropdown link panels
- A small set of top-level destinations with rich submenus

### Avoid

- Workspace app navigation; use Sidebar
- Action menus; use Menu
- Desktop-style application commands; use Menubar
<!-- usage-guidance:end -->

## API

```tsx
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="#">Invoices</NavigationMenuLink>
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

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/navigation-menu.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Radix handles trigger relationships, viewport sizing, keyboard navigation, and focus. Although the viewport lives at the end of the page, Tab still moves from a trigger into its open dropdown and from the last link to whatever follows the menu, which closes it. Triggers and links show the Banhaten focus ring.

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** **Navigation Menu**: moving between menus slides the panel content toward the menu you moved to.

### 0.14.0 (2026-11-30)

- **Fixed:** Navigation Menu dropdowns show and stay open. The viewport rendered inside the menu, so any parent that clipped its overflow (a header, a card, the docs preview) cut the dropdown off or hid it. It is now portalled to `document.body`, like Popover and Menu, and placed under the menu: at its start edge, at its end edge in right to left, and across the screen with 8px gutters below 768px. It follows the menu when the page scrolls or resizes. Clicking a trigger that hover had just opened used to close it again, so a click often showed nothing; that click now keeps the menu open and the next click closes it. Keyboard use is unchanged: Tab moves from a trigger into its dropdown and on past the last link. Links placed straight in the list now look like triggers (40px tall, medium weight) instead of dropdown rows, `active` links get the soft fill and brand text, triggers and links show the focus ring, and the viewport draws its shadow on a separate layer so the clip does not soften the text. The dropdown is now spaced like Menu, where it had 16px padding, 12px link padding and 8px gaps: the panel has Menu's 10px radius, background and shadow and a 6px inset, rows are 36px tall with a 6px radius and sit 4px apart, text starts 12px from the edge, and a row with a title and a description is at least 48px with 4px top and bottom. `NavigationMenuContent` lays its links out itself and sizes to them, from Menu's 224px up to 384px, so the examples no longer wrap the links in a `grid gap-2` div.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/navigation-menu.tsx: NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport` |
| `parts` | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`, `NavigationMenuViewport`, `NavigationMenuIndicator` |
| `registryDependencies` | None |
| `features` | `top navigation`, `viewport`, `indicator`, `dropdown content` |
| `tokens` | `--bh-bg-raised`, `--bh-border-brand-strong`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-duration-moderate`, `--bh-easing-emphasized`, `--bh-interactive-ghost-hover`, `--bh-interactive-soft-default`, `--bh-menu-bg`, `--bh-menu-gap`, `--bh-menu-item-content-compact-padding-y`, `--bh-menu-item-content-padding`, `--bh-menu-item-default-height`, `--bh-menu-item-hover-bg`, `--bh-menu-item-multiline-height`, `--bh-menu-item-multiline-width`, `--bh-menu-item-radius`, `--bh-menu-padding-y`, `--bh-menu-radius`, `--bh-menu-width`, `--bh-radius-lg-8`, `--bh-radius-sm-4`, `--bh-space-3xl-16`, `--bh-space-7xl-40`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-surface-ring`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-z-popover`, `--elevation-button-focus`, `--elevation-menu-ring`, `--elevation-menu-shadow` |
<!-- registry-contract:end -->
