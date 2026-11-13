# Launch Comparison: Banhaten and shadcn/ui

Benchmark references reviewed against the official shadcn/ui CLI, registry, theming, and RTL documentation on 2026-07-10; Banhaten implementation status refreshed on 2026-08-20. shadcn/ui is the distribution and documentation benchmark—not Banhaten’s visual source.

## Outcome

Banhaten is a launch candidate with a distinct product contract: Arabic and English-first typography, inherited RTL by default, seven brand themes, three radius modes, stable primitives separated from larger Patterns, and a hard rule that distributable components consume canonical Banhaten tokens.

The former color-contrast exception is closed. The reviewed semantic-role corrections preserve the Banhaten palette while selecting valid foreground/background roles across themes and states. The Color Contrast page now evaluates 910 theme/mode scenarios and reports **910 passes and 0 failures**, with every pair, score, threshold, state, and swatch retained as inspectable evidence.

## Benchmark Summary

| Area | shadcn/ui benchmark | Banhaten launch answer | Status |
| --- | --- | --- | --- |
| Distribution | Source registry and CLI installation | Canonical Banhaten registry plus generated shadcn-compatible `registry.json` | Verified |
| Component ownership | Copied source is consumer-owned | Receipt-backed generated ownership; local drift blocks updates unless explicitly forced | Stronger safety |
| Registry dependencies | Dependency closure and typed registry items | Dependency graph, schema validation, mirror checks, and isolated compilation of all 68 items | Verified |
| CLI | `init`, `add`, `view`, `docs`, migrations, presets | `init`, `add`, real `diff`, safe `update`, `list`, `search`, full `docs`, and `view` | Launch scope verified |
| Framework setup | Multiple framework templates | Vite auto-configuration and framework-neutral/Next-style source installation | Verified |
| Package managers | npm, pnpm, Yarn, Bun | Detection and install hints tested for all four | Verified |
| Theming | CSS variables, dark mode, presets | Live semantic aliases, light/dark, seven brand themes, three radius modes | Verified |
| Token contract | Optional CSS-variable path | CSS variables are mandatory; raw component colors, sizes, opacity, duration, z-index, shadow, and generic internal aliases fail CI | Banhaten-specific |
| RTL | First-class RTL and install-time transformations | Authored logical layout, inherited direction hook/provider, Arabic font, explicit message catalogs, and RTL keyboard tests | Banhaten-specific |
| Documentation | Live preview/code, component examples, API and CLI docs | Live registry previews, exact example source, extracted TypeScript props, token contract, accessibility contract, RTL, files, navigation/token search, and copy actions | Verified |
| Components vs blocks | Components and larger blocks | Stable Components and broader Patterns; experiments and visual QA isolated under Lab | Verified |
| Accessibility | Primitive semantics and per-component guidance | Native/Radix semantics, focus handling, dialog traps, tabs contract, reduced motion, forced colors, 910/910 contrast, strict route Axe, and Chromium/Firefox/WebKit tests | Verified |
| Release governance | Changelog and frequent CLI/schema evolution | Changelog, security, contributing, support matrix, stability tiers, deprecation, release gate, and roadmap | Verified |

## Full Finding Register

### Components and behavior

- Removed sample titles, images, actions, close controls, dates, time rows, and no-op callbacks from production defaults. Examples now own demonstration content.
- Added Item and controlled/uncontrolled Toggle Group APIs, including single/multiple selection and RTL-aware keyboard movement.
- Repaired Command Bar search/clear/submit behavior, Table disabled/action behavior, File Upload progress semantics, Spinner reduced-motion behavior, and Date Picker presets/month-year interaction.
- Standardized direction resolution for Alert, Pagination, Input OTP, Carousel, and Toast through explicit props, `DirectionProvider`, nearest `[dir]`, then document direction.
- Corrected Arabic Pagination copy and kept product strings explicit rather than silently localizing demo text.
- Added focused behavior tests; the component suite currently runs 205 tests.

### Colors and tokens

- Repaired semantic foreground/background role selection across component states while preserving the canonical palette; all 910 generated contrast combinations now pass.
- Split system, typography, effects, component variables, dark effects, and
  scoped aliases into owned `tokens/source/` fragments that compile to
  `tokens/banhaten.tokens.json`.
- Generated live `var(...)` alias graphs rather than flattened semantic values and verified custom-property closure.
- Added named categorical chart semantics, spinner/skeleton/motion tokens, exact icon stroke tokens, Item tokens, default border/transition wiring, reduced motion, and forced-color focus rules.
- Generated exact component token metadata from source. All 68 registry components have non-empty, current token contracts.
- Deduplicated theme CSS against the default cascade and kept generated CSS at 156,729 bytes after the accessibility and component-token additions.
- Documented the no-global-density decision and the semantic elevation hierarchy.

### Usage and composition

- Added installation, direction/localization, form recipes, density/elevation, support, roadmap, and release-policy guides.
- Separated stable Components from broader Patterns and isolated Component Matrix, Theme Test, Theme Lab, and screenshot review under Lab/Visual QA.
- Added explicit TypeScript prop source, token contract, accessibility contract, composition notes, RTL behavior, and registry file links to shared component documentation.
- Added searchable/copyable token pages with computed values and `var(--token)` usage syntax.

### Installation and registry

- Added Inter and IBM Plex Sans Arabic weights 400–700 automatically and composed them through font-family tokens.
- Removed dead `style` and `tsx` config fields; config now contains only settings the CLI honors.
- Added real unified diff output and SHA-256 ownership receipts for base files, components, and the generated token block.
- Prevented `add` and `update` from overwriting local edits without `--force`; transactions roll back on failure.
- Kept CSS outside the marked Banhaten token block intact and protected edits inside the generated block.
- Tested Vite, non-Vite/Next-style projects, dependency conflicts, JSONC aliases, unsupported Vite config rollback, npm, pnpm, Yarn, and Bun.
- Generated a current shadcn-compatible registry and compiled every registry component in isolation.
- Removed design-source ZIP archives from the published package while keeping the canonical JSON contract and required registry assets.

### Documentation and presentation

- Removed launch-blocking `noindex`, added description/social metadata, dynamic page titles, skip link, release status/version, and responsive searchable navigation.
- Reframed the overview around quick start, token rules, safe updates, and the now-enforced contrast contract.
- Added focus trap, Escape, initial focus, and focus return to Customize and Component Matrix dialogs.
- Completed Preview/Code tab IDs, `aria-controls`, `aria-labelledby`, roving focus, and keyboard navigation.
- Renamed ambiguous “Copy Page” to “Copy page link” and added clipboard fallback.
- Changed the CLI `docs` command from a path hint to the complete packaged component documentation plus metadata.

### Verification and release

- Browser checks cover Chromium, Firefox, and WebKit; visual baselines stay on Chromium for deterministic snapshots.
- Automated checks cover LTR/RTL behavior, portals, focus return, docs navigation, mobile navigation, token copy/search, live theme overrides, the 910/910 contrast totals, reduced motion, forced colors, and strict route-wide Axe findings without a color-rule exception.
- Bundle budgets, schema validation, token generation, token-only styling, registry mirrors, documentation coverage, CLI integration, isolated installs, package audit, and tarball contents are release gates.

## Deliberate Differences, Not Missing Copies

Banhaten does not copy shadcn’s preset marketplace, `create` templates, registry namespaces, programmatic registry API, or migration catalog for launch. Those are distribution-platform capabilities, not component-quality requirements. They belong on the roadmap only when Banhaten has a concrete consumer need and maintenance owner.

Banhaten also does not support opting out of CSS variables: the canonical token graph is the mechanism that keeps themes, Arabic typography, accessibility modes, and every component aligned. That constraint is intentional and is the core of Banhaten’s visual independence.

## Reference Benchmark

- [shadcn/ui CLI](https://ui.shadcn.com/docs/cli)
- [shadcn/ui registry schema](https://ui.shadcn.com/docs/registry/registry-json)
- [shadcn/ui registry API](https://ui.shadcn.com/docs/registry/api-reference)
- [shadcn/ui theming](https://ui.shadcn.com/docs/theming)
- [shadcn/ui RTL](https://ui.shadcn.com/docs/rtl)
- [shadcn/ui changelog](https://ui.shadcn.com/docs/changelog)
