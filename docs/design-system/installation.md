# Installation

## Requirements

Banhaten installs source into a React 18.2/19 project using Tailwind CSS 4. Use Node 18.18 or newer.

```bash
npx banhaten init
npx banhaten add button input select
```

Run the package-manager command printed by the CLI. It detects npm, pnpm, Yarn, and Bun from `packageManager` or lockfiles.

Dependency declarations are validated with npm-compatible semantic-version
ranges. A consumer range is kept only when every version it allows satisfies the
Banhaten requirement. If the Banhaten range is wholly contained by a broader
consumer range, the CLI safely narrows the declaration in its existing package
section, updates `package.json`, and prints an install command so the package
manager can reconcile its lockfile. Partial overlaps, disjoint ranges, mutable
tags, workspace protocols, aliases, Git URLs, and local file specs fail without
writing. Banhaten deliberately does not treat a current lockfile resolution as a
durable compatibility guarantee. When the manifest is already safe, the CLI also
checks package versions inside the target project or declared workspace boundary.
For npm lockfiles v2 and v3 it verifies the importer declarations and exact locked
resolutions; stale, missing, incompatible, or opaque lock state keeps the install
action visible. Machine-readable output exposes the same
`{ required, command, cwd }` state, including the project or workspace directory
where the command must run.

## Vite

Before writing, the CLI resolves a canonical install plan from
`banhaten.config.json`, the TypeScript `@/*` path, and the Vite `@` alias. If
TypeScript and Vite agree, that root is used even when another `src` directory
exists. If only one side declares the alias, the CLI mirrors it to the other.
Conflicting roots, multi-target TypeScript paths, destination-overlapping aliases,
inherited TypeScript aliases without local `baseUrl`/`paths`, and Vite aliases
that cannot be inspected statically fail without changing the project. When a
supported Vite config exists, `init` also adds the Tailwind Vite plugin while
preserving its existing structure.

CLI commands use strict schemas. Unknown or duplicate flags, missing values, and
unexpected positional arguments are rejected before project discovery. The
install receipt pins the resolved destinations; changing roots later requires
moving or removing the old generated files and receipt first.

## Next.js and other frameworks

Without Vite, the CLI installs Tailwind and writes the configured global stylesheet, aliases, `cn` utility, and direction hook. Import the generated global stylesheet from the framework root layout and ensure the `@/*` TypeScript alias resolves to the source directory.

## Fonts and direction

The generated stylesheet imports Inter weights 400–700 and IBM Plex Sans Arabic weights 400–700. Set document language and direction at the application boundary:

```tsx
<html lang="ar" dir="rtl" data-theme="gray" data-radius="default">
```

Wrap server-rendered component trees in `DirectionProvider` when request data already determines the direction; this keeps the first server and client snapshots identical. It is also the boundary for nested surfaces that differ from the document. Without it, components hydrate from a stable LTR snapshot and then synchronize from the document through one shared observer.

## Updating safely

```bash
npx banhaten diff
npx banhaten update
```

The receipt records generated hashes. Unmodified files update automatically. Locally modified files and token blocks stop without writing; pass `--force` only after reviewing the unified diff. Put product overrides outside the marked token block and product composition in wrapper components.

The CLI also checks the original contents of every write target and the files used for ownership checks and merges before and after staging. An intervening edit, creation, or deletion aborts the plan, even with `--force`. Re-run the command after concurrent edits have finished.
