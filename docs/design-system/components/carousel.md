# Carousel

Carousel is an Embla-backed carousel with content, item, previous, and next controls.

## API

```tsx
<Carousel>
  <CarouselContent>
    <CarouselItem>Slide</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

## Token Contract

Carousel controls use Banhaten Button tokens, spacing, radius, and directional icon behavior.

## RTL

Directional icons flip in RTL. Set Embla options through `opts` when you need a custom direction strategy.

## Accessibility

Carousel exposes a region and button labels for previous and next controls.
