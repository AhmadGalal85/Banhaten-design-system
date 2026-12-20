# App Header

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-3755), main components [App Header](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7697-2852).
<!-- component-status:end -->

App Header is the bar across the top of an app. It holds the logo and the main sections at the start, and search, notifications and the account at the end. In a sidebar workspace, where the sidebar already holds the brand and the sections, it can hold Breadcrumbs instead.

Use Page Header inside the page for the page title, description, and page actions. Use Toolbar for controls that act on a selection or a document.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- The bar across the top of a product, holding the logo, the main sections, search, notifications and the account
- The bar above page content in a sidebar workspace, holding the location trail and workspace tools

### Avoid

- Page titles, descriptions, and page actions; use Page Header inside the page
- Marketing or public site navigation with menus; use Navigation Menu
- Toolbars that act on a selection or a document; use Toolbar
- More than about six sections; use Sidebar
<!-- usage-guidance:end -->

## API

Put the brand and the sections in `AppHeaderStart`, and search, actions and the account in `AppHeaderEnd`. Name the navigation, and give the brand link and every icon-only action an accessible name.

```tsx
<AppHeader>
  <AppHeaderStart>
    <AppHeaderMenuButton aria-label="Open menu" onClick={openMenu} />
    <AppHeaderBrand asChild>
      <a aria-label="Banhaten home" href="/">
        <Logo />
      </a>
    </AppHeaderBrand>
    <AppHeaderNav aria-label="Sections">
      <AppHeaderNavItem current href="/overview">Overview</AppHeaderNavItem>
      <AppHeaderNavItem href="/employees">Employees</AppHeaderNavItem>
      <AppHeaderNavItem href="/payroll">Payroll</AppHeaderNavItem>
      <AppHeaderNavItem count={3} href="/time-off">Time off</AppHeaderNavItem>
      <AppHeaderNavItem href="/reports">Reports</AppHeaderNavItem>
    </AppHeaderNav>
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
    <AppHeaderAction
      aria-label="Notifications, 3 unread"
      count={3}
      icon={<NotificationsIcon />}
    />
    <Avatar aria-label="Ahmed Galal" size="md">
      <AvatarImage alt="" src="/avatars/avatar-01.jpg" />
      <AvatarFallback size="md">AG</AvatarFallback>
    </Avatar>
  </AppHeaderEnd>
</AppHeader>
```

The bar is 56px tall with 24px inline padding and a subtle bottom border inside that height. The start and end regions sit 16px apart; the brand and the sections sit 24px apart, and the tools at the end 12px apart. `AppHeaderStart` fills the free space, so the end group stays on the edge.

### Brand and sections

`AppHeaderBrand` holds the logo, with or without the product name. Use `asChild` to make it the home link.

`AppHeaderNav` is the navigation landmark and `AppHeaderNavItem` is one section link, 36px tall.

- `current`: marks the section the reader is in with a grey pill and sets `aria-current="page"`. Mark exactly one.
- `icon`: a 20px icon before the label.
- `count`: a count after the label, such as requests waiting.
- `asChild`: renders the section styles on a router link or a menu trigger. The child supplies its own content.

Keep to about six sections. With more, use Sidebar.

### Actions

`AppHeaderAction` is a ghost control at the header's 36px control height. An action at the very start or end of the bar hangs its padding outside the content edge, so its icon or label lines up with the logo and the avatar.

- Icon-only: pass `icon` and `aria-label`. The icon is 20px in a 36px square.
- `count`: a small 18px count on the icon's top corner, such as unread notifications. It stays inside the control, so it does not crowd the item next to it. It is hidden from assistive technology, so include it in `aria-label`.
- `size="md"`, the default: a text action in body-sm medium.
- `size="sm"`: a quieter text action in body-sm medium subtle content. It reserves 32px and aligns its label to the end edge, so a language code can change without moving the controls before it.
- `asChild`: renders the action styles on a link.

Other controls, such as a Select for the account, a primary Button, or the Avatar that opens the account menu, go straight into `AppHeaderEnd`.

`AppHeaderSearch` is a form with the search landmark role. It sets the nested Input to the 320px search width.

### Narrow headers

The header responds to its own width, not the window's, so it also adapts next to a sidebar or inside a panel. The widths below are the space inside the header's padding.

- Below 1024px, sections marked `collapse` hide when the nav has an `AppHeaderNavMore`. Put a Menu that lists those sections inside `AppHeaderNavMore`; it shows only while they are hidden.
- Below 672px, the sections give way to `AppHeaderMenuButton` when the header has one. Wire its `onClick` to a sheet or menu that lists the sections. Without a menu button the sections stay.
- Sections that still do not fit never slide under the tools: they wrap out of view and are made inert, so keyboard focus skips them. Treat that as a fallback, and give every header that can get narrow a More menu or a menu button.
- The header is the named container `app-header`. Hide anything else on a narrow header with a container variant, such as `className="@max-4xl/app-header:hidden"` on the account Select.
- Because it is a size container, the header takes its width from its parent and no longer grows to fit its content. In a normal page column it spans the full width. Inside a parent that shrinks to its content, such as a centered flex row, give that parent or wrapper a width (`w-full`).

```tsx
<AppHeaderNav aria-label="Sections">
  <AppHeaderNavItem current href="/overview">Overview</AppHeaderNavItem>
  <AppHeaderNavItem href="/employees">Employees</AppHeaderNavItem>
  <AppHeaderNavItem collapse href="/time-off">Time off</AppHeaderNavItem>
  <AppHeaderNavItem collapse href="/reports">Reports</AppHeaderNavItem>
  <AppHeaderNavMore>
    <MenuRoot>
      <MenuTrigger asChild>
        <AppHeaderNavItem asChild>
          <button type="button">More</button>
        </AppHeaderNavItem>
      </MenuTrigger>
      {/* MenuContent listing Time off and Reports */}
    </MenuRoot>
  </AppHeaderNavMore>
</AppHeaderNav>
```

### In a sidebar workspace

When a Sidebar holds the brand and the sections, put Breadcrumbs in `AppHeaderStart`. Breadcrumbs inside App Header show their current item in the same subtle color as the rest of the trail. Use `size="sm"` so the trail matches the 14/20 location text.

## Install

```bash
npx banhaten add app-header
```

Badge is installed with it for the counts. Add Avatar, Select, Input, Menu and Breadcrumbs separately when the header uses them.

## Examples

Primary registry example: `examples/app-header-demo.tsx`.

## Token Contract

App Header owns `--bh-app-header-*` tokens for its height, inline padding, the gaps between and inside its regions, the brand gap, the section padding, gap, radius, content and current and hover fills, the start minimum width, background, border, location color, search width, icon size, and action content, hover, radius and padding, plus the count's size, colors and position. It sets `--bh-breadcrumbs-current-content` to the location color and `--bh-input-width` to fill the search landmark. Do not replace these values with local literals.

Covered source file: `components/app-header.tsx`.

## RTL Rules

- The header inherits document direction.
- Start and End regions, the sections, inline padding, the count on an action, and the reserved end-aligned width of small text actions use logical layout and mirror without alternate markup.
- Breadcrumb separators and labels follow the Breadcrumbs RTL contract.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 5 tests | `playground/src/test/app-header.test.tsx` (5) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The root is a `header` element. `AppHeaderNav` is a navigation landmark and needs an `aria-label`; the current section carries `aria-current="page"`. `AppHeaderSearch` is a search landmark and needs a labeled Input. Icon-only actions, the menu button and an image-only brand link require `aria-label`. The count on an action is decorative, so put it in the label, such as “Notifications, 3 unread”. When a text action has an `aria-label`, start it with the visible label, such as “EN, switch language to Arabic”. Sections and actions are 36px tall and show a visible focus ring.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Fixed:** `AppHeaderNav` forwards object and callback refs to the navigation element on React 18 and 19.

### 0.14.0 (2026-11-30)

- **Added:** `AppHeader` has parts for the logo and the app's sections, matching the new App Header component in the Figma library (Top Bar page): `AppHeaderBrand`, `AppHeaderNav`, `AppHeaderNavItem` (`current`, `icon`, `count`, `collapse`, `asChild`), `AppHeaderNavMore` and `AppHeaderMenuButton`. The current section sits in a grey pill and carries `aria-current="page"`. `AppHeaderAction` takes a `count`, a small 18px count on the icon's top corner, for unread notifications. The header responds to its own width, not the window's: below 1024px, sections marked `collapse` hide and `AppHeaderNavMore` shows a menu for them; below 672px, the sections give way to `AppHeaderMenuButton` when the header has one. Sections that still do not fit never slide under the tools; they wrap out of view and are made inert. The header is a named container, so `@max-4xl/app-header:hidden` hides anything else on a narrow header.
- **Changed:** `AppHeader` is 56px tall (was 72px), matching the new App Header component in the Figma library. Its actions are 36px ghost controls with 20px icons; they were flush 24px icons with a 40px target. An action at the very start or end of the bar still lines its icon or label up with the content edge; actions between other items now take their full 36px. The start and end regions sit 16px apart (was 24px), items in `AppHeaderEnd` 12px apart (was 24px; new token `--bh-app-header-end-gap`), and items in `AppHeaderStart` 24px apart (was 12px). `--bh-app-header-height`, `--bh-app-header-gap`, `--bh-app-header-start-gap` and `--bh-app-header-icon-size` changed value. `AppHeaderStart` still takes Breadcrumbs for a sidebar workspace. The header is now a size container (`@container/app-header`), so it takes its width from its parent and no longer grows to fit its content: inside a parent that shrinks to its content, such as a centered flex row, give that parent a width. Installing `app-header` now also installs `badge`, for the counts.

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
| `supportedExports` | `components/app-header.tsx: AppHeader, AppHeaderAction, AppHeaderBrand, AppHeaderEnd, AppHeaderMenuButton, AppHeaderNav, AppHeaderNavItem, AppHeaderNavMore, AppHeaderSearch, AppHeaderStart` |
| `parts` | `AppHeader`, `AppHeaderStart`, `AppHeaderMenuButton`, `AppHeaderBrand`, `AppHeaderNav`, `AppHeaderNavItem`, `AppHeaderNavMore`, `AppHeaderEnd`, `AppHeaderSearch`, `AppHeaderAction` |
| `registryDependencies` | `badge` |
| `props.AppHeaderBrand.asChild` | `boolean; default false; Renders the brand styles on the child element, such as the home link. Give an image-only link an aria-label.` |
| `props.AppHeaderNavItem.current` | `boolean; default false; Marks the section the reader is in with the grey pill and sets aria-current="page".` |
| `props.AppHeaderNavItem.icon` | `ReactNode; default null; Icon before the label, 20px.` |
| `props.AppHeaderNavItem.count` | `ReactNode; default null; Count after the label, such as requests waiting, in a neutral Badge.` |
| `props.AppHeaderNavItem.collapse` | `boolean; default false; Hides the section while the header is narrower than 1024px, when the nav has an AppHeaderNavMore to list it in.` |
| `props.AppHeaderNavItem.asChild` | `boolean; default false; Renders the section styles on the child element, such as a router link or a menu trigger. The child supplies its own content.` |
| `props.AppHeaderAction.icon` | `ReactNode; default null; Icon content, 20px. Without children the action is a 36px square and needs aria-label.` |
| `props.AppHeaderAction.count` | `ReactNode; default null; A small 18px count on the icon's top corner, such as unread notifications. It is hidden from assistive technology, so say it in aria-label.` |
| `props.AppHeaderAction.size` | `"sm" \| "md"; default "md"; md uses body-sm medium default content. sm uses body-sm medium subtle content and reserves 32px at the end edge, so a short label such as a language code can change without moving earlier controls.` |
| `props.AppHeaderAction.asChild` | `boolean; default false; Renders the action styles on the child element, such as a link.` |
| `props.AppHeaderMenuButton.icon` | `ReactNode; default "Menu icon"; Icon of the button that opens the sections on a narrow header. The button shows only while the header is narrower than 672px and needs aria-label.` |
| `props.AppHeaderSearch.role` | `string; default "search"; Search landmark role on the wrapping form. Nest an Input with an accessible name; the header sets its width to the 320px search token.` |
| `features` | `56px bar with 24px inline padding, 16px between the start and end regions, and a subtle bottom border`, `brand slot for the logo, with or without the product name, that can be the home link`, `sections as links with the current one in a grey pill, optional icons and counts`, `36px ghost actions with 20px icons and an optional count; actions at the very start or end line their icon up with the content edge`, `sections that do not fit wrap out of view and become inert instead of sliding under the tools`, `search landmark that sizes a nested Input to 320px`, `responds to its own width: sections marked collapse move under a More slot below 1024px, and the sections give way to a menu button below 672px`, `flexible start region that also takes Breadcrumbs for a sidebar workspace`, `logical layout that mirrors in RTL` |
| `sizes` | `sm`, `md` |
| `tokens` | `--bh-app-header-action-bg-hover`, `--bh-app-header-action-content`, `--bh-app-header-action-count-bg`, `--bh-app-header-action-count-content`, `--bh-app-header-action-count-offset-x`, `--bh-app-header-action-count-offset-y`, `--bh-app-header-action-count-padding-x`, `--bh-app-header-action-count-size`, `--bh-app-header-action-hit-inset`, `--bh-app-header-action-radius`, `--bh-app-header-action-sm-content`, `--bh-app-header-action-sm-min-width`, `--bh-app-header-bg`, `--bh-app-header-border`, `--bh-app-header-brand-gap`, `--bh-app-header-end-gap`, `--bh-app-header-gap`, `--bh-app-header-height`, `--bh-app-header-icon-size`, `--bh-app-header-location-content`, `--bh-app-header-nav-gap`, `--bh-app-header-nav-item-bg-current`, `--bh-app-header-nav-item-bg-hover`, `--bh-app-header-nav-item-content`, `--bh-app-header-nav-item-content-current`, `--bh-app-header-nav-item-gap`, `--bh-app-header-nav-item-padding-x`, `--bh-app-header-nav-item-padding-y`, `--bh-app-header-nav-item-radius`, `--bh-app-header-padding-x`, `--bh-app-header-search-width`, `--bh-app-header-start-gap`, `--bh-app-header-start-min-width`, `--bh-border-focus`, `--bh-border-width-default`, `--bh-breadcrumbs-current-content`, `--bh-breadcrumbs-current-icon`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-3xs-medium-font-size`, `--bh-text-body-3xs-medium-font-weight`, `--bh-text-body-3xs-medium-letter-spacing`, `--bh-text-body-3xs-medium-line-height`, `--bh-text-body-md-semibold-font-size`, `--bh-text-body-md-semibold-font-weight`, `--bh-text-body-md-semibold-letter-spacing`, `--bh-text-body-md-semibold-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
