# Release Policy

## Stability tiers

| Tier | Promise | Documentation location |
| --- | --- | --- |
| Stable component | Supported public API, token contract, accessibility behavior, and migration notes | Components |
| Pattern | Supported composition with a broader layout and product-integration contract | Patterns |
| Lab | Evaluation or visual-QA surface; not a supported consumer API | Internal / Internal: Visual QA (hidden until "Show internal pages" is on) |

## Versioning

Banhaten uses semantic versioning. Before 1.0, a minor release may contain a breaking API change, but every breaking change still requires a changelog entry and migration instructions. Patch releases must remain backward compatible.

Deprecations remain documented for at least one minor release before removal. Deprecated exports keep working during that window and include a replacement path.

## Release gate

A release candidate must pass:

1. Canonical schema and token generation checks.
2. The component token checker with no raw-value or unresolved-variable violations.
3. CLI integration tests and isolated compilation for every registry component.
4. LTR and RTL interaction tests, accessibility checks, production build, and bundle budgets.
5. Documentation coverage for install, usage, examples, API, tokens, direction, accessibility, and migration impact.
6. Color Contrast report regeneration. Contrast failures are documented; color values change only through an explicit design decision.

## Ownership

Every release has one maintainer responsible for the registry artifact, one design reviewer for token and visual changes, and one accessibility reviewer for interaction or semantic changes. A release is not complete until the changelog and package contents are verified from a packed tarball.
