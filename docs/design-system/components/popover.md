# Popover

Popover presents contextual controls, filters, actions, settings, and short help content near a trigger. It supports controlled and uncontrolled state, click, focus, and hover-capable triggers, positioned content, optional arrow, alignment, offsets, sizes, close affordance, and RTL-safe composition.

## API

```tsx
<Popover>
  <PopoverTrigger>Filters</PopoverTrigger>
  <PopoverContent side="bottom" align="start">
    <PopoverHeader>
      <PopoverTitle>Filters</PopoverTitle>
      <PopoverClose />
    </PopoverHeader>
    <PopoverBody>Filter controls go here.</PopoverBody>
  </PopoverContent>
</Popover>
```

| Prop | Values |
| --- | --- |
| `open`, `defaultOpen`, `onOpenChange` | controlled or uncontrolled state |
| `side` | `top`, `right`, `bottom`, `left` |
| `align` | `start`, `center`, `end` |
| `size` | `sm`, `md`, `lg`, `auto` |
| `offset` | `tight`, `default`, `loose` |
| `showArrow` | `boolean` |

## Token Contract

Popover uses Banhaten popover width, padding, arrow, offset, surface, border, radius, shadow, trigger, typography, and z-index tokens.

## RTL

Top and bottom alignment use logical start/end behavior. Title and description slots use `dir="auto"` and product content can inherit the nearest direction.

## Accessibility

Use popovers for non-modal contextual content. Use Dialog or Sheet for workflows that require focus trapping or stronger dismissal semantics.

## Install

```bash
npx banhaten add popover
```

## Examples

Primary registry example: `examples/popover-demo.tsx`.

Open the live component page or run `npx banhaten docs popover` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `alignment`: Top and bottom alignments use logical start/end so the panel edge and arrow align correctly in LTR and RTL.
- `spacing`: Uses logical layout and Banhaten spacing tokens for headers, bodies, footers, arrows, and trigger gaps.
- `textDirection`: Title and description slots use dir="auto" while product content can inherit the nearest direction.
