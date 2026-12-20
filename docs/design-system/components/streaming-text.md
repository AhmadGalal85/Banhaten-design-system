# Streaming Text

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Streaming text](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6781-106422).
<!-- component-status:end -->

`StreamingText` shows a response arriving token by token. A slim caret trails the text: solid while `streaming`, then a slow blink once the response is complete.

The component renders only what it is given. When your transport streams tokens, pass the text so far and keep `streaming` on until the response ends. To reveal a finished response locally, run it through `useTypewriter`, which returns the revealed part and whether it is still typing.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- An assistant's reply arriving token by token with a caret
- Revealing finished text locally with the useTypewriter hook

### Avoid

- Static content that is already complete when the page loads
- Reasoning traces; use Thinking Reasoning
<!-- usage-guidance:end -->

## API

```tsx
import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

<StreamingText streaming={isStreaming} text={partial} />

const typed = useTypewriter(response)
<StreamingText streaming={typed.typing} text={typed.text} />
```

### StreamingText

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | – | The text that has arrived so far. |
| `streaming` | `boolean` | `false` | More text is on its way: the caret stays solid and the root sets `aria-busy`. |
| `caret` | `boolean` | `true` | Shows the caret after the text. |
| `as` | `"p" \| "div" \| "span"` | `"p"` | Rendered element. The ref is typed as `HTMLElement` for all three. |

### useTypewriter

`useTypewriter(text, options)` returns `{ text, typing }`: the revealed part of `text` and whether more is still to come.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `speed` | `number` | `220` | Characters revealed per second. |
| `onComplete` | `() => void` | – | Called once each time the reveal reaches the end of a text, including an empty one. |

Text that grows continues from what is already revealed, and different text starts over; the returned text is always a prefix of the current one. To replay a reveal, remount the component that calls the hook, for example with a `key`.

## Install

```bash
npx banhaten add streaming-text
```

## Examples

Primary registry example: `examples/streaming-text-demo.tsx`.

## Token Contract

Prose uses the `body-sm-regular` scale in `--bh-content-default`. The caret is `--bh-streaming-text-caret-width` wide (aliasing `--bh-space-xxs-2`), one em tall, rounded with `--bh-radius-full`, offset by `--bh-space-xxs-2`, and blinks on `--bh-streaming-text-caret-duration`.

Covered source files: `components/streaming-text.tsx` and `components/streaming-text.css`.

## RTL Rules

- Text inherits document direction.
- The caret follows the text through a logical start margin, so it trails Arabic text at its end edge.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/ai/streaming-text.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The root exposes `aria-busy` while streaming and `data-state` for styling. The caret is decorative and hidden from assistive technology. Under `prefers-reduced-motion`, `useTypewriter` reveals the whole text at once and the caret does not blink.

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
| `supportedExports` | `components/streaming-text.tsx: StreamingText, useTypewriter` |
| `parts` | `StreamingText` |
| `registryDependencies` | None |
| `props.text` | `string; default null; The text that has arrived so far.` |
| `props.streaming` | `boolean; default "false"; True while more text is on its way; keeps the caret solid and sets aria-busy.` |
| `props.caret` | `boolean; default "true"; Shows the caret after the visible text.` |
| `props.as` | `"p" \| "div" \| "span"; default "p"; Rendered element; the ref is an HTMLElement for all three.` |
| `props.speed` | `number; default "220"; useTypewriter option: characters revealed per second.` |
| `features` | `caller-driven streaming`, `local typewriter reveal`, `reduced motion`, `RTL` |
| `states` | `streaming`, `complete` |
| `tokens` | `--bh-content-default`, `--bh-font-family`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-full`, `--bh-space-xxs-2`, `--bh-streaming-text-caret-duration`, `--bh-streaming-text-caret-width`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height` |
<!-- registry-contract:end -->
