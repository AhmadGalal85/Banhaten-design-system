# Spinner

Spinner is a compact loading indicator for buttons, inline feedback, status rows, and pending regions. `Spinner` is the simple steady loader, while `DynamicSpinner` uses the smoother variable-arc motion for moments that benefit from a more organic loading state.

## Usage

```tsx
import { DynamicSpinner, Spinner } from "@/components/ui/spinner"

export function LoadingLabel() {
  return (
    <span className="inline-flex items-center gap-2" role="status">
      <Spinner />
      Loading

      <DynamicSpinner />
      Syncing
    </span>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | Sets color, layout, or other SVG classes. |
| `style` | `React.CSSProperties` | - | Override `--bh-spinner-size` when a local size is needed. |

## Guidance

- Pair the decorative spinner with visible status text or a loading button label.
- Use `Spinner` for ordinary button and inline loading.
- Use `DynamicSpinner` when the loading state is prominent enough to benefit from variable arc motion.
- Keep sizing token-based by setting `--bh-spinner-size` rather than hardcoding SVG geometry.
