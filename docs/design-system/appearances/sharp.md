# Sharp Appearance

`sharp` is the precise appearance.

It should feel structured, architectural, and efficient: square edges, tighter spacing, stronger borders, flatter surfaces, and minimal elevation.

## Visual Character

- Application background can be white or a very light gray.
- Cards are flat panels with clear borders.
- Radius is zero or nearly zero across most UI.
- Spacing is tighter than `default`.
- Borders carry most of the separation work.
- Elevation is reserved for overlays only.

## Token Direction

```ts
export const sharpAppearance = {
  content: {
    default: "#111111",
    primary: "#000000",
    subtle: "#3f3f46",
    muted: "#6b7280",
    disabled: "#9ca3af",
    inverse: "#ffffff",
    link: "#7c2d12",
    linkHover: "#431407",
    onColor: "#ffffff",
    onLight: "#111111",
    onBrand: "#ffffff",
  },
  background: {
    app: "#f7f7f7",
    default: "#ffffff",
    card: "#ffffff",
    subtle: "#f9fafb",
    muted: "#f3f4f6",
    disabled: "#e5e7eb",
    inverse: "#111111",
    overlay: "rgba(17, 17, 17, 0.52)",
    brand: "#111111",
    brandHover: "#262626",
    brandPressed: "#000000",
    selected: "#e5e7eb",
    hover: "#f3f4f6",
    pressed: "#e5e7eb",
  },
  border: {
    default: "#c7c7c7",
    subtle: "#dedede",
    strong: "#737373",
    disabled: "#dedede",
    focus: "#111111",
    brand: "#111111",
  },
  shape: {
    action: "0px",
    control: "0px",
    card: "0px",
    panel: "0px",
    modal: "0px",
    popover: "0px",
    badge: "2px",
    avatar: "0px",
  },
  density: {
    controlHeight: "38px",
    controlPaddingX: "12px",
    cardPadding: "16px",
    panelPadding: "16px",
    sectionGap: "20px",
    listRowHeight: "40px",
    tableRowHeight: "38px",
  },
  elevation: {
    card: "none",
    panel: "none",
    popover: "0 12px 24px rgba(0, 0, 0, 0.18)",
    modal: "0 20px 56px rgba(0, 0, 0, 0.24)",
    none: "none",
  },
};
```

## Component Impact

- Buttons: square edges, compact padding, strong hover and pressed states.
- Breadcrumbs: raised trails use square or near-square corners with tight separator rhythm.
- Inputs: square controls with clear border states.
- Cards: flat panels with borders instead of visible rounding.
- Dividers: clear 1px separators using `border.subtle`, with square action treatment and tight spacing.
- File uploads: precise dashed drop zones, square queued rows, tighter spacing, and border-led error states.
- Modals and popovers: square containers with overlay separation.
- Tables and lists: denser rows for scanning and comparison.
