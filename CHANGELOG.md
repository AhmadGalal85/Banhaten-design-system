# Changelog

All notable Banhaten changes are recorded here. Releases follow the policy in `docs/design-system/release-policy.md`.

## 0.3.0 - 2026-08-21

### Added

- `ActivityHeatmap`, a token-only expanded component with five intensity levels, accessible summary semantics, responsive overflow, inherited RTL behavior, registry metadata, documentation, and an installable example.
- Public `CardSurface`, semantic table-element exports, and `ProgressSteps` APIs for owned product composition without bypassing Banhaten primitives.
- An AST-backed component-ownership gate plus route-wide accessibility, inherited-RTL containment, and deterministic visual-regression coverage for every component page.

### Changed

- Expanded components and all 38 audited playground backgrounds now compose Banhaten-owned controls; Alert, Page Header, and Slideout declare their new Button and Breadcrumbs registry dependencies.
- Direction inheritance, narrow-layout containment, focus behavior, and machine-readable RTL contracts were completed across the 68-component catalog.
- Elevation and color-mode sources were consolidated around shared semantic effects, and the canonical contrast audit was expanded to 910 passing scenarios.
- Page Header accepts `headingLevel`; Timeline labels and captions accept React nodes; horizontal timelines are keyboard-scrollable and standalone `TimelineItem` semantics are now caller-controlled.

### Fixed

- ARIA ownership, naming, focus, landmark, and relationship defects across Date Picker, Select, Command, Tabs, Field, Table, Menu, Carousel, Sidebar, Slideout, Timeline, and composed documentation examples.
- Contrast failures across component states and themes, including focus indicators, selected states, badges, tags, alerts, banners, toggles, social buttons, and tables.
- Inherited-RTL and 324px containment defects in activity, navigation, form, data-display, and expanded layout components.

### Migration

- `SidebarInset` now renders a neutral `div` instead of an implicit `main`. When the inset is the page landmark, render your own `<main>` through `<SidebarInset asChild><main>...</main></SidebarInset>`.
- `Slideout` is an explicitly named presentational region. Use `Sheet` or `Modal` when the experience requires a portal, overlay, focus trap, Escape dismissal, and focus return.
- A standalone `TimelineItem` no longer assumes `role="listitem"`; use it inside `Timeline` or pass an explicit role when composing your own list.
- Run `npx banhaten diff` before `npx banhaten update`, then review locally customized generated files before using `--force`.

## 0.2.0 - 2026-08-08

### Added

- Canonical JSON-driven token generation and strict component token enforcement.
- Color Contrast documentation covering every audited theme, mode, foreground, and background scenario.
- Item and Toggle Group primitives, inherited direction context, Arabic font installation, and named categorical chart tokens.
- Receipt-backed CLI drift protection, unified diffs, and isolated compilation for every registry component.
- Documentation search, token search/copy, stable component and pattern separation, and dedicated lab navigation.
- `SegmentedControl` and `KbdShortcut` primitives with accessibility, RTL, registry metadata, examples, and tests.
- Semantic `compact`, `default`, and `comfortable` density across Button, Input, Select, DatePicker, ButtonGroup, SegmentedControl, and Toolbar controls.
- Canonical collection-filter, results-toolbar, and control-density recipes with accessibility and visual-regression coverage.
- Install-time coding-agent guidance, a read-only `banhaten doctor` adoption audit, and recurring-gap promotion reporting.

### Changed

- Production components no longer invent demo content, fake actions, or fixed sample dates.
- Input and Select no longer invent optional leading, information, or trailing icons when those props are omitted; explicit flags retain the previous built-in adornments.
- Registry component metadata now publishes machine-readable prop types, rendered defaults, and descriptions for optional visual slots.
- Registry component token metadata is generated from source references.
- Pagination, OTP, Carousel, Alert, and Toast direction behavior now resolves from explicit props, provider context, or the nearest document boundary.
- The default appearance keeps blue brand roles but now composes all neutral surfaces, borders, content, and interaction roles from the reviewed gray ramp in light and dark modes.
- Registry metadata now declares capability defaults, recommended uses, avoid guidance, recipes, and deprecated props instead of inferring defaults from array order.
- Toolbar controls default to the shared 36px density; use `density="comfortable"` for the previous 40px toolbar height.

### Fixed

- Undefined token references, raw component values, inaccessible progress semantics, no-op controls, and the Arabic Pagination “Previous” label.
- Documentation section anchors, narrow Input preview overflow, Popover arrow sizing, Slideout icon geometry, and playground bundle chunking.
- High-severity playground advisories in Nano ID, PostCSS, and Undici through patched lockfile versions.

### Migration

- Prefer `density` over legacy component-specific sizes when controls share a row. Legacy size props continue to work.
- Replace Input `hasLeadingIcon` and `hasInformationIcon` with explicit `leadingIcon`/`trailingIcon`, or use `showAtSign`/`showInfo` for those exact affordances. The legacy flags remain supported for this deprecation window.
- Replace single-glyph Input shortcuts with `shortcutKeys={["Mod", "K"]}` or `KbdShortcut` for platform-aware keycaps.
- Run `npx banhaten init` to install `.banhaten/USAGE.md`, then run `npx banhaten doctor` and `npx banhaten diff` before updating consumer components.

## 0.1.3

- Pre-launch registry and documentation baseline.
