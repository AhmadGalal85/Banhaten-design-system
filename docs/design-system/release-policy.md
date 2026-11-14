# Release Policy

## Stability tiers

| Tier | Promise | Documentation location |
| --- | --- | --- |
| Stable component | Supported public API, token contract, accessibility behavior, and migration notes | Components |
| Pattern | Supported composition with a broader layout and product-integration contract | Patterns |
| Lab | Evaluation or visual-QA surface; not a supported consumer API | Internal / Internal: Visual QA (hidden until "Show internal pages" is on) |

## Lifecycle

Every registry contract sets a `lifecycle` and a `since`. The playground shows both as badges beside the page title, and each markdown page shows them in its status line. `banhaten docs` prints them too.

| Lifecycle | Promise |
| --- | --- |
| `stable` | Supported public API. Breaking changes follow the versioning rules below. |
| `beta` | Usable in products, but the API may still change in a minor release without a deprecation window. Changes are still recorded in the changelog. |
| `deprecated` | Kept working for the deprecation window below. The docs name the replacement. |

`since` is the first package version that shipped the component. A prop with its own `since` shipped later than its component, and a deprecated prop sets `deprecated: true`. New components and props use `"since": "unreleased"` until a release stamps them. `npm run docs:check` fails if a `since` is newer than the package version, or if a prop's `since` is older than its component's.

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
7. No `"since": "unreleased"` left in the contracts. After the version bump, run `npm run lifecycle:stamp`, then `npm run registry:build` and `npm run docs:normalize`.

## Ownership

Every release has one maintainer responsible for the registry artifact, one design reviewer for token and visual changes, and one accessibility reviewer for interaction or semantic changes. A release is not complete until the changelog and package contents are verified from a packed tarball.
