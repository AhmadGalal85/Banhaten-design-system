# Card

Card is a token-built surface primitive for product summaries, media tiles, and action panels. It supports vertical and horizontal layouts, leading and trailing image treatments, full-image cards, desktop/mobile spacing, footer actions, and RTL-safe text.

## Install

```bash
npx banhaten add card
```

## Anatomy

- `Card`: root surface with title, subtitle, description, media, and optional footer composition.
- `CardMedia`: image/media slot with leading, trailing, or full-image treatment.
- `CardFooter`: supporting metadata or action area.
- `CardActions`: Button-composed primary and secondary actions.

## Example

```tsx
import { Card } from "@/components/ui/card"

export function Example() {
  return (
    <Card
      title="Project activity"
      subtitle="Updated 2 minutes ago"
      description="A compact summary of the latest workspace changes."
      orientation="horizontal"
      type="leading-image"
    />
  )
}
```

## Variants

| Prop | Values |
| --- | --- |
| `orientation` | `vertical`, `horizontal` |
| `type` | `leading-image`, `trailing-image`, `full-image` |
| `breakpoint` | `desktop`, `mobile` |
| `dir` | inherited, `ltr`, `rtl` |

## RTL

Card uses logical spacing, inherited direction, and `dir="auto"` copy wrappers so title, subtitle, description, footer actions, and menu affordances mirror naturally.

## API

Public exports: `Card`, `CardMedia`, `CardFooter`, `CardActions`.

| Contract | Values |
| --- | --- |
| `types` | `leading-image`, `trailing-image`, `full-image` |
| `orientations` | `vertical`, `horizontal` |

## Examples

Primary registry example: `examples/card-demo.tsx`.

Open the live component page or run `npx banhaten docs card` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/card.tsx`, `assets/images/art-01.jpg`.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses logical direction, text-start behavior, and dir="auto" copy so title, subtitle, description, footer actions, and menu affordance mirror naturally.
- `actions`: The default footer composes the existing Button primitive and keeps action order logical in LTR and RTL.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.
