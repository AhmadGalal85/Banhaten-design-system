# Density and Elevation

## Density

Banhaten exposes one semantic density contract for controls that must align in a
product surface:

| Density | Height | Typical use |
| --- | ---: | --- |
| `compact` | 32px | Dense desktop tables and constrained toolbars |
| `default` | 36px | Standard forms, search, filters, and actions |
| `comfortable` | 40px | Prominent forms and less dense product areas |

Use `density` when Input, Select, Date Picker, Button, Button Group, Segmented
Control, or Toolbar controls sit in the same row. The semantic prop overrides
the component's legacy `size` prop. Existing `size` values remain supported for
compatibility and for component-specific variants outside the shared 32/36/40
control family.

```tsx
<Input density="default" />
<Select density="default" />
<DatePicker density="default" />
<Button density="default">Apply</Button>
<ToggleGroup density="default" />
```

Do not align controls by adding raw `h-*`, padding, radius, or font-size
utilities. Choose one semantic density at the containing form or toolbar and
pass it to every control. Compact controls are intended for pointer-led desktop
interfaces; products with touch requirements should prefer `comfortable` or
provide a larger interaction target around the control.

This is a component composition contract, not a global scale transform. It does
not silently resize navigation, cards, typography, or unrelated layout spacing.

## Elevation

Elevation uses two layers in one public namespace:

- General steps: `--elevation-01` through `--elevation-07`.
- Semantic aliases: `--elevation-component-*`, focus/danger rings, menus, controls, and component-specific treatments.

The seven general steps mirror the current Figma `elevation/01` through
`elevation/07` effect styles in [Shadow tests → With Variables](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6436-13190).
The geometry is shared across modes. Figma's bound shadow color variables make
the dark-mode drops, rings, and highlights stronger, so Banhaten publishes a
separate exact recipe for each mode.

| CSS token | Figma style | Current component roles |
| --- | --- | --- |
| `--elevation-01` | `elevation/01` | Flat surfaces with an ambient ring only |
| `--elevation-02` | `elevation/02` | Subtle lift for inner cards, inset panels, and compact raised details |
| `--elevation-03` | `elevation/03` | Cards, surfaces, slider thumbs, and toggle handles |
| `--elevation-04` | `elevation/04` | Menus, select menus, popovers, tooltips, and date surfaces |
| `--elevation-05` | `elevation/05` | Sticky and floating surfaces, including floating banners |
| `--elevation-06` | `elevation/06` | Modals and dialogs |
| `--elevation-07` | `elevation/07` | Full-overlay surfaces that require maximum depth |

Components consume the semantic alias that describes purpose rather than
selecting a visual step directly. Focus rings and inset borders remain distinct
effect recipes, but they share the `--elevation-*` public namespace so there is
no parallel shadow-token API. CSS `box-shadow` is only the browser rendering
mechanism. The Elevation documentation distinguishes surface depth, control
strokes, focus rings, overlay elevation, and intentional `none` values.

### Elevation in Figma

Each `elevation/0x` style draws the surface edge itself, as a 1px shadow with
spread. Figma only renders shadow spread on layers that clip their content, so
an elevated layer in the library follows three rules:

- Turn **Clip content** on for the layer that carries the elevation style.
  Without it, Figma drops the 1px ring and the negative spreads, so the surface
  loses its edge and the shadow looks wider.
- Don't add a border stroke to an elevated surface. The style's ring is the
  border; a stroke on top draws a second outline. The same applies in code:
  `--elevation-menu`, `--elevation-popover`, `--elevation-select-menu` and
  `--elevation-date-surface` are plain aliases of `--elevation-04`.
- Don't place an elevated layer flush inside a parent that clips. The ring
  sits just outside the layer, so a clipping parent cuts it off. The stepped
  slider's track doesn't clip for this reason.

When part of a component has to hang outside the surface and clipping would cut
it, as with the tooltip pointer, leave clip content off. Instead, add a 1px
outside stroke bound to the step's ring variable (`shadow/drop-ring-base`,
`-mid` or `-high`). It draws the same edge in light and dark mode.
