# Tooltip

Tooltip is a Radix Tooltip-backed help surface matched to the Figma tooltip matrix. It supports dark and default surfaces, small and large sizes, shortcut and close slots, logical pointer positions, tokenized shadows, and RTL-safe layout.

## Install

```bash
npx banhaten add tooltip
```

## Anatomy

- `TooltipProvider`: shared Radix provider for delay timing.
- `Tooltip`: root tooltip wrapper.
- `TooltipTrigger`: trigger element.
- `TooltipContent`: positioned surface with pointer, title, support text, shortcut, and close affordance.
- `TooltipShortcut`: shortcut slot.
- `TooltipCloseButton`: optional close affordance.

## Example

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="secondary">Details</Button>
        </TooltipTrigger>
        <TooltipContent pointerPosition="top-center" size="lg">
          More information
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

## Variants

| Prop | Values |
| --- | --- |
| `variant` | `dark`, `default` |
| `size` | `sm`, `lg` |
| `pointerPosition` | `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`, `center-left`, `center-right`, `none` |
| `showPointer` | `boolean` |

## RTL

Tooltip content uses inherited direction and `dir="auto"` text. Top and bottom left/right positions map to logical start/end in RTL, while center-left and center-right remain physical sides to match the Figma matrix.

## API

Public exports: `Tooltip`, `TooltipRoot`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`, `TooltipPortal`, `TooltipShortcut`, `TooltipCloseButton`.

| Contract | Values |
| --- | --- |
| `variants` | `dark`, `default` |
| `sizes` | `sm`, `lg` |

## Examples

Primary registry example: `examples/tooltip-demo.tsx`.

Open the live component page or run `npx banhaten docs tooltip` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/tooltip.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses inherited direction with flex layout so label/shortcut and text/close order mirror naturally.
- `pointerPlacement`: Top and bottom left/right positions map to logical start/end in RTL. Center-left and center-right remain physical sides to match the Figma matrix.
- `textDirection`: Labels and support text use dir="auto" for Arabic and English copy.

## Accessibility

This component relies on `@radix-ui/react-tooltip` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.
