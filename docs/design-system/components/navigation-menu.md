# Navigation Menu

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Navigation Menu wraps Radix NavigationMenu for top navigation with trigger, content, link, viewport, and indicator parts.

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
      <NavigationMenuTrigger>Places</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="#">Banha University</NavigationMenuLink>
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
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. No changelog entry is about this component yet; see the [changelog](../../../CHANGELOG.md) for changes across the system.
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
| `tokens` | `--bh-bg-raised`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-interactive-ghost-hover`, `--bh-interactive-soft-default`, `--bh-radius-2xl-12`, `--bh-radius-lg-8`, `--bh-radius-sm-4`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-7xl-40`, `--bh-space-lg-10`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-z-popover`, `--bh-z-raised`, `--elevation-popover` |
<!-- registry-contract:end -->
