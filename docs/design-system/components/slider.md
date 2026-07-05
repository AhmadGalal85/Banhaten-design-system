# Slider

Slider is an accessible value and range control built on Radix Slider. It matches the Figma single-node and double-node slider sets, including text and tooltip indicators above or below the thumb, RTL, tick marks, disabled state, vertical orientation, and the large pill treatment used by the investment savings background.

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
| `variant` | `default`, `pill` |
| `size` | `sm`, `default`, `lg` |
| `tone` | `brand`, `neutral`, `success`, `warning`, `danger` |
| `indicator` | `none`, `lower-text`, `upper-text`, `lower-tooltip`, `upper-tooltip` |
| `orientation` | `horizontal`, `vertical` |

Use `showTicks` and `tickCount` for dotted track markers. Use `indicator` for Figma text/tooltip markers, `thumbLabel` or `thumbLabels` to customize marker text, `showThumbGrip` for pill controls, and `ariaValueText` for assistive value formatting.

## Tokens

Slider consumes component aliases for track size, thumb size, pill height, tick geometry, thumb shadows, and semantic color roles. Tones map to semantic brand/status/accent tokens so color theme changes are inherited automatically.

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

## Accessibility

This component relies on `@radix-ui/react-slider` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.
