# Installation

## Requirements

Banhaten installs source into a React 18.2/19 project using Tailwind CSS 4. Use Node 18.18 or newer.

```bash
npx banhaten init
npx banhaten add button input select
```

Run the package-manager command printed by the CLI. It detects npm, pnpm, Yarn, and Bun from `packageManager` or lockfiles.

## Vite

When a Vite config exists, `init` adds the Tailwind Vite plugin and the `@` source alias while preserving supported existing config structure.

## Next.js and other frameworks

Without Vite, the CLI installs Tailwind and writes the configured global stylesheet, aliases, `cn` utility, and direction hook. Import the generated global stylesheet from the framework root layout and ensure the `@/*` TypeScript alias resolves to the source directory.

## Fonts and direction

The generated stylesheet imports Inter weights 400–700 and IBM Plex Sans Arabic weights 400–700. Set document language and direction at the application boundary:

```tsx
<html lang="ar" dir="rtl" data-theme="blue" data-radius="default">
```

Use `DirectionProvider` only when a subtree must differ from the document boundary.

## Updating safely

```bash
npx banhaten diff
npx banhaten update
```

The receipt records generated hashes. Unmodified files update automatically. Locally modified files and token blocks stop without writing; pass `--force` only after reviewing the unified diff. Put product overrides outside the marked token block and product composition in wrapper components.
