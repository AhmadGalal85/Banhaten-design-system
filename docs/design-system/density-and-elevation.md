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

Elevation uses two layers:

- General steps: `--shadow-xs` through `--shadow-3xl`.
- Semantic component aliases: `--shadow-component-*`, focus/danger rings, menus, controls, and component-specific aliases.

The seven general steps mirror the current Figma `elevation/01` through
`elevation/07` effect styles in [Shadow tests → With Variables](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6436-13190).
The geometry is shared across modes. Figma's bound shadow color variables make
the dark-mode drops, rings, and highlights stronger, so Banhaten publishes a
separate exact recipe for each mode.

| CSS step | Figma style | Current component roles |
| --- | --- | --- |
| `xs` | `elevation/01` | Flat surfaces with an ambient ring only |
| `sm` | `elevation/02` | Subtle lift for inner cards, inset panels, and compact raised details |
| `md` | `elevation/03` | Cards, surfaces, slider thumbs, and toggle handles |
| `lg` | `elevation/04` | Menus, select menus, popovers, tooltips, and date surfaces |
| `xl` | `elevation/05` | Sticky and floating surfaces, including floating banners |
| `2xl` | `elevation/06` | Modals and dialogs |
| `3xl` | `elevation/07` | Full-overlay surfaces that require maximum depth |

Components consume the semantic alias that describes purpose rather than
selecting a visual step directly. Focus rings, inset borders, and the Figma
`Shadow/component/*` control effects remain separate from surface elevation.
The Shadows documentation groups aliases under their canonical effect and
distinguishes surface elevation, control strokes, focus rings, overlay
elevation, and intentional `none` values.
