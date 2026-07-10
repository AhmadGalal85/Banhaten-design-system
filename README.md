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
- The generated Banhaten token stylesheet in your configured CSS file.
- Tailwind v4 and Vite alias setup when those files are detected.
- Required package dependencies.

`banhaten add` and `banhaten update` also refresh the generated token stylesheet, so installed projects receive token changes as the registry evolves.

## CLI

```bash
npx banhaten init [--cwd <path>] [--force] [--dry-run]
npx banhaten add <component...> [--cwd <path>] [--force] [--dry-run]
npx banhaten diff [component...] [--cwd <path>]
npx banhaten update [component...] [--cwd <path>] [--force] [--dry-run]
npx banhaten list [--json]
npx banhaten search <query> [--json]
npx banhaten docs <component> [--json]
npx banhaten view <component> [--file <registry-source>] [--json]
npx banhaten version
```

Global flags:

- `--cwd <path>` runs against another project directory.
- `--dry-run` previews writes.
- `--force` replaces locally modified generated files after you review `banhaten diff`.
- `--json` prints machine-readable output where supported.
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

Token modes:

- Color mode: light and dark.
- Brand theme: `blue`, `gray`, `brown`, `orange`, `green`, `purple`, `teal`.
- Radius mode: `default`, `rounded`, `sharp`.
- Direction: inherited LTR or RTL, with component-level `dir` support where needed.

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

Banhaten maintains two registry artifacts:

- `registry/index.json` is the Banhaten source of truth used by the Banhaten CLI. It includes rich metadata for RTL behavior, parts, examples, files, and dependencies.
- `registry.json` is a generated shadcn-compatible export for tools that expect the public shadcn registry schema.

Regenerate the shadcn-compatible export after registry changes:

```bash
npm run registry:export
```

## Documentation

Primary docs live in the playground and render live registry-backed previews, install commands, source snippets, API tables, registry files, RTL behavior, and copyable code panels.

Markdown docs live in `docs/design-system/components`. They are checked for install, API, examples, token contract, RTL rules, and accessibility sections.

Launch guides cover [installation](docs/design-system/installation.md), [direction and localization](docs/design-system/direction-and-localization.md), [form recipes](docs/design-system/form-recipes.md), [density and elevation](docs/design-system/density-and-elevation.md), the [support matrix](docs/design-system/support-matrix.md), and the [release policy](docs/design-system/release-policy.md).

The durable [launch comparison with shadcn/ui](docs/design-system/launch-comparison-shadcn.md) records every audited area, remediation, verification gate, contrast exception, and deliberate non-copying decision.

Useful commands:

```bash
npm run docs:check
npm run docs:normalize
npm run playground:dev
```

## Components

The registry includes core primitives such as Button, Input, Select, Field, Modal, Sheet, Sidebar, Menu, Tabs, Toast, Table, and Chart. It also includes Banhaten-specific and product-oriented components such as Attribute, Radio Card, Progress Slider, Social Button, Tag, Toolbar, Timeline, Banner, File Upload, Page Header, Command Bar, Slideout, Activity Feed, and Steps.

Expanded components are larger app compositions. They are installed through the same CLI but documented as a separate tier because their layout contracts are broader than primitive controls.

## Development

```bash
npm run check
npm run tokens:check
npm run registry:check
npm run playground:test
```

The full check verifies CLI behavior, generated token CSS, token contract, raw token violations, registry mirrors, shadcn-compatible registry export, markdown docs, and playground coverage.
