# Direction and Localization

Banhaten is Arabic and English-first. Components inherit direction from an explicit `dir`, `DirectionProvider`, the nearest `[dir]` ancestor, or the document root—in that order.

```tsx
import { DirectionProvider } from "@/hooks/use-direction"

<DirectionProvider dir="rtl">
  <Pagination />
</DirectionProvider>
```

Use logical CSS properties (`start`, `end`, `margin-inline`, `padding-inline`) and `dir="auto"` for user-authored copy. Direction changes layout and keyboard geometry; localization still belongs to the product. Supply product strings explicitly rather than relying on component demo copy.

Test mixed Arabic/English content, punctuation, numbers, icon mirroring, arrow-key behavior, focus order, portal content, and screen-reader names in both directions.
