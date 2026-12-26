# Context Meter

<!-- component-status:start -->
> **Beta** component, available since 0.14.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Context meter](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7909-6486).
<!-- component-status:end -->

`ContextMeter` is a small ring that shows how full the chat context is. It is brand colored under 70%, warning from 70%, and danger from 90%. Hovering or focusing the ring states the number in a tooltip, and `showValue` adds the percentage beside the ring, for places with room.

It is a meter by default. Give it an `onClick`, or use it as the child of a Popover trigger, and it renders as a button, for example to open a [Context Window](./context-window.md).

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Showing how full a chat's context is, in the toolbar of Agent Input
- Opening a Context Window with the breakdown

### Avoid

- Progress of a task or an upload; use Progress or Spinner
- Plan limits that reset on a date; use Usage Card
<!-- usage-guidance:end -->

## API

```tsx
import { ContextMeter } from "@/components/ui/context-meter"

<ContextMeter value={42} />

<ContextMeter showValue value={72} />

<Popover>
  <PopoverTrigger asChild>
    <ContextMeter value={96} />
  </PopoverTrigger>
  <PopoverContent size="auto">
    <ContextWindow surface="plain" total={200000} used={192000} />
  </PopoverContent>
</Popover>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | – | Share of the context in use, from 0 to 100. Values outside the range are clamped. |
| `showValue` | `boolean` | `false` | Shows the rounded percentage next to the ring. |
| `tooltip` | `React.ReactNode` | the accessible name | Text shown on hover and focus. Left out, it shows whenever the percentage is not visible. `true` always shows the name, `false` turns it off, and any other node replaces it. |
| `warningAt` | `number` | `70` | From this value the ring turns warning. |
| `dangerAt` | `number` | `90` | From this value the ring turns danger. |
| `label` | `(percent: number) => string` | English | Accessible name, for example "42% of context used". |
| `onClick` | `React.MouseEventHandler` | – | Makes the meter a button. |
| `disabled` | `boolean` | `false` | Disables the button form. |

Color alone does not carry the level: a ring without a percentage states the number in its tooltip, and you should tell the person in words when the chat is almost full, for example with an Agent Input notice. Do not wrap the meter in a Tooltip of your own; set `tooltip` instead.

## Install

```bash
npx banhaten add context-meter
```

## Examples

Primary registry example: `examples/context-meter-demo.tsx`.

## Token Contract

The ring is 18px inside a `--bh-button-sm-height` square, so it lines up with the icon buttons beside it. The track uses `--bh-border-default`; the value uses `--bh-content-brand-default`, `--bh-content-warning-default`, or `--bh-content-danger-default`. The percentage uses the `body-xs-medium` scale in `--bh-content-subtle`. The button form uses the ghost interactive tokens, and both forms use the Button focus halo. The tooltip is the small dark Tooltip, pointing down at the ring.

Covered source files: `components/context-meter.tsx`, `components/context-meter.css`, and the `tooltip` registry dependency.

## RTL Rules

- The ring starts at 12 o'clock and fills clockwise in left to right, counter-clockwise in right to left.
- The percentage sits after the ring in the reading direction.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 9 tests | `playground/src/test/ai/context-meter.test.tsx` (9) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Without a click handler it is a `span` with `role="meter"`, `aria-valuenow`, and a name built by `label`. With one it is a `button` with the same name. While it has a tooltip the meter is in the tab order, so the tooltip opens on focus as well as on hover; the default tooltip repeats the name, so it is not added again as a description. As a Popover trigger the tooltip stays closed while the panel is open. The ring and the visible percentage are hidden from assistive technology, since the name already states the value. The level is also in the name's number, never in color alone.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `ContextMeter` (beta): an 18px ring that shows how full the chat context is, brand under 70%, warning from 70% and danger from 90% (`warningAt`, `dangerAt`). Hovering or focusing it states the number in a tooltip (`tooltip` replaces the text or turns it off). `showValue` adds the percentage. It is a `meter` by default and renders as a button when it gets an `onClick`, for example as a Popover trigger.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `0.14.0` |
| `supportedExports` | `components/context-meter.tsx: ContextMeter` |
| `parts` | `ContextMeter` |
| `registryDependencies` | `tooltip` |
| `props.value` | `number; default null; Share of the context in use, from 0 to 100.` |
| `props.showValue` | `boolean; default false; Shows the percentage next to the ring.` |
| `props.tooltip` | `React.ReactNode; default "the accessible name, unless showValue is set"; Text shown on hover and focus; true always shows the name, false turns it off.` |
| `props.warningAt` | `number; default "70"; From this value the ring turns warning.` |
| `props.dangerAt` | `number; default "90"; From this value the ring turns danger.` |
| `props.label` | `(percent: number) => string; default "English"; Accessible name, built from the rounded percentage.` |
| `props.onClick` | `React.MouseEventHandler<HTMLElement>; default null; Makes the meter a button, for example the trigger of a Popover holding a Context Window.` |
| `features` | `meter semantics`, `tooltip`, `button when clicked`, `RTL` |
| `states` | `low`, `medium`, `high` |
| `tokens` | `--bh-border-brand-strong`, `--bh-border-default`, `--bh-border-width-default`, `--bh-button-sm-height`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-content-warning-default`, `--bh-duration-default`, `--bh-duration-slow`, `--bh-duration-state`, `--bh-easing-emphasized`, `--bh-easing-standard`, `--bh-font-family`, `--bh-interactive-ghost-hover`, `--bh-interactive-ghost-pressed`, `--bh-radius-lg-8`, `--bh-space-3xl-16`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--elevation-button-focus` |
<!-- registry-contract:end -->
