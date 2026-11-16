# App Header

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-3755).
<!-- component-status:end -->

App Header is the workspace bar above page content in a sidebar shell. It holds the reader's location at the start and workspace tools such as search, notifications, help, or language at the end.

Use Page Header inside the page for the page title, description, and page actions. Use Toolbar for controls that act on a selection or a document.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- The bar above page content in a sidebar workspace, holding the location trail, workspace search, notifications, help, or language
- Product shells that need workspace tools aligned to the page content edge

### Avoid

- Page titles, descriptions, and page actions; use Page Header inside the page
- Marketing or public site navigation with menus; use Navigation Menu
- Toolbars that act on a selection or a document; use Toolbar
<!-- usage-guidance:end -->

## API

Put Breadcrumbs or a short location label in `AppHeaderStart`, and search and actions in `AppHeaderEnd`. Give the nested Input and every icon-only action an accessible name.

```tsx
<AppHeader>
  <AppHeaderStart>
    <Breadcrumbs
      aria-label="Breadcrumb"
      items={[{ label: "Payroll", href: "#overview" }, { label: "Overview" }]}
      size="sm"
    />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderSearch onSubmit={search}>
      <Input
        aria-label="Search Atrib Labs"
        hasHelperText={false}
        hasLabel={false}
        placeholder="Search Atrib Labs"
        type="search"
      />
    </AppHeaderSearch>
    <AppHeaderAction aria-label="Notifications" icon={<BellIcon />} />
    <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
      EN
    </AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>
```

The bar is 72px tall with 24px inline padding, a 24px gap between items, and a subtle bottom border inside that height. `AppHeaderStart` fills the free space, so the end group stays on the content edge. When space runs short, the start keeps at least 160px and the search narrows first. The bar does not wrap, so on phone widths hide the search or render a compact mobile bar.

`AppHeaderAction` is flush: at rest it takes only the space of its icon or label, so it lines up with the design. Padding and a matching negative margin give it a 40px pointer target and hover surface without moving it.

- Icon-only: pass `icon` and `aria-label`. The icon is 24px.
- `size="md"`, the default: a text action in body-sm medium.
- `size="sm"`: a quieter text action in body-sm medium subtle content. It reserves 32px and aligns its label to the end edge, so a language code can change without moving the controls before it.
- `asChild`: renders the action styles on a link.

`AppHeaderSearch` is a form with the search landmark role. It sets the nested Input to the 320px search width.

Breadcrumbs inside App Header show their current item in the same subtle color as the rest of the trail. Use `size="sm"` so the trail matches the 14/20 location text.

## Install

```bash
npx banhaten add app-header
```

Add Breadcrumbs and Input separately when the header uses them.

## Examples

Primary registry example: `examples/app-header-demo.tsx`.

## Token Contract

App Header owns `--bh-app-header-*` tokens for its height, inline padding, gaps, start minimum width, background, border, location color, search width, icon size, and action content, hover, radius, and pointer-target inset. It sets `--bh-breadcrumbs-current-content` to the location color and `--bh-input-width` to fill the search landmark. Do not replace these values with local literals.

Covered source file: `components/app-header.tsx`.

## RTL Rules

- The header inherits document direction.
- Start and End regions, inline padding, and the reserved end-aligned width of small text actions use logical layout and mirror without alternate markup.
- Breadcrumb separators and labels follow the Breadcrumbs RTL contract.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 2 tests | `playground/src/test/app-header.test.tsx` (2) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The root is a `header` element. `AppHeaderSearch` is a search landmark and needs a labeled Input. Icon-only actions require `aria-label`. When a text action has an `aria-label`, start it with the visible label, such as “EN, switch language to Arabic”. Actions keep a 40px pointer target and a visible focus ring.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.6.0 (2026-10-28)

- **Added:** `AppHeader`, the workspace bar above page content in a sidebar shell, with `AppHeaderStart`, `AppHeaderEnd`, `AppHeaderSearch`, and `AppHeaderAction`. The bar is 72px with 24px padding and gaps. Actions are flush with their 24px icon or label at rest and keep a 40px pointer target; `size="sm"` text actions reserve 32px for a language code.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.5.0` |
| `supportedExports` | `components/app-header.tsx: AppHeader, AppHeaderAction, AppHeaderEnd, AppHeaderSearch, AppHeaderStart` |
| `parts` | `AppHeader`, `AppHeaderStart`, `AppHeaderEnd`, `AppHeaderSearch`, `AppHeaderAction` |
| `registryDependencies` | None |
| `props.AppHeaderAction.icon` | `ReactNode; default null; Icon content. Without children the action is icon-only and needs aria-label; the icon occupies 24px and the pointer target is 40px.` |
| `props.AppHeaderAction.size` | `"sm" \| "md"; default "md"; md uses body-sm medium default content. sm uses body-sm medium subtle content and reserves 32px at the end edge, so a short label such as a language code can change without moving earlier controls.` |
| `props.AppHeaderAction.asChild` | `boolean; default false; Renders the action styles on the child element, such as a link.` |
| `props.AppHeaderSearch.role` | `string; default "search"; Search landmark role on the wrapping form. Nest an Input with an accessible name; the header sets its width to the 320px search token.` |
| `features` | `72px bar with 24px inline padding, a 24px item gap, and a subtle bottom border`, `flexible start region for Breadcrumbs or a location label in body-sm medium subtle content`, `Breadcrumbs inside the header render their current item in the location color`, `search landmark that sizes a nested Input to 320px`, `flush icon actions with a 24px footprint and a 40px target`, `flush text actions in md and sm sizes`, `logical layout that mirrors in RTL` |
| `sizes` | `md`, `sm` |
| `tokens` | `--bh-app-header-action-bg-hover`, `--bh-app-header-action-content`, `--bh-app-header-action-hit-inset`, `--bh-app-header-action-radius`, `--bh-app-header-action-sm-content`, `--bh-app-header-action-sm-min-width`, `--bh-app-header-bg`, `--bh-app-header-border`, `--bh-app-header-gap`, `--bh-app-header-height`, `--bh-app-header-icon-size`, `--bh-app-header-location-content`, `--bh-app-header-padding-x`, `--bh-app-header-search-width`, `--bh-app-header-start-gap`, `--bh-app-header-start-min-width`, `--bh-border-width-default`, `--bh-breadcrumbs-current-content`, `--bh-content-default`, `--bh-content-disabled`, `--bh-input-width`, `--bh-space-xs-4`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--elevation-component-focus-stroke` |
<!-- registry-contract:end -->
