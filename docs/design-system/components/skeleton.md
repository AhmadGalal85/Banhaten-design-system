# Skeleton

Skeleton is the token-built loading placeholder system for pending content. It includes a small primitive plus composed text, avatar, button, input, card, list, table, and form placeholders.

## API

```tsx
import {
  Skeleton,
  SkeletonCard,
  SkeletonTable,
  SkeletonText,
} from "@/components/ui/skeleton"

export function LoadingPanel() {
  return (
    <section aria-busy="true" aria-label="Loading project details">
      <SkeletonCard />
      <SkeletonTable rows={4} columns={4} />
    </section>
  )
}
```

| Export | Purpose |
| --- | --- |
| `Skeleton` | Base block, text, or circle placeholder. |
| `SkeletonText` | Multi-line text placeholder with optional line widths. |
| `SkeletonAvatar` | Token-sized circular avatar placeholder. |
| `SkeletonButton` | Button-height placeholder for actions and icon buttons. |
| `SkeletonInput` | Label, control, and helper-text loading field. |
| `SkeletonCard` | Media, avatar/text, and action skeleton composition. |
| `SkeletonList` | Repeated row loading state for feeds, menus, and lists. |
| `SkeletonTable` | Header and row loading state for table surfaces. |
| `SkeletonForm` | Repeated input loading state with footer actions. |

## Token Contract

Skeleton consumes Banhaten background, border, radius, spacing, button, card, opacity, and shadow tokens. Custom layout sizing should be passed through CSS variables or token classes rather than raw dimensions.

- Fill: `--bh-bg-muted`, `--bh-bg-subtle`, `--bh-bg-raised-subtle`, `--bh-bg-brand-subtle`
- Highlight: `--bh-bg-raised-subtle`, `--bh-bg-default`, `--bh-bg-brand-soft`
- Shape: `--bh-radius-md-6`, `--bh-radius-full`, `--bh-control-default`
- Layout: `--bh-space-*`, `--bh-button-*-height`, `--bh-card-desktop-content-padding`

## RTL And Accessibility

- Skeleton compositions inherit `dir` from the nearest parent.
- The shimmer direction mirrors in RTL containers.
- Skeletons are decorative by default. Put `aria-busy="true"` and an accessible label or status message on the loading region when the loading state needs to be announced.

## Install

```bash
npx banhaten add skeleton
```

## Examples

Primary registry example: `examples/skeleton-demo.tsx`.

Open the live component page or run `npx banhaten docs skeleton` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `motion`: The shimmer direction mirrors inside RTL containers while preserving logical layout.
- `composition`: Composed card, list, table, and form placeholders use logical gaps, inherited direction, and token-sized rows.
- `accessibility`: Skeletons are decorative by default; set aria-busy on the loading region and pair with a status label when loading progress needs to be announced.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.
