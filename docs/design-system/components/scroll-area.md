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
