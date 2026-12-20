# Context Window

<!-- component-status:start -->
> **Beta** component, available since 0.14.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Context window](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7914-6305).
<!-- component-status:end -->

`ContextWindow` is the detail behind a [Context Meter](./context-meter.md). It shows how full the chat context is, a stacked bar and a legend of what fills it, a note on when the chat compacts, and the actions a person can take.

It draws its own raised card by default. Inside a Popover, set `surface="plain"` so the Popover supplies the surface.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Explaining what fills a chat's context when the person opens the Context Meter
- Offering a way out, such as compacting or starting a new chat

### Avoid

- Plan limits that reset on a date; use Usage Card
- A single progress value; use Progress
<!-- usage-guidance:end -->

## API

```tsx
import { ContextWindow } from "@/components/ui/context-window"

<ContextWindow
  actions={
    <>
      <Button size="sm" variant="secondary">Compact now</Button>
      <Button size="sm" variant="ghost">New chat</Button>
    </>
  }
  note="Compacts on its own at 90%. Older turns become a short summary."
  segments={[
    { id: "system", label: "System and instructions", value: 6000, valueLabel: "6k" },
    { id: "tools", label: "Tools", value: 12000, valueLabel: "12k" },
    { id: "files", label: "Files", value: 18000, valueLabel: "18k" },
    { id: "messages", label: "Messages", value: 48000, valueLabel: "48k" },
  ]}
  summary="84k of 200k tokens used in this chat"
  total={200000}
  used={84000}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `used` / `total` | `number` | – | How much of the context is in use and how large it is. The header shows the rounded percentage. |
| `segments` | `readonly ContextWindowSegment[]` | – | What fills the context: `id`, `label`, `value` in the unit of `total`, and an optional `valueLabel` and `tone`. Without segments the bar shows `used` as one fill and the legend is left out. |
| `title` | `React.ReactNode` | `"Context window"` | Heading. |
| `summary` | `React.ReactNode` | – | One line under the heading. |
| `note` | `React.ReactNode` | – | Small print under a hairline, above the actions. |
| `actions` | `React.ReactNode` | – | Buttons at the bottom. |
| `surface` | `"card" \| "plain"` | `"card"` | `plain` removes the card for use inside a Popover. |
| `labels` | `Partial<ContextWindowLabels>` | English | `bar(percent)`, the accessible name of the bar. |

Segment tones are `brand`, `purple`, `sky`, `amber`, `green`, `golden`, `red`, and `neutral`. Segments without one take purple, sky, amber, brand, green, golden, in that order. Keep `red` and `amber` for meaning, not for a category.

## Install

```bash
npx banhaten add context-window
```

## Examples

Primary registry example: `examples/context-window-demo.tsx`.

## Token Contract

The card uses `--bh-bg-raised`, `--bh-radius-2xl-12`, `--elevation-04`, and `--bh-space-3xl-16` padding, with `--bh-space-xl-12` between blocks and a width of `--bh-space-18xl-320`. Text uses the `body-xs` scale; the heading uses `body-sm-semibold` and the note `body-2xs`. The bar is `--bh-space-xs-4` tall on `--bh-bg-neutral-soft`; segments and legend dots use `--bh-interactive-indicator-default` or the accent background tokens (`--bh-bg-accent-purple-default`, `--bh-bg-accent-sky-default`, `--bh-bg-accent-amber-default`, `--bh-bg-accent-golden-default`, `--bh-bg-success-default`, `--bh-bg-danger-default`, `--bh-bg-neutral-default`).

Covered source files: `components/context-window.tsx` and `components/context-window.css`.

## RTL Rules

- The bar fills from the reading start, in segment order.
- Legend labels start each row and values end it.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 3 tests | `playground/src/test/ai/context-window.test.tsx` (3) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The card is a `group` named by its heading. The bar is an image with a name such as "42% of context used". The breakdown is a description list, so each category is read with its value, and the colored dots are decorative. Actions are ordinary Buttons that you pass in.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `ContextWindow` (beta): the detail behind a Context Meter, with the percentage, a stacked bar and legend of `segments`, a `note`, and `actions`. `surface="plain"` drops its card for use inside a Popover.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `0.14.0` |
| `supportedExports` | `components/context-window.tsx: ContextWindow` |
| `parts` | `ContextWindow` |
| `registryDependencies` | None |
| `props.used` | `number; default null; How much of the context is in use.` |
| `props.total` | `number; default null; Size of the whole context, in the same unit as used.` |
| `props.segments` | `readonly ContextWindowSegment[]; default null; What fills the context: id, label, value, and an optional valueLabel and tone.` |
| `props.summary` | `React.ReactNode; default null; One line under the title, such as 84k of 200k tokens used in this chat.` |
| `props.note` | `React.ReactNode; default null; Small print above the actions, such as when the chat compacts on its own.` |
| `props.actions` | `React.ReactNode; default null; Buttons under the note, such as Compact now and New chat.` |
| `props.surface` | `"card" \| "plain"; default "card"; card draws its own raised surface; plain leaves it to a Popover.` |
| `props.labels` | `Partial<ContextWindowLabels>; default "English"; Accessible name of the bar.` |
| `features` | `stacked bar`, `legend`, `RTL` |
| `tokens` | `--bh-bg-accent-amber-default`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-purple-default`, `--bh-bg-accent-sky-default`, `--bh-bg-danger-default`, `--bh-bg-neutral-default`, `--bh-bg-neutral-soft`, `--bh-bg-raised`, `--bh-bg-success-default`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-font-family`, `--bh-interactive-indicator-default`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-space-18xl-320`, `--bh-space-3xl-16`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxxs-1`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-semibold-font-size`, `--bh-text-body-sm-semibold-font-weight`, `--bh-text-body-sm-semibold-letter-spacing`, `--bh-text-body-sm-semibold-line-height`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--elevation-04`, `--elevation-04-ring`, `--elevation-04-shadow` |
| `variants` | `card`, `plain` |
<!-- registry-contract:end -->
