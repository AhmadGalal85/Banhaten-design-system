# Rolling Count

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

`RollingCount` shows tabular figures where each changed character rolls into place like an odometer: the old glyph slides out as the new one slides in, up when a digit grows and down when it shrinks, with 9 to 0 continuing upward. Task List uses it for its progress counter and Approval Card for its step badge and countdown seconds.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Numbers that change while the user watches, such as counters, timers, and progress counts
- KPI values that update live on a dashboard

### Avoid

- Numbers that load once and never change
- Long text or non-numeric labels
<!-- usage-guidance:end -->

## API

```tsx
import { RollingCount } from "@/components/ui/rolling-count"

<RollingCount value={`${done}/${total}`} aria-label={`${done} of ${total} done`} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | – | Text to show. Only the characters that change roll; a value that grows a digit keeps the existing glyphs in place. |
| `aria-label` | `string` | `value` | What assistive technology reads instead of the plain value. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Glyph order. Stays left-to-right by default so values like 2/5 keep their order inside RTL copy. |

Any other `span` prop passes through.

## Install

```bash
npx banhaten add rolling-count
```

## Examples

Primary registry example: `examples/rolling-count-demo.tsx`.

## Token Contract

Glyphs use tabular figures and inherit the surrounding type scale and color. Each roll runs on the `--bh-duration-slow` foundation duration with `--bh-easing-emphasized`, and a digit returns to plain text when its roll transition ends.

Covered source files: `components/rolling-count.tsx` and `components/rolling-count.css`.

## RTL Rules

- Digits keep left-to-right order inside RTL copy, so separators such as 2/5 stay in reading order.
- The counter isolates its bidi context so it never reorders surrounding Arabic text.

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

Assistive technology reads the plain value, or `aria-label` when given, from a visually hidden span; the rolling glyphs are hidden from it. Under `prefers-reduced-motion` the roll collapses to an instant change.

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
| `since` | `0.5.0` |
| `supportedExports` | `components/rolling-count.tsx: RollingCount` |
| `parts` | `RollingCount` |
| `registryDependencies` | None |
| `props.value` | `string; default null; Text to show; each changed character rolls up or down into place.` |
| `props.aria-label` | `string; default null; What assistive technology reads instead of the value, for example 2 of 5 done.` |
| `props.dir` | `"ltr" \| "rtl"; default "ltr"; Glyph order. Stays left-to-right by default so values like 2/5 keep their order inside RTL copy.` |
| `tokens` | `--bh-duration-slow`, `--bh-easing-emphasized` |
<!-- registry-contract:end -->
