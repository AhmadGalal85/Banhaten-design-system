# Slider

Slider is an accessible value and range control built on Radix Slider. It supports single values, ranges, multiple thumbs, vertical orientation, disabled state, RTL, tick marks, and the large pill treatment used by the investment savings background.

## API

```tsx
<Slider aria-label="Investment amount" defaultValue={[45]} />

<Slider
  aria-label="Savings range"
  ariaLabels={["Minimum savings", "Maximum savings"]}
  defaultValue={[25, 72]}
  minStepsBetweenThumbs={4}
/>
```

## Variants

| Prop | Values |
| --- | --- |
| `variant` | `default`, `pill` |
| `size` | `sm`, `default`, `lg` |
| `tone` | `brand`, `neutral`, `success`, `warning`, `danger` |
| `orientation` | `horizontal`, `vertical` |

Use `showTicks` and `tickCount` for dotted track markers. Use `thumbLabel`, `thumbLabels`, `showThumbGrip`, and `ariaValueText` when a product surface needs a labelled or formatted thumb.

## Tokens

Slider consumes component aliases for track size, thumb size, pill height, tick geometry, thumb shadows, and semantic color roles. Tones map to semantic brand/status/accent tokens so color theme changes are inherited automatically.
