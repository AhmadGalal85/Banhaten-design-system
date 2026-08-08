# Kbd

Kbd renders compact keyboard hints for shortcuts, command rows, and form help text.

## API

```tsx
<Kbd>⌘</Kbd>
<Kbd>K</Kbd>
<Kbd size="md">Shift</Kbd>
```

| Prop | Values |
| --- | --- |
| `size` | `sm`, `md` |

## Token Contract

Kbd uses Banhaten border, soft interactive background, radius, body-xs typography, and button shadow tokens.

## RTL

Kbd is direction-neutral. Use surrounding text direction for shortcut descriptions.

## Accessibility

Use Kbd as supporting text, not as the only label for an action.

## Install

```bash
npx banhaten add kbd
```

## Examples

Primary registry example: `examples/kbd-demo.tsx`.

Open the live component page or run `npx banhaten docs kbd` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: false
- `semantics`: Kbd is direction-neutral and should be paired with surrounding text labels.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/kbd.tsx: Kbd, KbdShortcut, kbdVariants` |
| `parts` | `Kbd`, `KbdShortcut` |
| `registryDependencies` | None |
| `props.keys` | `readonly string[]; default null; Required by KbdShortcut. Each entry renders as its own keycap; use Mod for the platform primary modifier.` |
| `props.platform` | `"auto" \| "mac" \| "windows" \| "linux"; default "auto"; Resolves Mod to Command on Apple platforms and Control elsewhere.` |
| `props.disabled` | `boolean; default false; Uses disabled border, surface, content, and shadow tokens for shortcuts inside disabled controls.` |
| `sizes` | `sm`, `md` |
| `tokens` | `--bh-border-default`, `--bh-border-disabled`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-font-family`, `--bh-interactive-soft-default`, `--bh-interactive-soft-disabled`, `--bh-radius-md-6`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--shadow-button-soft` |
<!-- registry-contract:end -->
