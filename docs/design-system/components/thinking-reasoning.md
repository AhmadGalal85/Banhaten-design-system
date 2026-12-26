# Thinking Reasoning

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Thinking reasoning](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6781-106492).
<!-- component-status:end -->

`ThinkingReasoning` is an animated, collapsible reasoning block. While the agent thinks, a shimmering label sits above sentences that reveal in sequence and auto-scroll behind soft fades. Once the agent is done, the block folds into a "Thought for Ns" summary that unfolds the full, scrollable reasoning on demand.

The component is data-driven: append sentences to `steps` as they arrive and flip `status` to `done` when the model stops. Scripted timers belong in examples, not in the component.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Showing an agent's reasoning as it arrives, then folding it into a Thought for Ns summary
- Assistant replies where users may want to inspect how an answer was reached

### Avoid

- The final answer itself; use Streaming Text
- A simple working indicator; use Thinking State
<!-- usage-guidance:end -->

## API

```tsx
import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

<ThinkingReasoning
  duration={5}
  status={done ? "done" : "thinking"}
  steps={sentences}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `readonly string[]` | – | Reasoning sentences in arrival order. Each row clamps to two lines. |
| `status` | `"thinking" \| "done"` | `"thinking"` | Thinking keeps the block open and auto-scrolling; done folds it into the summary. |
| `duration` | `number` | measured | Seconds shown in the summary. Measured from the first thinking render when omitted; a block that mounts already done shows the verb alone. |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` | `false` | Controls whether the finished reasoning is unfolded. |
| `reserveSpace` | `boolean` | `false` | Keeps the block height stable while folding so content below does not jump. |
| `labels` | `Partial<ThinkingReasoningLabels>` | English | `thinking`, `thought`, and `duration(seconds)` copy. The finished summary also names the toggle. |

## Install

```bash
npx banhaten add thinking-reasoning
```

## Examples

Primary registry example: `examples/thinking-reasoning-demo.tsx`.

## Token Contract

Width and the capped viewport come from `--bh-thinking-reasoning-width`, `--bh-thinking-reasoning-max-height`, and `--bh-thinking-reasoning-fade`. Sentences use the `body-xs` scale, the header uses `body-xs-medium`, and colors resolve through `--bh-content-subtle` for the verb and sentences and `--bh-content-muted` for the duration and chevron. Motion uses the `--bh-duration-*` foundation tokens with `--bh-easing-emphasized`.

Covered source files: `components/thinking-reasoning.tsx`, `components/thinking-reasoning.css`, and the `shimmer-text` registry dependency.

## RTL Rules

- The block inherits document direction; the header, chevron, and sentence text use logical alignment.
- Auto-scroll, fades, and the fold are vertical and therefore direction-neutral.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 7 tests | `playground/src/test/ai/thinking-reasoning.test.tsx` (7) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The header is a Radix Collapsible trigger with `aria-expanded` and `aria-controls`, and folded reasoning unmounts after its closing animation. It is disabled while thinking, when there is nothing to toggle, and once done becomes the summary toggle, named by the summary it shows, such as "Thought for 5s". The live label announces the thinking state politely. When unfolded, the reasoning viewport is keyboard scrollable. The reveal, fade, and fold animations collapse to instant changes under `prefers-reduced-motion`.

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
| `supportedExports` | `components/thinking-reasoning.tsx: ThinkingReasoning` |
| `parts` | `ThinkingReasoning` |
| `registryDependencies` | `shimmer-text` |
| `props.steps` | `readonly string[]; default null; Reasoning sentences in arrival order; append to stream new ones.` |
| `props.status` | `"thinking" \| "done"; default "thinking"; Thinking keeps the block open and auto-scrolling; done folds it into the summary.` |
| `props.duration` | `number; default "measured"; Seconds shown in the summary; measured from mount when omitted.` |
| `props.open` | `boolean; default "false"; Controls whether the finished reasoning is unfolded.` |
| `props.reserveSpace` | `boolean; default "false"; Keeps the block height stable while folding so content below does not jump.` |
| `props.labels` | `Partial<ThinkingReasoningLabels>; default "English"; Localized thinking, thought, and duration copy; the finished summary also names the toggle.` |
| `states` | `thinking`, `done`, `open`, `closed` |
| `tokens` | `--bh-border-focus`, `--bh-border-width-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-moderate`, `--bh-duration-slow`, `--bh-duration-slower`, `--bh-duration-state`, `--bh-easing-emphasized`, `--bh-easing-standard`, `--bh-font-family`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-sm-4`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-thinking-reasoning-fade`, `--bh-thinking-reasoning-max-height`, `--bh-thinking-reasoning-width`, `--elevation-component-focus-outline-halo`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
