# Changelog

All notable Banhaten changes are recorded here. Releases follow the policy in `docs/design-system/release-policy.md`.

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
