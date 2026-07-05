# Progress Slider

Progress Slider is an adjustable, start-anchored progress control. It is built on Radix Slider and keeps the filled surface growing from the logical start edge while the grip handle remains at the active value edge.

## API

```tsx
<ProgressSlider value={[45]} aria-label="Upload progress" />
<ProgressSlider defaultValue={[70]} tone="success" showTicks />
```

| Prop | Values |
| --- | --- |
| `value`, `defaultValue` | Radix slider value array |
| `size` | `default`, `lg` |
| `tone` | `brand`, `neutral`, `success`, `warning`, `danger` |
| `disabled` | `boolean` |
| `showTicks` | `boolean` |

## Token Contract

Progress Slider uses Banhaten slider, progress, semantic tone, track, handle, pill radius, focus, and disabled tokens. Keep tone styling semantic so alert and status palettes can theme consistently.

## RTL

Radix receives the inherited `dir` attribute for keyboard and value direction. The fill stays anchored to the logical start edge in both LTR and RTL.

## Accessibility

Provide an accessible name through `aria-label` or `aria-labelledby`. Use `aria-valuetext` when the numeric value needs domain-specific phrasing.

## Install

```bash
npx banhaten add progress-slider
```

## Examples

Primary registry example: `examples/progress-slider-demo.tsx`.

Open the live component page or run `npx banhaten docs progress-slider` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `valueDirection`: Radix Slider handles direction and keyboard behavior through the inherited dir attribute; the fill stays anchored to the logical start edge.
- `spacing`: Uses tokenized pill geometry and logical direction through Radix.
