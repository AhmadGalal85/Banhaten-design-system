# Kbd

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Kbd renders a keyboard key, built like shadcn/ui's Kbd: one 20px muted keycap with plain-text keys. KbdGroup lays several keys out in a row. Shortcut and KbdShortcut build a platform-aware shortcut from a `keys` list, as one chip or one chip per key.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Single keyboard keys, modifiers included (⌘ ⇧ ⌥ ⌃), drawn as icons
- Key combinations as a KbdGroup of separate keys, with or without a + separator
- Platform-aware shortcuts from a keys list with Shortcut (one chip) or KbdShortcut (one chip per key)

### Avoid

- Rebuilding keycaps or shortcut badges locally instead of using Kbd and KbdGroup
<!-- usage-guidance:end -->

## API

```tsx
<Kbd>Esc</Kbd>
<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>
<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <span>+</span>
  <Kbd>B</Kbd>
</KbdGroup>
<Shortcut keys={["Mod", "K"]} />
<KbdShortcut keys={["Mod", "K"]} />
```

| Prop | Values |
| --- | --- |
| `dir` | `ltr` by default on Kbd and KbdGroup; override only for localized non-shortcut key names |
| `disabled` | Disabled surface and text, and `aria-disabled` |
| `keys` | `readonly string[]` on Shortcut and KbdShortcut; use `Mod` for Command on Apple platforms and Control elsewhere |
| `platform` | `auto`, `mac`, `windows`, `linux` |
| `size` | Deprecated and ignored; Kbd has one size. Kept for compatibility |

## Token Contract

Kbd is 20px tall with a 20px minimum width, 4px side padding, a 4px gap and a 6px radius (`--bh-radius-md-6`). Text is body-2xs medium (12/16) in `--bh-content-subtle` on `--bh-interactive-soft-default`, with no border or shadow. An icon inside without its own `size-*` class is 12px. Inside a Tooltip the fill is 20% of `--bh-tooltip-fg` and the text is `--bh-tooltip-fg`. Shortcut uses the same chip.

## RTL

Kbd and KbdGroup default to `dir="ltr"` so physical modifiers and keys keep their canonical order inside RTL interfaces. Surrounding shortcut descriptions retain their own text direction; pass an explicit `dir` only for localized, non-shortcut key names.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 5 tests | `playground/e2e/kbd-direction.spec.ts` (1), `playground/src/test/kbd.test.tsx` (4) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/kbd-direction.spec.ts` (1), `playground/src/test/kbd.test.tsx` (2). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Write ⌘ ⇧ ⌥ ⌃ ↵ ⌫ as text and they are drawn as Banhaten icons; use `ShortcutKeys` to get the same in your own element. A screen reader still reads the symbol. Shortcut and KbdShortcut add a spoken label such as "Command plus K"; give a bare Kbd or KbdGroup holding a modifier an `aria-label`.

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

- **Fixed:** **Kbd**, **Shortcut**, **Command**, **Menu**, **Context Menu**, **Menubar**, **Tooltip** and **Sidebar** draw ⌘ ⇧ ⌥ ⌃ ↵ ⌫ with Banhaten icons. As text they came from whichever font the system fell back to. Keep writing them as text; the new `ShortcutKeys` from `kbd` does the same in your own elements.

### 0.15.0 (2026-12-20)

- **Migration:** `Kbd` still accepts its deprecated size option and ignores it. The deprecated shortcut style export is retained. Use `kbdVariants` for new code.

### 0.14.0 (2026-11-30)

- **Changed:** `Kbd` is rebuilt like shadcn/ui's Kbd. It has one size: a 20px keycap (20px minimum width, 4px side padding, 6px radius) with body-2xs medium text (12/16) in `--bh-content-subtle` on `--bh-interactive-soft-default`. The border and the button highlight are gone. Keys are plain text, modifiers included: ⌘ ⇧ ⌥ ⌃ are font characters again, not icons, in `Kbd`, `KbdShortcut`, `Shortcut`, `CommandInput`, `CommandItem` and `CommandShortcut`, and `Kbd` no longer depends on `@nine-thirty-five/material-symbols-react`. An icon placed inside a Kbd without its own `size-*` class is drawn at 12px, and inside a `Tooltip` a Kbd takes a see-through fill of the tooltip's text color. New `KbdGroup` lays keys out 4px apart and takes any children, so `<KbdGroup><Kbd>Ctrl</Kbd><span>+</span><Kbd>B</Kbd></KbdGroup>` works. `Shortcut` is now a `Kbd` chip (it was a separate 20px chip with a border), and `KbdShortcut` is a row of them. Migration: `size` on `Kbd` and `KbdShortcut` is deprecated and ignored, so a `size="md"` key is now 20px, not 32px; `shortcutVariants` is deprecated, use `kbdVariants`; both are removed in 0.15.0. A bare `<Kbd>⌘</Kbd>` is read out as the symbol, so give a lone modifier an `aria-label`. The Figma Kbd component and the `shortcut` chip match.
- **Fixed:** `Kbd` and `Shortcut` give screen readers their label. A `<kbd>` has no role, so an `aria-label` on it is not allowed and screen readers skip it: an icon-only key was read as nothing, and `⌘K` was read symbol by symbol. Now an `aria-label` you pass to `Kbd`, and the label `Shortcut` builds from its keys ("Command plus K"), becomes hidden text inside the key, and the visible keys are hidden from screen readers. The key looks the same; keep passing `aria-label` as before.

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
| `supportedExports` | `components/kbd.tsx: Kbd, KbdGroup, KbdShortcut, Shortcut, ShortcutKeys, kbdVariants, shortcutVariants` |
| `parts` | `Kbd`, `KbdGroup`, `KbdShortcut`, `Shortcut`, `ShortcutKeys` |
| `registryDependencies` | None |
| `props.dir` | `"ltr" \| "rtl" \| "auto"; default "ltr"; Keeps physical key and modifier order stable inside RTL interfaces. Override only for localized non-shortcut key names.` |
| `props.keys` | `readonly string[]; default null; Used by KbdShortcut and Shortcut. Use Mod for the platform primary modifier; KbdShortcut separates keys while Shortcut combines them.` |
| `props.platform` | `"auto" \| "mac" \| "windows" \| "linux"; default "auto"; Resolves Mod to Command on Apple platforms and Control elsewhere.` |
| `props.disabled` | `boolean; default false; Uses disabled surface and content tokens and sets aria-disabled, for shortcuts of unavailable actions.` |
| `props.size` | `"sm" \| "md"; default null; Deprecated and ignored: Kbd has one size, 20px. Kept for compatibility.` |
| `tokens` | `--bh-content-disabled`, `--bh-content-subtle`, `--bh-font-family`, `--bh-interactive-soft-default`, `--bh-interactive-soft-disabled`, `--bh-radius-md-6`, `--bh-space-4xl-20`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-tooltip-fg` |
<!-- registry-contract:end -->
