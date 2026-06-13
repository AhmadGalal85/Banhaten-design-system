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
