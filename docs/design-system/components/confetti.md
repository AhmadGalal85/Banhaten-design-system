# Confetti

<!-- component-status:start -->
> **Beta** component, not released yet. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=8357-3110), main components [Confetti](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=8357-3245).
<!-- component-status:end -->

`Confetti` plays a single burst of paper and streamers. Place it inside a positioned parent with a height or minimum height. The canvas fills that space without moving the content or blocking clicks.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Celebrating a milestone such as finishing a course or reaching a goal
- A short burst alongside a visible confirmation that the user can read after the motion ends

### Avoid

- Routine actions such as every save or checkbox change
- The only indication that an action succeeded
<!-- usage-guidance:end -->

## Install

Preview only. Installation will be available after the first npm release.

## API

```tsx
import { Confetti } from "@/components/ui/confetti"

<div className="relative grid min-h-[var(--bh-space-16xl-256)] place-items-center">
  <p>Goal reached!</p>
  <Confetti intensity="xl" />
</div>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `burst` | `number` | `1` | Plays once on mount. Start at `0` to wait, increment to replay and reset to `0` to clear. |
| `intensity` | `ConfettiIntensity` | `"md"` | Choose `sm`, `md`, `lg` or `xl`. Higher presets launch more pieces and streamers with more force. |
| `origin` | `ConfettiOrigin` | `"sides"` | Launch from `sides`, `center`, `start` or `end`. |
| `colors` | `readonly string[]` | Banhaten palette | CSS colors or bare custom property names. |
| `pieces` | `number` | Preset | Confetti count from 0 to 2,000. |
| `streamers` | `number` | Preset | Streamer count from 0 to 60. |
| `scale` | `number` | `1` | Size multiplier from 0.5 to 2. |
| `power` | `number` | `1` | Launch strength multiplier from 0.5 to 1.5. |
| `spread` | `number` | `1` | Launch spread multiplier from 0.5 to 1.5. |
| `fallSpeed` | `number` | `1` | Fall speed multiplier from 0.5 to 2. |
| `progress` | `number` | Automatic | Hold a frame from 0 to 1 or change the value to scrub through the burst. |
| `className` | `string` | None | Additional canvas classes. |
| `style` | `React.CSSProperties` | None | Inline canvas styles. |
| `dir` | `"ltr" \| "rtl"` | Inherited | Reading direction for one-sided launches. |

The module also exports the types `ConfettiProps`, `ConfettiIntensity` and `ConfettiOrigin`.

## Examples

For a course completion screen, start with `burst` at zero. Increment it when the user finishes the course, then let them replay the effect. The full example in `examples/confetti-demo.tsx` uses [Button](./button.md) as the trigger.

```tsx
const [burst, setBurst] = React.useState(0)

return (
  <div className="relative grid min-h-[var(--bh-space-16xl-256)] place-content-center">
    <p role="status">{burst ? "Course complete!" : "All lessons finished"}</p>
    <Button type="button" onClick={() => setBurst((value) => value + 1)}>
      {burst ? "Celebrate again" : "Finish course"}
    </Button>
    <Confetti burst={burst} intensity="lg" />
  </div>
)
```

To preview a custom palette, hold a frame with `progress`. Omit that prop to play the burst automatically.

```tsx
<Confetti origin="center" colors={["--bh-rose-400", "--bh-sky-500"]} progress={0.35} />
```

## Token Contract

The default palette uses Banhaten color tokens. Pass bare custom property names in `colors` to pick up values from the surrounding theme.

## RTL Rules

`start` launches from the left in LTR and the right in RTL. `end` launches from the opposite edge. The `center` and `sides` origins stay the same.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/confetti.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The canvas is decorative, hidden from assistive technology and transparent to pointer input. The effect is suppressed when the user requests reduced motion. Keep a visible success message and use a status region to announce changes after an action.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Added:** `Confetti` (beta) celebrates a milestone with a single burst. Choose `sm`, `md`, `lg` or `xl`, then adjust the launch point, colors, counts and motion. Increment `burst` to replay or set `progress` to hold a frame. The effect respects reduced motion and mirrors start and end in RTL.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `unreleased` |
| `supportedExports` | `components/confetti.tsx: Confetti` |
| `parts` | `Confetti` |
| `registryDependencies` | None |
| `props.burst` | `number; default 1; Plays once on mount. Start at 0 to wait for an action, increment to replay and set to 0 to clear.` |
| `props.intensity` | `"sm" \| "md" \| "lg" \| "xl"; default "md"; Higher presets launch more pieces and streamers with more force.` |
| `props.origin` | `"sides" \| "center" \| "start" \| "end"; default "sides"; Launch from both sides, the center or one edge in the reading direction.` |
| `props.colors` | `readonly string[]; default null; Replaces the multicolor Banhaten palette with CSS colors or bare custom property names such as --bh-rose-400.` |
| `props.pieces` | `number; default null; Overrides the preset's confetti count, from 0 to 2000.` |
| `props.streamers` | `number; default null; Overrides the preset's streamer count, from 0 to 60.` |
| `props.scale` | `number; default 1; Size multiplier from 0.5 to 2.` |
| `props.power` | `number; default 1; Launch strength multiplier from 0.5 to 1.5.` |
| `props.spread` | `number; default 1; Launch spread multiplier from 0.5 to 1.5.` |
| `props.fallSpeed` | `number; default 1; Fall speed multiplier from 0.5 to 2.` |
| `props.progress` | `number; default null; Holds a frame from 0 to 1. Change the value to scrub or omit it for automatic playback.` |
| `props.className` | `string; default null; Additional classes for the canvas.` |
| `props.style` | `React.CSSProperties; default null; Inline styles for the canvas.` |
| `props.dir` | `"ltr" \| "rtl"; default null; Overrides the inherited reading direction for start and end launches.` |
| `features` | `replayable bursts`, `custom colors and particle counts`, `controlled playback progress`, `reduced motion support` |
| `modes` | `sm`, `md`, `lg`, `xl` |
| `tokens` | `--bh-aqua-400`, `--bh-base-white`, `--bh-golden-300`, `--bh-orange-400`, `--bh-rose-300`, `--bh-rose-400`, `--bh-rose-500`, `--bh-sky-400`, `--bh-slate-300`, `--bh-space-md-8`, `--bh-violet-400` |
<!-- registry-contract:end -->
