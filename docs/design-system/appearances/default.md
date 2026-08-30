# Default Appearance

`default` is the baseline product appearance.

It should feel practical, calm, and balanced: a gray application background, white cards, modest radius, restrained elevation, and conservative spacing.

## Visual Character

- Application background is gray or off-white.
- Cards and primary content areas are white.
- Actions and controls have a modest radius.
- Spacing is comfortable but compact enough for daily product use.
- Elevation is subtle and used only to separate floating or raised elements.

## Token Direction

```ts
export const defaultAppearance = {
  content: {
    default: "#171717",
    primary: "#000000",
    subtle: "#404040",
    muted: "#737373",
    disabled: "#a3a3a3",
    inverse: "#ffffff",
    link: "#1d4ed8",
    linkHover: "#1e40af",
    onColor: "#ffffff",
    onLight: "#171717",
    onBrand: "#ffffff",
  },
  background: {
    app: "#f4f4f5",
    default: "#ffffff",
    card: "#ffffff",
    subtle: "#fafafa",
    muted: "#f5f5f5",
    disabled: "#e5e5e5",
    inverse: "#171717",
    overlay: "rgba(23, 23, 23, 0.48)",
    brand: "#171717",
    brandHover: "#262626",
    brandPressed: "#0a0a0a",
    selected: "#e5e7eb",
    hover: "#f5f5f5",
    pressed: "#e5e5e5",
  },
  border: {
    default: "#d4d4d4",
    subtle: "#e5e5e5",
    strong: "#a3a3a3",
    disabled: "#e5e5e5",
    focus: "#2563eb",
    brand: "#171717",
  },
  shape: {
    action: "10px",
    control: "10px",
    card: "12px",
    panel: "12px",
    modal: "16px",
    popover: "12px",
    badge: "999px",
    avatar: "999px",
  },
  density: {
    controlHeight: "40px",
    controlPaddingX: "14px",
    cardPadding: "20px",
    panelPadding: "20px",
    sectionGap: "24px",
    listRowHeight: "44px",
    tableRowHeight: "44px",
  },
  elevation: {
    card: "0 1px 2px rgba(0, 0, 0, 0.04)",
    panel: "0 1px 3px rgba(0, 0, 0, 0.06)",
    popover: "0 12px 28px rgba(0, 0, 0, 0.14)",
    modal: "0 24px 64px rgba(0, 0, 0, 0.20)",
    none: "none",
  },
};
```

## Component Impact

- Buttons: modest radius, dark primary action, balanced padding.
- Breadcrumbs: inline trails stay quiet; raised trails use `background.card`, `border.subtle`, and the modest control radius.
- Inputs: modest radius, visible but quiet border.
- Cards: white on gray app background, subtle border or shadow.
- Dividers: quiet 1px separators using `border.subtle`, with compact spacing around labels or inline actions.
- File uploads: subtle dashed drop zones with white queued rows, modest radius, and quiet row elevation.
- Modals and popovers: slightly more radius than inline components.
- Tables and lists: normal row height for readable operational screens.
