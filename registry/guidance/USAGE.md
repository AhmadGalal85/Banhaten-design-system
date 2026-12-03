# Banhaten implementation rules

This project uses the Banhaten design system. Treat the installed component API and registry metadata as the source of truth; do not redraw controls from memory or infer defaults from the first documented variant.

## Before changing UI

1. Run `npx banhaten search <need>` to find the intended component.
2. Run `npx banhaten docs <component> [<component> ...]` to inspect explicit defaults, recommended uses, avoid rules, and recipes. Pass every component you need in one call, such as `npx banhaten docs input select date-picker`.
3. Run `npx banhaten view <component>` before wrapping or extending its internals. `npx banhaten view toolbar --file examples/collection-filter-bar-demo.tsx` prints a documented example to copy; `docs` lists each component's examples.
4. Prefer the documented golden recipe when the screen resembles a collection filter bar or results toolbar.

If your agent supports MCP, `npx banhaten mcp` serves the same search, docs and source lookups as tools.

## Composition rules

- Use one semantic `density` across controls in the same row: `compact` is 32px, `default` is 36px, and `comfortable` is 40px.
- Controls share one size scale: `sm` 32px, `md` 36px, `lg` 40px, plus `xl` 48px and `2xl` 52px for buttons and `xs` 28px for icon buttons. Icon-only buttons take the matching `icon-*` size: `icon-md` (36px) beside md controls. `size="icon"` is the 40px lg square, not the default. The same size name is the same height on Input, Select, Button, Button Group and Toolbar, so give every field and button in a row the same `size`, or set the same `density` on all of them (`compact` = `sm`, `default` = `md`, `comfortable` = `lg`). Every control defaults to `md` (36px), and size lists run smallest first. Standalone forms such as sign in or checkout use `lg` (40px) for every field and the submit button.
- Wrap each Sidebar section in `SidebarGroup`, with a `SidebarGroupLabel` for named sections such as "Support". A group label placed directly between menu items loses the section's top spacing.
- Do not align Banhaten controls with raw height, padding, radius, or font-size utilities. Width and responsive layout utilities are allowed.
- Form fields (`Input`, `InputGroup`, `Textarea`, `Select`, `NativeSelect`, `Autocomplete`, `DatePicker`, `DateRangePicker`) fill their container, so in a form card, grid column or `flex-col` stack they line up with a full-width submit button without a width class. In a flex row they keep a 320px default width (256px for date pickers); give one search field `flex-1` to take the free space, or give a field a width class such as `w-44`. Never shrink a field with a raw `w-[…px]` to make a row fit; let the row wrap.
- Use `DatePicker` or `DateRangePicker` for dates. Do not simulate calendar fields with `Input` or native date inputs.
- Pass explicit `leadingIcon` and `trailingIcon` nodes. Use `showAtSign` or `showInfo` only for those exact semantic affordances. The legacy `hasLeadingIcon` and `hasInformationIcon` flags are deprecated.
- Use `shortcutKeys={["Mod", "K"]}` on search inputs, `Shortcut` for one compact combined hint, or `KbdShortcut` when each physical key needs its own keycap. Never hard-code a single Command glyph for every platform.
- Use `SegmentedControl` for small mutually exclusive view, density, period, or numeric choices. Do not rebuild joined numeric buttons locally.
- Use functional `Select` for option menus. `ToolbarSelect` is only a trigger-shaped toolbar primitive.
- Preserve inherited `dir`; use logical spacing and alignment utilities for RTL-safe composition.

## Before finishing

Run `npx banhaten doctor` and inspect every diagnostic. Run `npx banhaten diff` before updating installed components, then execute the product's type, behavior, accessibility, and visual tests.

Canonical recipes live in `docs/design-system/form-recipes.md` in the Banhaten package.
