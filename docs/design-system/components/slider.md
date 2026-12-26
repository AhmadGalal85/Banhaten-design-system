# Slider

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=204-35067), main components [Single node slider](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=204-35435), [Double node slider](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=204-35796), [Stepped slider](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6683-3632), [Scrubber](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6683-4113).
<!-- component-status:end -->

Slider is an accessible value and range control built on Radix Slider. It matches the Figma single-node and double-node slider sets, including text and tooltip indicators above or below the thumb, RTL, tick marks, disabled state, and vertical orientation.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Choosing an approximate value or range on a continuous scale, such as a price range or volume
- Fixed steps users drag between through SteppedSlider, and compact media scrubbing through Scrubber

### Avoid

- Exact values users need to type; use Input with type number
- Showing progress that users do not control; use Progress
- Small sets of named options; use Segmented Control
<!-- usage-guidance:end -->

## API

```tsx
<Slider aria-label="Investment amount" defaultValue={[45]} />

<Slider
  aria-label="Savings range"
  ariaLabels={["Minimum savings", "Maximum savings"]}
  defaultValue={[25, 72]}
  indicator="lower-text"
  minStepsBetweenThumbs={4}
/>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `sm`, `default`, `lg` |
| `tone` | `brand`, `neutral`, `success`, `warning`, `danger` |
| `indicator` | `none`, `lower-text`, `upper-text`, `lower-tooltip`, `upper-tooltip` |
| `orientation` | `horizontal`, `vertical` |

Clicks, arrow keys and wide steps glide the thumb to the new value; drags on fine steps follow the pointer. Pulling past an end stretches the bar by up to 12px, and it settles back on release. `SteppedSlider` moves the same way. Reduced motion turns both off.

Use `showTicks` and `tickCount` for dotted track markers. Tooltip indicators are 28px high (6px/8px padding, 12/16 medium text); their forced-colors outline sits inside that box. Use `indicator` for Figma text/tooltip markers, `thumbLabel` or `thumbLabels` to customize marker text, and `ariaValueText` for assistive value formatting.

## Stepped slider

`SteppedSlider` picks one of a fixed set of steps, such as an effort level. It matches the Stepped slider set in the Slider page of the Figma library: a 256px track (`--bh-width-3xs-256`), 24px tall, with a mark for each step and a white notch thumb.

```tsx
const sugarLabels = ["No sugar", "A little sugar", "Medium sugar", "Sweet", "Extra sweet"]

<SteppedSlider
  aria-label="Sugar level"
  ariaValueText={(step) => sugarLabels[step - 1]}
  defaultValue={3}
  endLabel="Sweet"
  markerStep={2}
  startLabel="Plain"
  steps={5}
/>
```

| Prop | Values |
| --- | --- |
| `steps` | Number of steps, at least 2. The Figma set covers 3 to 6. |
| `value`, `defaultValue` | The current step, from 1 to `steps`. |
| `onValueChange`, `onValueCommit` | Called with the step number. |
| `markerStep` | Draws that step's mark as a dash, for a default or recommended step. |
| `startLabel`, `endLabel` | Labels above the track at each end. They are visual only; name the control with `aria-label`. |
| `showGrip` | Shows a dot on the thumb. |
| `ariaValueText` | Text announced for the current step, as a string or `(step, steps) => string`. |
| `disabled` | Dims the whole control to 50% and removes the thumb shadow. |

The fill runs from the start of the track to the far edge of the thumb, so the first step fills the thumb's width and the last step fills the track. The thumb shows the system focus color as a 2px inner ring.

## Scrubber

`Scrubber` adjusts one value in place, such as brightness or volume. The label and the value sit inside the bar, the fill grows from the start, and a thin handle sits just inside the end of the fill:

- The handle is faint at rest and gets stronger on hover and press. It passes behind the label and value, fading as it gets close, so the text stays readable. The fill never gets shorter than the handle needs, so the handle shows at the minimum too.
- Pressing grabs the handle where it is: the value does not move until you drag, and then it moves by the distance you drag. A click (not a drag) moves to the pointer, to the nearest step or, with more than 10 steps, the nearest 10%.
- Ticks mark the values ahead of the fill: one per step when there are 10 steps or fewer, otherwise one every 10%. The ones already passed show while the bar is pressed or focused. Ticks fade near the text.
- While pressed, the fill grows 2px past the bar on every side.
- The value can be typed. Hover it until it underlines and click it, or press Enter on the focused bar. Enter or leaving the field commits the number, rounded to the step and kept in range; Escape cancels.
- The fill glides to each new value in 200ms. When steps are narrower than 8px, a drag follows the pointer instead. Dragging past an end stretches the bar by up to 12px. Both are off with reduced motion.

It replaces Progress Slider, which is deprecated.

```tsx
<Scrubber defaultValue={50} label="Brightness" />
<Scrubber defaultValue={20} label="Tint amount" showTicks={false} tone="brand" />
<Scrubber defaultValue={65} label="Volume" tone="brand" size="sm" />
```

| Prop | Values |
| --- | --- |
| `size` | `md` (32px, the default), `sm` (28px) |
| `tone` | `neutral` (the default), `brand` |
| `label` | Text at the start of the bar. A string label also names the control; pass `aria-label` for any other label. |
| `value`, `defaultValue`, `min`, `max`, `step` | A single number. The range defaults to 0–100. |
| `formatValue` | `(value, min, max) => ReactNode` for the text at the end. Defaults to a whole percentage of the range. |
| `showValue`, `showHandle` | Hide the value text or the handle. Both default to `true`. |
| `showTicks` | Show the ticks. Defaults to `true`. |
| `editableValue` | Let people type the value. Defaults to `true`; it is off when `showValue` is `false` or the bar is disabled. |
| `valueInputLabel` | Accessible name of the value field. Defaults to the bar's name plus " value"; pass a translated name in other languages. |
| `onValueChange`, `onValueCommit`, `ariaValueText`, `disabled` | As on `Slider`, with a single number. |

States follow the Figma set. On hover the fill gets stronger, the text moves from `content/subtle` to `content/default`, and the handle gets darker. The handle stays 3×14px in every state. Disabled dims the bar to 50%. Keyboard focus draws the component focus ring around the bar. The pointer is a left-right resize cursor.

Both components resolve direction from `dir`, a `DirectionProvider`, or the nearest `dir` attribute, so in RTL the fill, the marks and the labels start on the right and the arrow keys follow the reading direction.

## Tokens

Slider consumes component aliases for track size, thumb size, tick geometry, thumb elevation, and semantic color roles. Tones map to semantic brand/status/accent tokens so color theme changes are inherited automatically.

## Install

```bash
npx banhaten add slider
```

## Examples

Primary registry example: `examples/slider-demo.tsx`.

Open the live component page or run `npx banhaten docs slider` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/slider.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `valueDirection`: Radix Slider handles direction and keyboard behavior through the inherited dir attribute.
- `spacing`: Uses logical thumb content spacing and tokenized track/thumb geometry.

<!-- keyboard:start -->
## Keyboard

Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.

| Keys | Action |
| --- | --- |
| `ArrowRight` or `ArrowUp` | Raises the value by one step. In RTL, use ArrowLeft, which follows the fill. |
| `ArrowLeft` or `ArrowDown` | Lowers the value by one step. In RTL, use ArrowRight. |
| `PageUp` or `PageDown` | Raises or lowers the value by ten steps. |
| `Shift+ArrowUp` or `Shift+ArrowDown` | Raises or lowers the value by ten steps; Shift with Left or Right works the same way. |
| `Home` or `End` | Sets the minimum or maximum value. |
| `Tab` | With two thumbs, moves focus from one thumb to the other. |
<!-- keyboard:end -->

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 4 tests | `playground/src/test/slider-direction.test.tsx` (1), `playground/src/test/sounds.test.tsx` (1), `playground/src/test/stepped-slider-scrubber.test.tsx` (2) |
| Roles, names and states | Tested, 10 tests | `playground/src/test/slider-direction.test.tsx` (1), `playground/src/test/sounds.test.tsx` (1), `playground/src/test/stepped-slider-scrubber.test.tsx` (8) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/slider-direction.test.tsx` (1), `playground/src/test/sounds.test.tsx` (1), `playground/src/test/stepped-slider-scrubber.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

This component relies on `@radix-ui/react-slider` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 13; the [changelog](../../../CHANGELOG.md) has the rest.

### Next release

- **Changed:** **Slider**: `Scrubber` has a new feel. Pressing grabs the handle without moving the value, and the drag moves it by the distance you drag; a click still goes to the pointer. The fill glides to each step in 200ms and grows 2px while pressed. The handle now shows at rest, just inside the end of the fill, and fades behind the label and value instead of splitting in two. Ticks ahead of the fill always show, and passed ticks show while pressed. Pulling past an end lengthens the whole bar by up to 12px, and the value moves with it (was 8px, and only the background). The side padding is 16px (was 10px).
- **Changed:** **Slider**: `Slider` and `SteppedSlider` glide on clicks, arrow keys and wide steps, and stretch when pulled past an end. New tokens: `--bh-slider-glide-duration` and `--bh-slider-glide-easing`.
- **Fixed:** **Slider**: dragging any slider after using its arrow keys no longer leaves the focus ring on when you let go.
- **Removed:** **Slider**: the `--bh-scrubber-handle-dodge-opacity`, `--bh-scrubber-handle-height-hover`, `--bh-scrubber-handle-height-active` and `--bh-scrubber-handle-width-active` tokens. The handle is 3×14px in every state; set `--bh-scrubber-handle-height` and `--bh-scrubber-handle-width` to change it.

### 0.15.0 (2026-12-20)

- **Changed:** `Scrubber` keeps the label and value readable by splitting the handle into two short marks above and below the text. They rejoin as the handle moves clear.

### 0.14.0 (2026-11-30)

- **Changed:** `Scrubber` works like the sliders in Josh Puckett's DialKit. The handle is hidden at rest and shows while the bar is hovered, focused or pressed (it stays visible on touch screens), and it fades to 10% and shortens when it runs into the label or the value. Ticks (1×8px, `--bh-scrubber-tick-*`) show while you interact: one per step up to 10 steps, otherwise one every 10%, and a click on a bar with more than 10 steps snaps to the nearest 10%. The value can be typed: hover it until it underlines and click, or press Enter on the bar; the new `editableValue` (default `true`) and `valueInputLabel` props control it. Clicks and arrow keys glide the fill (`--bh-scrubber-glide-duration`, `--bh-scrubber-glide-easing`), and dragging past an end stretches the bar by up to 8px; both are off with reduced motion. New `showTicks` prop (default `true`). The bar's background now sits on its track, so the root no longer clips its children.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/slider.tsx: Scrubber, Slider, SteppedSlider, scrubberVariants, sliderVariants` |
| `parts` | `Slider`, `SteppedSlider`, `Scrubber` |
| `registryDependencies` | None |
| `features` | `ticks`, `text indicators`, `tooltip indicators`, `vertical orientation`, `stepped slider`, `step marks`, `scrubber` |
| `indicators` | `none`, `lower-text`, `upper-text`, `lower-tooltip`, `upper-tooltip` |
| `sizes` | `sm`, `default`, `lg` |
| `states` | `default`, `disabled` |
| `tokens` | `--bh-bg-always-white`, `--bh-bg-danger-default`, `--bh-bg-default`, `--bh-bg-neutral-bold`, `--bh-bg-neutral-soft`, `--bh-bg-raised`, `--bh-bg-success-default`, `--bh-bg-warning-default`, `--bh-border-focus`, `--bh-border-width-strong`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-subtle`, `--bh-duration-fast`, `--bh-interactive-indicator-default`, `--bh-opacity-60`, `--bh-radius-full`, `--bh-radius-md-6`, `--bh-scrubber-bg`, `--bh-scrubber-brand-handle-bg`, `--bh-scrubber-brand-handle-bg-active`, `--bh-scrubber-brand-handle-bg-hover`, `--bh-scrubber-brand-indicator-bg`, `--bh-scrubber-brand-indicator-bg-hover`, `--bh-scrubber-content`, `--bh-scrubber-content-hover`, `--bh-scrubber-disabled-opacity`, `--bh-scrubber-fill-min`, `--bh-scrubber-glide-duration`, `--bh-scrubber-glide-easing`, `--bh-scrubber-handle-active-current`, `--bh-scrubber-handle-bg`, `--bh-scrubber-handle-bg-active`, `--bh-scrubber-handle-bg-hover`, `--bh-scrubber-handle-current`, `--bh-scrubber-handle-gap`, `--bh-scrubber-handle-height`, `--bh-scrubber-handle-hover-current`, `--bh-scrubber-handle-width`, `--bh-scrubber-height-md`, `--bh-scrubber-height-sm`, `--bh-scrubber-indicator-bg`, `--bh-scrubber-indicator-bg-hover`, `--bh-scrubber-indicator-current`, `--bh-scrubber-indicator-hover-current`, `--bh-scrubber-padding-x`, `--bh-scrubber-press-grow`, `--bh-scrubber-radius-current`, `--bh-scrubber-radius-md`, `--bh-scrubber-radius-sm`, `--bh-scrubber-tick-bg`, `--bh-scrubber-tick-height`, `--bh-scrubber-tick-width`, `--bh-scrubber-width`, `--bh-slider-glide-duration`, `--bh-slider-glide-easing`, `--bh-slider-indicator-gap`, `--bh-slider-indicator-text-space`, `--bh-slider-indicator-tooltip-space`, `--bh-slider-range-bg`, `--bh-slider-stretch-end`, `--bh-slider-stretch-start`, `--bh-slider-thumb-bg`, `--bh-slider-thumb-overhang`, `--bh-slider-thumb-radius`, `--bh-slider-thumb-ring-bg`, `--bh-slider-thumb-ring-width-current`, `--bh-slider-thumb-ring-width-lg`, `--bh-slider-thumb-ring-width-md`, `--bh-slider-thumb-ring-width-sm`, `--bh-slider-thumb-size-current`, `--bh-slider-thumb-size-lg`, `--bh-slider-thumb-size-md`, `--bh-slider-thumb-size-sm`, `--bh-slider-tick-bg`, `--bh-slider-tick-gap`, `--bh-slider-tick-size`, `--bh-slider-track-bg`, `--bh-slider-track-radius`, `--bh-slider-track-size-current`, `--bh-slider-track-size-lg`, `--bh-slider-track-size-md`, `--bh-slider-track-size-sm`, `--bh-slider-vertical-height`, `--bh-slider-width`, `--bh-space-6xl-32`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-stepped-slider-dash-bg`, `--bh-stepped-slider-dash-width`, `--bh-stepped-slider-disabled-opacity`, `--bh-stepped-slider-dot-bg`, `--bh-stepped-slider-dot-size`, `--bh-stepped-slider-gap`, `--bh-stepped-slider-grip-bg`, `--bh-stepped-slider-grip-size`, `--bh-stepped-slider-indicator-bg`, `--bh-stepped-slider-label-content`, `--bh-stepped-slider-mark-height`, `--bh-stepped-slider-mark-inset`, `--bh-stepped-slider-mark-width`, `--bh-stepped-slider-radius`, `--bh-stepped-slider-thumb-bg`, `--bh-stepped-slider-thumb-width`, `--bh-stepped-slider-track-bg`, `--bh-stepped-slider-track-height`, `--bh-stepped-slider-width`, `--bh-surface-ring`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-z-base`, `--bh-z-overlay`, `--bh-z-popover`, `--bh-z-raised`, `--elevation-component-focus-ring`, `--elevation-slider-thumb-ring`, `--elevation-slider-thumb-shadow`, `--elevation-slider-tooltip-ring`, `--elevation-slider-tooltip-shadow`, `--elevation-stepped-slider-thumb-ring`, `--elevation-stepped-slider-thumb-shadow` |
| `tones` | `brand`, `neutral`, `success`, `warning`, `danger` |
| `valueModes` | `single`, `range`, `multi-thumb` |
<!-- registry-contract:end -->
