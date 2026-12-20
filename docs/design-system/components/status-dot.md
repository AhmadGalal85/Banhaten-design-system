# Status Dot

<!-- component-status:start -->
> **Beta** component, not released yet. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-9550), main components [Dot](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=188-64133).
<!-- component-status:end -->

`StatusDot` is a small colored dot before a label that says the status, such as Online or Paused. The dot sits centered in a 16, 20 or 24px slot, so a list that mixes dots and icons lines up. It matches the Dot component on the Assets page of the Figma library.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A status before its label in a list, table cell, or menu row, such as Online or Paused
- A legend key in a chart or a stats card

### Avoid

- The only signal of a status; always say the status in text
- A status on an avatar; use Avatar's status
- A status that needs a background; use Badge with a dot
<!-- usage-guidance:end -->

## API

```tsx
import { StatusDot } from "@/components/ui/status-dot"

<span className="flex items-center gap-[var(--bh-space-sm-6)]">
  <StatusDot color="success" size="md" />
  Online
</span>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `"success" \| "blue" \| "warning" \| "danger" \| "sky" \| "gray" \| "purple" \| "rose" \| "pink" \| "golden"` | `"success"` | Dot fill. |
| `size` | `"sm" \| "md" \| "lg"` | `"sm"` | 6, 8 or 10px dots in 16, 20 or 24px slots. |

## Install

Preview only. Installation will be available after the first npm release.

## Examples

Primary registry example: `examples/status-dot-demo.tsx`.

## Token Contract

Fills come from the status and accent backgrounds: `--bh-bg-success-default`, `--bh-bg-warning-default`, `--bh-bg-danger-default`, `--bh-bg-neutral-medium` (gray), `--bh-bg-accent-sky-default`, and `--bh-bg-accent-{blue,purple,rose,fuchsia,golden}-default`. Slots are `--bh-space-3xl-16`, `--bh-space-4xl-20` and `--bh-space-5xl-24`; dots are `--bh-space-sm-6`, `--bh-space-md-8` and `--bh-space-lg-10`, fully round.

Covered source files: `components/status-dot.tsx`.

## RTL Rules

- The dot is symmetric and sits at the start of its label in either direction.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/status-dot.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The dot is always `aria-hidden`. Say the status in the label beside it; the color only backs the words up.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Added:** `StatusDot` (beta): a 6, 8 or 10px status dot centered in a 16, 20 or 24px slot (`size` `sm`, `md`, `lg`) so it lines up with icons, in ten `color`s from the status and accent backgrounds. It is always decorative; the label beside it says the status. It matches the Dot component on the Figma Assets page.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `unreleased` |
| `supportedExports` | `components/status-dot.tsx: StatusDot, statusDotVariants` |
| `parts` | `StatusDot` |
| `registryDependencies` | None |
| `props.color` | `"success" \| "blue" \| "warning" \| "danger" \| "sky" \| "gray" \| "purple" \| "rose" \| "pink" \| "golden"; default "success"; The dot's fill, from the status and accent backgrounds.` |
| `props.size` | `"sm" \| "md" \| "lg"; default "sm"; 6, 8, or 10px dots in 16, 20, or 24px slots, to sit beside 16, 20, or 24px icons.` |
| `colors` | `success`, `blue`, `warning`, `danger`, `sky`, `gray`, `purple`, `rose`, `pink`, `golden` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-bg-accent-blue-default`, `--bh-bg-accent-fuchsia-default`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-purple-default`, `--bh-bg-accent-rose-default`, `--bh-bg-accent-sky-default`, `--bh-bg-danger-default`, `--bh-bg-neutral-medium`, `--bh-bg-success-default`, `--bh-bg-warning-default`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6` |
<!-- registry-contract:end -->
