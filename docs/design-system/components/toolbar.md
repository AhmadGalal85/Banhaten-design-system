# Toolbar

Toolbar is the token-built implementation of the Figma `Filter Toolbar` component set. It supports eight filter/action layouts, desktop and mobile wrapping, and inherited LTR/RTL direction.

## Install

```bash
npx banhaten add toolbar
```

## Anatomy

- `Toolbar`: root layout surface with `inline`, `split`, `stack`, and `wrap` modes.
- `ToolbarSection`: grouped start, end, wrapped, or stacked control regions.
- `ToolbarSearch`: tokenized search input using Banhaten input height, radius, typography, and focus ring.
- `ToolbarSelect`: button-backed filter trigger using select/input tokens.
- `ToolbarButton`: toolbar action button built with the same Slot and text-label construction as Button.
- `ToolbarIconButton`, `ToolbarFilterButton`, `ToolbarMoreButton`: icon action helpers.
- `ToolbarBadge`: selected-count or applied-filter metadata.
- `ToolbarText` and `ToolbarSpacer`: supporting label and layout slots.

## Example

```tsx
import {
  Toolbar,
  ToolbarButton,
  ToolbarFilterButton,
  ToolbarMoreButton,
  ToolbarSearch,
  ToolbarSection,
  ToolbarSelect,
} from "@/components/ui/toolbar"

export function Example() {
  return (
    <Toolbar layout="split" wrap>
      <ToolbarSection grow wrap>
        <ToolbarSearch aria-label="Search objects" />
        <ToolbarSelect value="Status" />
        <ToolbarSelect value="Owner" />
        <ToolbarFilterButton />
      </ToolbarSection>
      <ToolbarSection align="end" wrap>
        <ToolbarMoreButton />
        <ToolbarButton variant="soft">Export</ToolbarButton>
        <ToolbarButton>Create Object</ToolbarButton>
      </ToolbarSection>
    </Toolbar>
  )
}
```

## Token Contract

Toolbar styling is derived from the existing control tokens: `--bh-input-lg-height`, `--bh-input-radius`, `--bh-input-width`, `--bh-select-width`, `--bh-space-xl-12`, `--bh-space-3xl-16`, `--bh-control-default`, input/select/button shadows, and semantic content/interactive tokens.

## RTL

Set `dir="rtl"` on `Toolbar` or inherit it from the document. Sections, fields, button labels, badges, and search text use logical spacing and `dir="auto"` for mixed-language labels.
