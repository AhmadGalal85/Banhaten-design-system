# Aspect Ratio

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Aspect Ratio keeps media, screenshots, and preview surfaces at a fixed width-to-height ratio. It is one box sized by the CSS `aspect-ratio` property.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Images, video, maps, and screenshots that must keep a fixed shape while the layout resizes
- Media slots inside Card, Carousel, and preview grids

### Avoid

- Text content whose height should follow its length
- Charts that size themselves; use Chart with its responsive container
<!-- usage-guidance:end -->

## API

```tsx
<AspectRatio ratio={16 / 9}>
  <img src="/preview.png" alt="Student art show painting" />
</AspectRatio>
```

| Prop | Values |
| --- | --- |
| `ratio` | Width divided by height, such as `16 / 9`. Defaults to `1`. Or one ratio per breakpoint: `{ base, sm?, md?, lg?, xl?, "2xl"? }` |
| `asChild` | Renders its only child as the box instead of a `div` |
| `className` | Goes on the box itself, so width, radius and background classes apply directly |

An `img`, `video`, `iframe` or `picture` placed directly inside fills the box: images and video are cropped to fit (`object-fit: cover`) and iframes lose their border. These defaults have zero specificity, so a class on the media wins. Put `object-contain` on an image to show all of it.

A responsive ratio is mobile first: `base` applies below `sm`, and each breakpoint applies until a larger one replaces it. The breakpoints are Tailwind's defaults, the same as the `--bh-breakpoint-*` tokens: 640, 768, 1024, 1280 and 1536px.

```tsx
<AspectRatio ratio={{ base: 1, sm: 4 / 3, md: 16 / 9 }}>
  <img src="/cover.jpg" alt="Cover photo" />
</AspectRatio>
```

Aspect Ratio takes the full width of its parent until you give it a width: `className="max-w-xl"` caps it, and `className="w-24 shrink-0"` makes a fixed thumbnail in a flex row. To size it from a height instead, set the height and release the width: `className="h-24 w-auto"`. A `max-h-*` class caps the height and crops the media instead of keeping the ratio.

With `asChild` on an `img` or `video`, the media itself is the box and is cropped to the ratio the same way.

For video, add a captions `track`. For an `iframe` embed such as a video player or a map, give it a `title` that names its content.

## Token Contract

Aspect Ratio uses Banhaten neutral background and radius tokens by default. To remove them, pass `className="rounded-none bg-transparent"`.

## RTL

Aspect Ratio is direction-neutral.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Provide accessible names for media rendered inside the ratio box.

## Install

```bash
npx banhaten add aspect-ratio
```

## Examples

Primary registry example: `examples/aspect-ratio-demo.tsx`.

Open the live component page or run `npx banhaten docs aspect-ratio` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: false
- `geometry`: Aspect Ratio controls media geometry and does not alter text direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `AspectRatio` takes a ratio per breakpoint: `ratio={{ base: 1, sm: 4 / 3, md: 16 / 9 }}`, mobile first on Tailwind's default breakpoints. An `img`, `video`, `iframe` or `picture` placed directly inside now fills the box (images and video cropped with `object-fit: cover`, iframes without a border), so media no longer needs `size-full object-cover`. The defaults have zero specificity, so a class on the media, such as `object-contain`, still wins. The Aspect Ratio docs page has new Responsive ratio, Whole image, Video and In a row examples, and a 9:16 ratio.
- **Changed:** `AspectRatio` is now one box sized by the CSS `aspect-ratio` property (**breaking** for code that targets the old wrapper), in place of Radix's sizing wrapper around an absolutely positioned inner box. `className` and `style` now reach the box that has the ratio, so a width class sizes it directly (`className="w-24 shrink-0"` for a thumbnail in a flex row, `h-24 w-auto` to size it from a height) and no wrapper `div` is needed. With `asChild` on an `img` or `video`, the media is the box and is cropped to the ratio. The component no longer depends on `@radix-ui/react-aspect-ratio`. Ratios, the full-width default and the look are unchanged.
- **Migration:** Aspect Ratio: nothing to change for the usual `<AspectRatio ratio={16 / 9}>` inside a sized parent. The outer `data-radix-aspect-ratio-wrapper` element is gone, so CSS or tests that select it should target `[data-slot="aspect-ratio"]`. Sizing classes passed in `className` now size the whole box instead of the inner one, so a wrapper `div` that only set the width can go. You can uninstall `@radix-ui/react-aspect-ratio` if nothing else uses it.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/aspect-ratio.tsx: AspectRatio` |
| `parts` | `AspectRatio` |
| `registryDependencies` | None |
| `features` | `fixed media ratios`, `media fills the box`, `preview surfaces`, `responsive ratios`, `responsive sizing` |
| `tokens` | `--bh-bg-neutral-subtle`, `--bh-radius-xl-10` |
<!-- registry-contract:end -->
