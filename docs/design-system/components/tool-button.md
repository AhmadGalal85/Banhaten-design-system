# Tool Button

<!-- component-status:start -->
> **Beta** component, available since 0.14.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Toolbar button](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7900-6475).
<!-- component-status:end -->

`ToolButton` is a compact text button for a dense toolbar, such as the one inside [Agent Input](./agent-input.md). It is as tall as a small Button but sits its content closer to the edge: a label 8px in, an icon 6px, a chevron 4px. That saves about 12px per button, which is what lets a labelled toolbar fit a narrow panel.

Use it as a plain action, as a toggle with `pressed`, or as a menu trigger with `chevron`. It is not the `ToolbarButton` of [Toolbar](./toolbar.md), which is a full-size Button for page toolbars.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Text actions inside a dense toolbar, such as Tools, Search, or the model name in Agent Input
- A toggle that must show clearly whether it is on

### Avoid

- Actions in a form or a dialog; use Button
- Page toolbars with filters and search; use Toolbar and its ToolbarButton
<!-- usage-guidance:end -->

## API

```tsx
import { ToolButton } from "@/components/ui/tool-button"

<ToolButton icon={<TuneIcon />}>Tools</ToolButton>

<ToolButton icon={<LanguageIcon />} onPressedChange={setSearch} pressed={search}>
  Search
</ToolButton>

<ToolButton chevron>Atlas 2</ToolButton>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | – | The label. It stays the accessible name when `iconOnly` hides it. |
| `icon` | `React.ReactNode` | – | Leading icon, 20px, one content step lighter than the label. |
| `chevron` | `boolean` | `false` | Adds a trailing chevron, for a button that opens a menu. |
| `pressed` | `boolean` | – | Makes the button a toggle and sets its state. An on toggle takes a brand tint, so it never reads as hover. |
| `onPressedChange` | `(pressed: boolean) => void` | – | Called with the next state when a toggle is clicked. |
| `iconOnly` | `boolean` | `false` | Hides the label visually. The button becomes a 32px square. |

It forwards every other `button` prop, so it works as the child of `MenuTrigger asChild` or `TooltipTrigger asChild`.

## Install

```bash
npx banhaten add tool-button
```

## Examples

Primary registry example: `examples/tool-button-demo.tsx`.

## Token Contract

The button is `--bh-button-sm-height` tall with `--bh-radius-lg-8` corners and the small Button text scale (`--bh-text-button-sm-*`). Padding is `--bh-space-md-8` beside a label, `--bh-space-sm-6` beside an icon, and `--bh-space-xs-4` beside a chevron, with a `--bh-space-xs-4` gap. States use the ghost interactive tokens (`--bh-interactive-ghost-default`, `-hover`, `-pressed`, `-disabled`); an on toggle uses `--bh-bg-brand-subtle` with `--bh-content-brand-default`. Icons are `--bh-space-4xl-20` in `--bh-content-subtle`. Focus draws a `--bh-border-brand-strong` inset outline with `--elevation-button-focus`.

Covered source files: `components/tool-button.tsx` and `components/tool-button.css`.

## RTL Rules

- Padding is logical, so the icon leads and the chevron trails in both directions.
- The chevron points down and does not mirror.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 5 tests | `playground/src/test/ai/tool-button.test.tsx` (5) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

A native `button`. With `pressed` set it exposes `aria-pressed`, so a toggle announces its state. With `iconOnly` the label stays in the DOM as visually hidden text and remains the accessible name. The on state differs from the rest state by fill and by text color, not by color alone against the page, and `aria-pressed` carries it for assistive technology. Focus is always visible.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `ToolButton` (beta), a compact text button for dense toolbars. It is as tall as a small Button (32px) but puts a label 8px from the edge, an icon 6px and a chevron 4px, about 12px narrower per button than `Button size="sm"`. `pressed` and `onPressedChange` make it a toggle with a brand-tinted on state and `aria-pressed`; `chevron` marks a menu trigger; `iconOnly` hides the label and keeps it as the accessible name. It matches the Tool button component on the AI page of the Figma library. It is separate from Toolbar's `ToolbarButton`, which stays a full-size Button.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `0.14.0` |
| `supportedExports` | `components/tool-button.tsx: ToolButton` |
| `parts` | `ToolButton` |
| `registryDependencies` | None |
| `props.icon` | `React.ReactNode; default null; Leading icon, drawn one content step lighter than the label.` |
| `props.chevron` | `boolean; default false; Adds a trailing chevron, for a button that opens a menu.` |
| `props.pressed` | `boolean; default null; Makes the button a toggle and sets its state; an on toggle takes a brand tint.` |
| `props.onPressedChange` | `(pressed: boolean) => void; default null; Called with the next state when a toggle is clicked.` |
| `props.iconOnly` | `boolean; default false; Hides the label visually and keeps it as the accessible name.` |
| `features` | `toggle`, `menu trigger`, `icon only`, `RTL` |
| `states` | `default`, `hover`, `pressed`, `on`, `disabled` |
| `tokens` | `--bh-bg-brand-subtle`, `--bh-border-brand-strong`, `--bh-border-width-default`, `--bh-button-sm-height`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-font-family`, `--bh-interactive-ghost-default`, `--bh-interactive-ghost-disabled`, `--bh-interactive-ghost-hover`, `--bh-interactive-ghost-pressed`, `--bh-press-scale-current`, `--bh-radius-lg-8`, `--bh-scale-press-icon`, `--bh-space-4xl-20`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-button-font-weight`, `--bh-text-button-sm-font-size`, `--bh-text-button-sm-letter-spacing`, `--bh-text-button-sm-line-height`, `--elevation-button-focus` |
<!-- registry-contract:end -->
