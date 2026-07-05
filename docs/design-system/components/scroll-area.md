# Scroll Area

Scroll Area wraps Radix ScrollArea with tokenized viewport, scrollbar, thumb, and corner styling.

## API

```tsx
<ScrollArea className="h-48">
  <div>Scrollable content</div>
</ScrollArea>
```

| Part | Purpose |
| --- | --- |
| `ScrollArea` | root and viewport |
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
