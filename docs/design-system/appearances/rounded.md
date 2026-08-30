# Rounded Appearance

`rounded` is the softer appearance.

It should feel open, approachable, and more polished: a white application background, larger radii, softer borders, relaxed spacing, and less visual heaviness.

## Visual Character

- Application background is white.
- Cards use white or near-white backgrounds with light borders.
- Primary actions can be pill-shaped.
- Panels and cards have visibly larger radius.
- Spacing is a little more relaxed than `default`.
- Elevation is soft and optional.

## Token Direction

```ts
export const roundedAppearance = {
  content: {
    default: "#18181b",
    primary: "#09090b",
    subtle: "#52525b",
    muted: "#71717a",
    disabled: "#a1a1aa",
    inverse: "#ffffff",
    link: "#0f766e",
    linkHover: "#115e59",
    onColor: "#ffffff",
    onLight: "#18181b",
    onBrand: "#ffffff",
  },
  background: {
    app: "#ffffff",
    default: "#ffffff",
    card: "#ffffff",
    subtle: "#fafafa",
    muted: "#f6f7f7",
    disabled: "#e4e4e7",
    inverse: "#18181b",
    overlay: "rgba(24, 24, 27, 0.42)",
    brand: "#0f766e",
    brandHover: "#115e59",
    brandPressed: "#134e4a",
    selected: "#ccfbf1",
    hover: "#f4f7f6",
    pressed: "#e7f3f0",
  },
  border: {
    default: "#dedede",
    subtle: "#eeeeee",
    strong: "#b8b8b8",
    disabled: "#e4e4e7",
    focus: "#0f766e",
    brand: "#0f766e",
  },
  shape: {
    action: "999px",
    control: "16px",
    card: "22px",
    panel: "24px",
    modal: "28px",
    popover: "20px",
    badge: "999px",
    avatar: "999px",
  },
  density: {
    controlHeight: "44px",
    controlPaddingX: "18px",
    cardPadding: "24px",
    panelPadding: "24px",
    sectionGap: "32px",
    listRowHeight: "48px",
    tableRowHeight: "48px",
  },
  elevation: {
    card: "0 8px 24px rgba(15, 23, 42, 0.06)",
    panel: "0 10px 32px rgba(15, 23, 42, 0.08)",
    popover: "0 18px 40px rgba(15, 23, 42, 0.16)",
    modal: "0 28px 72px rgba(15, 23, 42, 0.22)",
    none: "none",
  },
};
```

## Component Impact

- Buttons: pill-like primary and action buttons.
- Breadcrumbs: raised trails inherit the softer control radius and can use slightly more relaxed spacing.
- Inputs: rounded controls with slightly taller height.
- Cards: larger radius with light borders and soft separation.
- Dividers: quiet 1px separators using `border.subtle`, with softer action backgrounds and the preset control radius.
- File uploads: softer drop zones and queued rows, relaxed padding, and gentle borders.
- Modals and popovers: rounded, friendly containers.
- Tables and lists: slightly more vertical breathing room.
