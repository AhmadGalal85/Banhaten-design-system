# Scroll Area

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Scroll Area wraps Radix ScrollArea with tokenized viewport, scrollbar, thumb, and corner styling.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Bounded panels, lists, and menus that scroll inside a fixed height with themed scrollbars
- Side panels and code blocks that should not grow the page

### Avoid

- The main page scroll; let the document scroll
- Very long lists of thousands of rows; virtualize them inside the area
- Hiding content that should simply wrap or paginate
<!-- usage-guidance:end -->

## API

```tsx
<ScrollArea className="h-48">
  <div>Scrollable content</div>
</ScrollArea>

<ScrollArea className="h-48" orientation="both">
  <div className="h-max w-max">Two-axis content</div>
</ScrollArea>
```

| Part | Purpose |
| --- | --- |
| `ScrollArea` | root and viewport; `orientation` accepts `vertical`, `horizontal`, or `both` |
| `ScrollBar` | vertical or horizontal scrollbar |

## Token Contract

Scroll Area uses Banhaten radius, border, and neutral thumb tokens.

## RTL

Scroll Area inherits direction from its parent. Use logical padding inside the viewport content.

## Accessibility

Use Scroll Area for visual scrollbars around already accessible content, not for hiding essential controls.

## Install

```bash
npx banhaten add scroll-area
```

## Examples

Primary registry example: `examples/scroll-area-demo.tsx`.

Open the live component page or run `npx banhaten docs scroll-area` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Viewport content should use logical padding so scrollable regions mirror with document direction.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/scroll-area.tsx: ScrollArea, ScrollBar` |
| `parts` | `ScrollArea`, `ScrollBar` |
| `registryDependencies` | None |
| `features` | `vertical scrollbar`, `horizontal scrollbar`, `two-axis scrollbar composition`, `viewport clipping`, `keyboard-focusable viewport`, `viewportProps escape hatch` |
| `tokens` | `--bh-border-default`, `--bh-radius-full`, `--bh-space-lg-10`, `--bh-space-xxs-2`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
