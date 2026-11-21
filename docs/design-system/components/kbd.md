# Kbd

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Kbd renders physical keyboard keys. Shortcut renders a compact combined hint for Inputs and constrained action rows, while KbdShortcut renders each physical key on its own surface.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Single keyboard keys
- Multi-key shortcuts rendered as separate, consistently spaced keycaps
- Compact combined shortcut hints inside inputs and constrained action rows

### Avoid

- Rebuilding shortcut badges locally instead of using Shortcut or KbdShortcut
<!-- usage-guidance:end -->

## API

```tsx
<Shortcut keys={["Mod", "K"]} />
<KbdShortcut keys={["Mod", "K"]} />
<Kbd>Esc</Kbd>
<Kbd size="md">Shift</Kbd>
```

| Prop | Values |
| --- | --- |
| `dir` | `ltr` by default on Kbd; override only for localized non-shortcut key names |
| `size` | `sm`, `md` |
| `keys` | `readonly string[]`; use `Mod` for Command on Apple platforms and Control elsewhere |
| `platform` | `auto`, `mac`, `windows`, `linux` |

## Token Contract

Kbd uses Banhaten border, soft interactive background, radius, body-xs typography, and button elevation tokens. Shortcut uses the Figma compact contract: 20px height/minimum width, 4px inline padding and radius, body-2xs medium typography, and no keycap elevation.

## RTL

Kbd defaults to `dir="ltr"` so physical modifiers and keys keep their canonical order inside RTL interfaces. Surrounding shortcut descriptions retain their own text direction; pass an explicit `dir` only for localized, non-shortcut key names.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 4 tests | `playground/e2e/kbd-direction.spec.ts` (1), `playground/src/test/kbd.test.tsx` (3) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/kbd-direction.spec.ts` (1), `playground/src/test/kbd.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

A ⌘ in a key or shortcut is drawn as the Command icon, with "Command" kept as hidden text, so screen readers never read out the symbol.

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
- `semantics`: Kbd defaults to dir="ltr" so physical key order stays stable, while surrounding shortcut descriptions keep their own text direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** Shortcut chips draw the Mac Command key as an icon instead of the ⌘ font character. `CommandInput`, `CommandItem` and `CommandShortcut` (Lucide `CommandIcon`, 14px) and `Kbd`, `KbdShortcut` and `Shortcut` (12px) replace each ⌘ in their text with the icon and keep "Command" for screen readers, so you still write `shortcut="⌘K"`. `Kbd` now depends on `lucide-react`. The Figma `shortcut` key chip has a matching Command icon property (Remix `command-line`) with "K" as the default text; chips showing other keys, such as Esc or Ctrl L, have it turned off.

### 0.4.0 (2026-08-22)

- **Added:** `Shortcut`, a compact combined keyboard-chord primitive for inputs and constrained action rows, alongside the existing separated-keycap `KbdShortcut` API.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/kbd.tsx: Kbd, KbdShortcut, Shortcut, kbdVariants, shortcutVariants` |
| `parts` | `Kbd`, `KbdShortcut`, `Shortcut` |
| `registryDependencies` | None |
| `props.dir` | `"ltr" \| "rtl" \| "auto"; default "ltr"; Keeps physical key and modifier order stable inside RTL interfaces. Override only for localized non-shortcut key names.` |
| `props.keys` | `readonly string[]; default null; Used by KbdShortcut and Shortcut. Use Mod for the platform primary modifier; KbdShortcut separates keys while Shortcut combines them.` |
| `props.platform` | `"auto" \| "mac" \| "windows" \| "linux"; default "auto"; Resolves Mod to Command on Apple platforms and Control elsewhere.` |
| `props.disabled` | `boolean; default false; Uses disabled border, surface, content, and shadow tokens and sets aria-disabled, for shortcuts of unavailable actions.` |
| `sizes` | `sm`, `md` |
| `tokens` | `--bh-border-default`, `--bh-border-disabled`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-font-family`, `--bh-interactive-soft-default`, `--bh-interactive-soft-disabled`, `--bh-radius-md-6`, `--bh-radius-sm-4`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--elevation-button-soft` |
<!-- registry-contract:end -->
