# Sheet

Sheet is a Radix Dialog-based side or edge panel for contextual workflows that need more room than a popover but less interruption than a full modal. It supports logical `start` and `end` sides for RTL, plus top and bottom placements.

## API

```tsx
<Sheet>
  <SheetTrigger asChild>
    <Button>Open settings</Button>
  </SheetTrigger>
  <SheetContent side="end">
    <SheetHeader>
      <SheetTitle>Workspace settings</SheetTitle>
      <SheetDescription>Update billing and access controls.</SheetDescription>
    </SheetHeader>
    <SheetBody>...</SheetBody>
    <SheetFooter>...</SheetFooter>
  </SheetContent>
</Sheet>
```

| Part | Purpose |
| --- | --- |
| `Sheet`, `SheetTrigger`, `SheetClose`, `SheetPortal` | Radix Dialog shell |
| `SheetOverlay`, `SheetContent` | overlay and trapped panel |
| `SheetHeader`, `SheetTitle`, `SheetDescription` | accessible heading area |
| `SheetBody`, `SheetFooter` | scrollable content and actions |

| Prop | Values |
| --- | --- |
| `side` | `start`, `end`, `top`, `bottom` |
| `size` | `sm`, `default`, `lg` |
| `showCloseButton` | `boolean` |

## Token Contract

Sheet uses Banhaten overlay, raised surface, border, radius, shadow, spacing, typography, focus, and content tokens.

## RTL

Use `side="start"` and `side="end"` instead of physical left/right placement. CSS logical edges place the panel on the right edge in LTR for `end`, and on the left edge in RTL.

## Accessibility

Radix Dialog provides focus trap, Escape dismissal, outside dismissal, title/description wiring, and modal dialog semantics. Use Alert Dialog for destructive confirmations.

## Install

```bash
npx banhaten add sheet
```

## Examples

Primary registry example: `examples/sheet-demo.tsx`.

Open the live component page or run `npx banhaten docs sheet` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `placement`: Use side="start" and side="end" for logical placement; CSS start/end edges mirror under RTL.
- `textDirection`: Title and description use dir="auto" for Arabic and English copy.
- `semantics`: Radix Dialog handles modal semantics, focus trapping, and dismissal.
