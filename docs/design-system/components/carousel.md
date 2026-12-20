# Carousel

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Carousel is an Embla-backed carousel with content, item, previous, and next controls.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A row of comparable cards or images browsed one view at a time, such as onboarding tips or featured items
- Media galleries where space is limited

### Avoid

- Content every user must see; carousel slides after the first are often missed
- Long lists or search results; use a grid, Table, or Pagination
- Step-by-step flows; use Steps
<!-- usage-guidance:end -->

## API

```tsx
<Carousel messages={{ previousSlide: "Previous item", nextSlide: "Next item" }}>
  <CarouselContent>
    <CarouselItem>City park</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

## Token Contract

Carousel controls use Banhaten Button tokens, spacing, radius, and directional icon behavior.

## RTL

Directional icons flip in RTL. Direction does not select a language; pass `messages` on `Carousel` or `aria-label` on an individual control. Set Embla options through `opts` when you need a custom direction strategy.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 4 tests | `playground/src/test/carousel.test.tsx` (4) |
| Roles, names and states | Tested, 8 tests | `playground/src/test/carousel.test.tsx` (7), `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/carousel.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Carousel exposes a region and English button-label defaults for previous and next controls. `messages` accepts partial localized overrides, while a control's direct `aria-label` has highest precedence.

- Keyboard: with focus inside the carousel, Left and Right arrows move to the previous and next slide (swapped in right to left), or Up and Down when `orientation="vertical"`. Arrow keys typed in an input, textarea, select or editable field inside a slide are left alone.
- Slides: each `CarouselItem` is a group with the role description "slide" and a name from its position, such as "2 of 5". Localize both with `messages.slideRoleDescription` and `messages.slideLabel(current, total)`. A direct `aria-label` or `aria-labelledby` on an item replaces the position name.
- Announcements: a polite live region reads the new position after each move. It stays quiet while an Embla Autoplay plugin is playing, so rotating slides don't interrupt screen readers. If you add autoplay, also add a visible pause button.

## Install

```bash
npx banhaten add carousel
```

## Examples

Primary registry example: `examples/carousel-demo.tsx`.

Open the live component page or run `npx banhaten docs carousel` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `directionalIconFlip`: Previous and next arrow icons flip in RTL.
- `messages`: Direction does not select language. Pass messages or direct aria-label overrides for localized control names.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Fixed:** Carousel works with the keyboard and screen readers, following the W3C carousel pattern. With focus anywhere inside a carousel, Left and Right arrows move to the previous and next slide (swapped in right to left), or Up and Down when it is vertical; arrows typed in a text field inside a slide are left alone. Each `CarouselItem` is now a "slide" named by its position, such as "2 of 5", and a polite live region announces the new position after each move. It stays quiet while an Embla Autoplay plugin is playing. Two new `messages` keys localize this: `slideRoleDescription` and `slideLabel(current, total)`; `arabicCarouselMessages` includes both. A direct `aria-label` on an item still wins. The carousel also stops listening for Embla's `reInit` event when it unmounts; it used to leave that listener behind.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/carousel.tsx: Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, arabicCarouselMessages` |
| `parts` | `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext` |
| `registryDependencies` | `button` |
| `features` | `Embla API`, `previous and next controls`, `arrow-key navigation`, `slide position names and live announcements`, `plugin support` |
| `orientations` | `horizontal`, `vertical` |
| `tokens` | `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-7xl-40`, `--bh-space-8xl-48` |
<!-- registry-contract:end -->
