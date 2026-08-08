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

- General steps: `--shadow-xs` through `--shadow-xl`.
- Semantic component aliases: `--shadow-component-*`, focus/danger rings, menus, controls, and component-specific aliases.

Components consume the semantic alias that describes purpose rather than selecting a visual step directly. The Shadows documentation groups aliases under their canonical effect and distinguishes surface elevation, control strokes, focus rings, overlay elevation, and intentional `none` values.
