# Banhaten Design System

Banhaten is an Arabic and English-first React design system with source-installed components, generated design tokens, and first-class RTL behavior. It uses a shadcn-style distribution model without copying shadcn visuals: components are built around Banhaten tokens, Banhaten component aliases, and Banhaten Figma-derived interaction patterns.

## Quick Start

Run the CLI from the root of a React app:

```bash
npx banhaten init
npx banhaten add button input select
```

When dependencies are added, the CLI prints the install command for your package manager.

```bash
npm install
pnpm install
yarn install
bun install
```

## What Init Adds

`banhaten init` writes:

- `banhaten.config.json` with schema-backed aliases.
- The base `cn` utility and `use-direction` hook.
- `.banhaten/USAGE.md` with agent-readable defaults, recipes, and component-selection rules.
- The generated Banhaten token stylesheet in your configured CSS file.
- Tailwind v4 and Vite alias setup when those files are detected.
- Required package dependencies.

`banhaten add` and `banhaten update` also refresh the generated token stylesheet, so installed projects receive token changes as the registry evolves.

## CLI

```bash
npx banhaten init [--cwd <path>] [--force] [--dry-run] [--json]
npx banhaten add <component...> [--cwd <path>] [--force] [--dry-run] [--json]
npx banhaten diff [component...] [--cwd <path>] [--json]
npx banhaten update [component...] [--cwd <path>] [--force] [--dry-run] [--json]
npx banhaten list [--json]
npx banhaten search <query> [--json]
npx banhaten docs <component> [--json]
npx banhaten view <component> [--file <registry-source>] [--json]
npx banhaten doctor [--cwd <path>] [--json]
npx banhaten version
```

The CLI validates each command before doing project work: unknown flags, missing
flag values, duplicate flags, and unexpected arguments fail without writing.
Mutating commands then compute one install plan from the configured destinations
and the existing TypeScript/Vite root aliases. An alias declared on only one side
is mirrored to the other; conflicting, ambiguous, or dynamic aliases stop before
files are staged. The install receipt records the resolved destinations so later
runs cannot silently create a second generated tree.

Dependency ranges follow a guarantee policy: every version admitted by the
consumer declaration must satisfy Banhaten's requirement. Broader semver ranges
are safely narrowed when possible and trigger an install hint; partial overlaps,
disjoint ranges, and opaque package protocols fail without writes. A lockfile is
never accepted instead of that manifest guarantee. When the manifest is already
safe, the CLI verifies the bounded installed resolution and npm lock state;
stale or unverifiable lock state keeps a project-rooted install action visible.

Command flags:

- `--cwd <path>` runs `init`, `add`, `diff`, `update`, or `doctor` against another project directory.
- `--dry-run` previews `init`, `add`, or `update` writes.
- `--force` replaces locally modified generated files after you review `banhaten diff`.
- `--json` prints machine-readable output for commands that show it above.

Global flags:

- `--help` or `-h` prints help.
- `--silent` or `-s` suppresses normal command output.
- `--yes` or `-y` is accepted for non-interactive scripts.
- `--version` or `-v` prints the CLI version.

## Generated File Ownership

Banhaten is a source registry. The install receipt records the exact generated hash for every managed file. Unmodified files update automatically; locally modified component files and token blocks are never replaced unless you pass `--force`.

Use `banhaten diff` before updating if you edit generated component files locally:

```bash
npx banhaten diff
npx banhaten update button --force # only after reviewing intentional replacement
```

Keep product-specific composition outside generated files when possible. Use local wrapper components for app behavior and keep Banhaten files focused on tokens, layout, accessibility primitives, and direction behavior.

## Tokens

Every component must style through Banhaten CSS variables, component aliases, or documented exception-ledger values. Raw colors, pixel values, opacity utilities, z-index utilities, durations, and shadow literals are blocked by the component token check.

Structured token values and aliases are authored in the owned fragments under
`tokens/source/`; `tokens/banhaten.tokens.json` is their compiled publication
artifact. Tailwind mappings, keyframes, global and accessibility rules, and
typography utilities are authored in `tokens/banhaten.utilities.css`.
`registry/styles/globals.css` is generated from the compiled token catalog and
the utility source; neither generated file should be edited directly.

Token modes:

- Color mode: light and dark.
- Brand theme: `blue`, `gray`, `brown`, `orange`, `green`, `purple`, `teal`, `yellow`, `pink`, `olive`.
- Radius mode: `default`, `rounded`, `sharp`.
- Direction: inherited LTR or RTL, with component-level `dir` support where needed.

The default appearance is the monochrome `gray` brand theme. It keeps page,
card, border, and muted surfaces neutral while applying gray to links, focus
states, and primary actions as well. `blue` remains available as an alternate
brand theme.

Example:

```tsx
<html className="dark" data-theme="brown" data-radius="rounded" dir="rtl" lang="ar">
```

Typography utilities are generated as `.bh-text-*` classes and map directly to token variables.

```tsx
<h1 className="bh-text-heading-xl-bold">...</h1>
<p className="bh-text-body-md-regular">...</p>
```

## Registry Formats

Banhaten maintains component-owned registry sources and two compiled
publication artifacts:

- `registry/catalog/components/<id>.json` owns each component contract, while
  `registry/catalog/base.json` and `manifest.json` own the shared contract and
  publication order.
- `registry/index.json` is the compiled Banhaten artifact used by the CLI. It
  includes an exhaustive, module-aware `supportedExports` runtime contract plus
  non-exhaustive `parts` anatomy, RTL behavior, examples, files, and
  dependencies.
- `registry.json` is a generated shadcn-compatible export for tools that expect the public shadcn registry schema.

Compile both registry publication artifacts after authored catalog changes:

```bash
npm run registry:export
```

`supportedExports` is checked against the installed TypeScript modules during
`npm run registry:check`; a renamed, moved, added, or removed runtime export
fails the release gate. Run `npm run registry:exports` only after reviewing an
intentional public runtime API change. Type-only exports are outside this
manifest. `parts` remains an ordered composition aid and does not claim API
completeness.

## Documentation

Primary docs live in the playground and render live registry-backed previews, install commands, source snippets, API tables, registry files, RTL behavior, and copyable code panels. Open **Blocks** for screen compositions. The **Starters** tab includes sign-in and filtered support tickets.

Markdown docs live in `docs/design-system/components`. They are checked for install, API, examples, token contract, RTL rules, and accessibility sections.

Launch guides cover [installation](docs/design-system/installation.md), [direction and localization](docs/design-system/direction-and-localization.md), [form recipes](docs/design-system/form-recipes.md), [density and elevation](docs/design-system/density-and-elevation.md), the [support matrix](docs/design-system/support-matrix.md), and the [release policy](docs/design-system/release-policy.md). The [template gap audit](docs/design-system/template-gap-audit.md) records composition gaps found while building the former template catalog.

The durable [launch comparison with shadcn/ui](docs/archive/2026-08-21-launch-comparison-shadcn.md) records every audited area, remediation, verification gate, the closed 910/910 contrast contract, and deliberate non-copying decisions.

Useful commands:

```bash
npm run docs:check
npm run docs:normalize
npm run playground:dev
```

The playground runs at [localhost:5173](http://localhost:5173/). Use [Blocks](http://localhost:5173/#blocks) to browse screen examples. Existing `#examples` bookmarks still work.

For local design review, run `npm run showcase:dev` in a separate terminal. [Showcase](http://localhost:5174/) and [Covers](http://localhost:5174/#covers) run independently of the playground.

Publish only `playground/dist/` from the playground build. The optional `npm run showcase:build` writes to `playground/showcase/dist/`. Keep that directory local.

## Components

Try [Sounds](docs/design-system/components/sounds.md) under **Foundation → Sounds** in the playground. Preview 21 locally synthesized cues or turn on **Interface sounds** to hear them in components. Feedback is off by default. Applications can opt in with `SoundProvider`.

The registry includes core primitives such as Button, Input, Select, Field, Modal, Slideout, Sidebar, Menu, Tabs, Toast, Table, and Chart. It also includes Banhaten-specific and product-oriented components such as Attribute, Radio Card, Tag, Toolbar, Timeline, Banner, File Upload, Page Header, Command Bar, Activity Feed, and Steps.

Expanded components are larger app compositions. They are installed through the same CLI but documented as a separate tier because their layout contracts are broader than primitive controls.

Blocks combine components into screens. Select **View** and use the device icons to preview a block on web, tablet or mobile. Phone-specific designs are labeled **Mobile only**. Select **Code** to view the source. **Copy code** includes the complete responsive TSX and embedded images. Blocks that use unreleased APIs need a matching Banhaten build. Starters demonstrate interaction states with local example data. Connect real authentication and persistence in your application.

## Third-Party Libraries

The icons are Banhaten's own. About 30 of the 432 started from [Material Symbols](https://github.com/google/material-design-icons) shapes (Apache-2.0) and were redrawn.

Charts are powered by [Apache ECharts](https://echarts.apache.org/) (Apache-2.0) and [Recharts](https://recharts.org/) (MIT). Both are installed as dependencies of the Chart component and keep their own licenses. Chart designs and sample block data are adapted from the MIT-licensed [EvilCharts](https://github.com/legions-developer/evilcharts) repository; its notice ships in the installed chart files.

## Development

```bash
npm run check
npm run tokens:check
npm run registry:check
npm run playground:test
```

The full check verifies CLI behavior, generated token CSS, token contract, raw token violations, registry mirrors, shadcn-compatible registry export, markdown docs, and playground coverage.
