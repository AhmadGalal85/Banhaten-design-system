# Shimmer Text

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

`ShimmerText` is text with a soft brightness valley sweeping through it, for labels of work in progress such as a sync that is running or a file being read. The AI conversation components share it: the Thinking State label, the Thinking Reasoning header, the active Task List row, and the Agent Input while it enhances a prompt all use it, so they move the same way.

Use it to mark a moving part inside ordinary copy. It is presentational; announce progress through your own semantics or through Thinking State.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Labels of work in progress, such as Syncing, Reading file, or Thinking
- Building custom AI or background status surfaces that should move like the rest of the system

### Avoid

- Static labels or long paragraphs
- Agent status before the first token; use Thinking State
- Loading placeholders for layout; use Skeleton
<!-- usage-guidance:end -->

## API

```tsx
import { ShimmerText } from "@/components/ui/shimmer-text"

<p>
  Searching the workspace for <ShimmerText tone="default">nile-shipping-oct.pdf</ShimmerText>
</p>

<ShimmerText>Reading 12 invoices</ShimmerText>
<ShimmerText animated={false}>Read 12 invoices</ShimmerText>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animated` | `boolean` | `true` | Runs the brightness sweep. Set false to keep the same colors without motion. |
| `tone` | `"subtle" \| "default"` | `"subtle"` | `subtle` reads as secondary copy; `default` matches primary text. |

Any other `span` prop passes through. The `data-slot="shimmer-text"` attribute is what the styles key on, so it cannot be overridden; wrap the primitive when you need your own hook.

## Install

```bash
npx banhaten add shimmer-text
```

## Examples

Primary registry example: `examples/shimmer-text-demo.tsx`.

## Token Contract

The shimmer is built from existing content tokens: the base color is `--bh-content-subtle` (or `--bh-content-default` for the `default` tone) and the passing valley is `--bh-content-disabled` (or `--bh-content-subtle`). The sweep runs on `--bh-shimmer-text-duration` with the `--bh-easing-standard` foundation easing. Text size and weight are inherited.

Covered source files: `components/shimmer-text.tsx` and `components/shimmer-text.css`.

## RTL Rules

- The text inherits document direction.
- The shine sweeps from the reading start to the reading end, so RTL text uses mirrored keyframes automatically.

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

The glyphs stay real text, so screen readers read them normally. The shimmer is purely decorative: under `prefers-reduced-motion` it renders as static text in the base color with no gradient, and the resting color keeps the base text contrast.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.5.0 (2026-10-16)

- **Added:** `ShimmerText` for labels of work in progress and `RollingCount` for counts that roll each changed digit into place, general-purpose components the AI conversation components build on, each with registry metadata, documentation, examples, playground pages, and tests.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.5.0` |
| `supportedExports` | `components/shimmer-text.tsx: ShimmerText` |
| `parts` | `ShimmerText` |
| `registryDependencies` | None |
| `props.animated` | `boolean; default "true"; Runs the brightness sweep; set false to keep the same colors without motion.` |
| `props.tone` | `"subtle" \| "default"; default "subtle"; Secondary or primary text color pair for the sweep.` |
| `tokens` | `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-easing-standard`, `--bh-shimmer-text-duration` |
| `tones` | `subtle`, `default` |
<!-- registry-contract:end -->
