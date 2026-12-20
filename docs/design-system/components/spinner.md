# Spinner

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Spinner is a compact loading indicator for buttons, inline feedback, status rows, and pending regions. `Spinner` is the simple steady loader, while `DynamicSpinner` uses the smoother variable-arc motion for moments that benefit from a more organic loading state.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Short waits inside a button, row, or small region
- Loading where the result's shape is not known yet

### Avoid

- Whole pages or lists with a known layout; use Skeleton
- Long tasks with known progress; use Progress
- AI work before the first token; use Thinking State
<!-- usage-guidance:end -->

## Usage

```tsx
import { DynamicSpinner, Spinner } from "@/components/ui/spinner"

export function LoadingLabel() {
  return (
    <span className="inline-flex items-center gap-2" role="status">
      <Spinner />
      Loading

      <DynamicSpinner />
      Syncing
    </span>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | Sets color, layout, or other SVG classes. |
| `style` | `React.CSSProperties` | - | Override `--bh-spinner-size` when a local size is needed. |

## Guidance

- Pair the decorative spinner with visible status text or a loading button label.
- Use `Spinner` for ordinary button and inline loading.
- Use `DynamicSpinner` when the loading state is prominent enough to benefit from variable arc motion.
- Keep sizing token-based by setting `--bh-spinner-size` rather than hardcoding SVG geometry.

## Install

```bash
npx banhaten add spinner
```

## Examples

Primary registry example: `examples/spinner-demo.tsx`.

Open the live component page or run `npx banhaten docs spinner` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/spinner.tsx`.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. No changelog entry is about this component yet; see the [changelog](../../../CHANGELOG.md) for changes across the system.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/spinner.tsx: DynamicSpinner, Spinner` |
| `parts` | `Spinner`, `DynamicSpinner` |
| `registryDependencies` | None |
| `features` | `steady arc rotation`, `dynamic arc length`, `slower continuous rotation`, `text color inheritance`, `CSS variable sizing` |
| `modes` | `steady`, `dynamic` |
| `tokens` | `--bh-opacity-25`, `--bh-spinner-duration-dynamic`, `--bh-spinner-duration-steady`, `--bh-spinner-easing`, `--bh-spinner-size`, `--bh-spinner-stroke-width` |
<!-- registry-contract:end -->
