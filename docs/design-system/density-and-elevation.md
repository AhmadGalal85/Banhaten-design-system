# Density and Elevation

## Density

Banhaten exposes one semantic density contract for controls that must align in a
product surface:

| Density | Size | Height | Typical use |
| --- | --- | ---: | --- |
| `compact` | `sm` | 32px | Dense desktop tables and constrained toolbars |
| `default` | `md` | 36px | Standard forms, search, filters, and actions |
| `comfortable` | `lg` | 40px | Prominent forms and less dense product areas |

Controls share one size scale, so a size name means the same height on every
control: `xs` 28px (icon buttons only), `sm` 32px, `md` 36px, `lg` 40px, `xl`
48px and `2xl` 52px (buttons only). Input, Select, Native Select, Input Group,
Input OTP, Autocomplete, Button, Button Group, Toolbar buttons and Skeleton
buttons all follow it, and `<Input size="lg" />` lines up with
`<Button size="lg" />`. Every control defaults to `md` (36px). Button's
`default` and `icon` sizes are kept as aliases of its 40px `lg` size.

Use `density` when Input, Select, Date Picker, Button, Button Group, Segmented
Control, or Toolbar controls sit in the same row. The semantic prop overrides
`size`, and each density maps to the size in the table above.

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

### Overlay ring

Each `elevation/0x` style in Figma also carries an Overlay-blended copy of its
outline ring. The variable it uses is `shadow/drop-ring-overlay`: 6% black in Light and 0% in Dark.
On a colored background, the ring takes on that color's hue instead of reading
as a gray line. On light and dark backgrounds it changes nothing visible. Only
the ring gets an Overlay copy, because Figma renders at most 10 effects per
layer, and `elevation/07` already uses all 10.

In code, the matching token is `--elevation-overlay-ring`. `box-shadow` has no
blend modes, so the `bh-elevation-overlay` class draws the ring on a `::before`
layer with `mix-blend-mode: overlay`. It also sets `position: relative` at the
lowest priority, so Tailwind's `absolute`, `fixed` or `sticky` still win.

A browser only blends that layer with the page behind the surface when the
surface sits in normal page flow:

- Use it on in-page surfaces. Today that's the task list card, the agent input
  frame and the approval card.
- Don't use it on surfaces that form their own stacking context: popovers,
  menus, tooltips, modals, toggle handles, slider thumbs and fixed or animated
  layers. There, it blends with nothing and doubles the ring.
- Don't use it on surfaces that clip their own overflow, such as file upload
  rows. The clip hides the ring.

Those surfaces keep the plain `--elevation-0x` shadow. That shadow looks the
same on light backgrounds; only the Overlay tint over color is missing.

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

## Focus

A focused control gets the same mark everywhere, in code and in the Figma
library: a 1px solid line in the focus color, then a 3px halo of the same color
outside it, a little transparent. Controls with a border turn that border into
the 1px line. Filled controls, such as Primary and Danger buttons, toggles and
the slider thumb, let their own edge stand in for the line and add the halo.

| Control | 1px line | Halo | Token |
| --- | --- | --- | --- |
| Buttons (every style, including Danger and Soft Danger), icon buttons, button groups, checkbox cards | Brand line on Outline, Secondary, Soft and Ghost styles; red line on Soft Danger; the fill edge on Primary and Danger | 3px at 30% | `--elevation-button-focus` |
| Inputs, selects, textareas, date pickers, credit card fields | The border turns the focus color | 3px at 40% | `--elevation-component-focus-stroke` |
| Accordion and collapsible triggers, items, scroll areas, tables, timelines, heatmaps, resizable panels, chart block tiles | Just inside the edge | 3px at 40% | `--elevation-component-focus-stroke` |
| Checkbox, radio | Focus line (checkbox), brand line (radio) | 3px at 40% | `--elevation-checkbox-focus`, `--elevation-radio-focus` |
| Tags, toggles, social buttons, badges, slider thumbs, radio cards | Own border or fill edge | 3px at 40% | `--elevation-component-focus-ring` |
| Link buttons, close buttons, pagination arrows | None, as in Figma | 3px at 40% | `--elevation-component-focus-ring-sm` |
| Text links (breadcrumbs, page header crumbs, table links, AI triggers, citations) | 2px clear of the text | 3px at 40% | `--elevation-component-focus-outline` |
| Tabs | Inside the tab (segment, pill) or around the label (underline) | 3px at 40% | `--elevation-component-focus-outline` |
| Tab panels | 2px inside the edge | 3px at 40%, inside | `--elevation-component-focus-ring-inset` |
| Sidebar items | Solid 2px focus line, as in Figma | None | `--elevation-sidebar-item-focus` |

Rules:

- The halo is always `--bh-focus-ring-width` (3px). Don't hard-code a wider
  ring; change the token if the system ever needs one.
- Draw focus with these shadow tokens, not `outline`. A 2px outline with a gap
  is not the system ring.
- A ring outside an item in a scrolling row gets clipped. Keep 6px of room at
  the row's ends (breadcrumbs, underline tabs) or draw the ring inside the item
  (segment and pill tabs).
- Nothing sits between the line and the halo. A control with a real CSS border
  turns that border the focus color and adds only the halo
  (`--elevation-component-focus-ring`). An inset line inside the border leaves
  the border showing as a pale gap.
- Children paint over an inset line. Inputs and input groups draw the focus line
  again on a layer above their addons, so a filled addon or button can't hide
  it.
- Focus is never red. A Danger or Soft Danger button uses the same focus color
  as every other button, so focus doesn't read as an error.
- An error is the red 1px border on its own. A field in error keeps its red
  border while focused.
- The red ring, `--elevation-button-danger-focus`, only marks a button with
  `aria-invalid`. The Figma library has no invalid button.
- Show the halo on keyboard focus only (`focus-visible`). Fields use
  `focus-within`, so the halo follows the caret.

In Figma, the 1px line is the control's own inside stroke, and the halo is a
separate layer named "Focus ring" in each Focused variant: a 3px outside stroke
bound to `border/focus`, with the layer opacity set to 30% on buttons and 40%
elsewhere.
