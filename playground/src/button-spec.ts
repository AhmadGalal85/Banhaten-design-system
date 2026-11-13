export type ButtonVariant = {
  id:
    | "default"
    | "secondary"
    | "soft"
    | "outline"
    | "ghost"
    | "ghost-primary"
    | "danger"
    | "soft-danger"
    | "white"
    | "success"
    | "warning"
    | "link"
  label: string
  arabic: string
  shadow: "raised" | "surface" | "soft" | "none"
}

export type ButtonSize = {
  id:
    | "xs"
    | "sm"
    | "default"
    | "lg"
    | "xl"
    | "icon-2xs"
    | "icon-xs"
    | "icon-sm"
    | "icon"
    | "icon-lg"
    | "icon-xl"
  label: string
  expectedHeight: string
  expectedPadding: string
}

export type ButtonState = {
  id: "default" | "hover" | "pressed" | "focused" | "disabled"
  label: string
}

export const buttonVariants: ButtonVariant[] = [
  { id: "default", label: "Primary", arabic: "انقر هنا", shadow: "raised" },
  { id: "secondary", label: "Secondary", arabic: "انقر هنا", shadow: "surface" },
  { id: "soft", label: "Soft", arabic: "انقر هنا", shadow: "soft" },
  { id: "outline", label: "Outline", arabic: "انقر هنا", shadow: "none" },
  { id: "ghost", label: "Ghost", arabic: "انقر هنا", shadow: "none" },
  {
    id: "ghost-primary",
    label: "Ghost Primary",
    arabic: "انقر هنا",
    shadow: "none",
  },
  { id: "danger", label: "Danger", arabic: "انقر هنا", shadow: "raised" },
  {
    id: "soft-danger",
    label: "Soft Danger",
    arabic: "انقر هنا",
    shadow: "none",
  },
  { id: "white", label: "White", arabic: "انقر هنا", shadow: "none" },
  { id: "success", label: "Success", arabic: "انقر هنا", shadow: "raised" },
  { id: "warning", label: "Warning", arabic: "انقر هنا", shadow: "raised" },
  { id: "link", label: "Link", arabic: "انقر هنا", shadow: "none" },
]

export const buttonSizes: ButtonSize[] = [
  { id: "xs", label: "XS", expectedHeight: "32px", expectedPadding: "6px" },
  { id: "sm", label: "Small", expectedHeight: "36px", expectedPadding: "8px" },
  { id: "default", label: "Medium", expectedHeight: "40px", expectedPadding: "10px" },
  { id: "lg", label: "Large", expectedHeight: "48px", expectedPadding: "12px" },
  { id: "xl", label: "XL", expectedHeight: "52px", expectedPadding: "12px" },
  { id: "icon-2xs", label: "Icon 2XS", expectedHeight: "28px", expectedPadding: "0" },
  { id: "icon-xs", label: "Icon XS", expectedHeight: "32px", expectedPadding: "0" },
  { id: "icon-sm", label: "Icon SM", expectedHeight: "36px", expectedPadding: "0" },
  { id: "icon", label: "Icon MD", expectedHeight: "40px", expectedPadding: "0" },
  { id: "icon-lg", label: "Icon LG", expectedHeight: "48px", expectedPadding: "0" },
  { id: "icon-xl", label: "Icon XL", expectedHeight: "52px", expectedPadding: "0" },
]

export const buttonStates: ButtonState[] = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "pressed", label: "Pressed" },
  { id: "focused", label: "Focused" },
  { id: "disabled", label: "Disabled" },
]

export const shadowSpecs = [
  {
    token: "--elevation-button-raised",
    layers: 3,
    usage:
      "Primary and danger filled buttons: top transparent inset, bottom inset, and subtle raised drop shadow.",
  },
  {
    token: "--elevation-button-surface",
    layers: 2,
    usage: "Shared surface lift: bottom inset stacked above the subtle drop shadow.",
  },
  {
    token: "--elevation-button-secondary",
    layers: 3,
    usage:
      "Secondary buttons: default border ring stacked above the surface inset and drop shadow.",
  },
  {
    token: "--elevation-button-soft",
    layers: 1,
    usage: "Soft button transparent top inset from Figma.",
  },
  {
    token: "--elevation-button-focus",
    layers: 1,
    usage: "Figma focus rectangle: 4px outside brand ring at 20% opacity.",
  },
  {
    token: "--elevation-button-secondary-focus",
    layers: 4,
    usage:
      "Focused secondary buttons: secondary surface stack plus the 4px Figma focus ring.",
  },
  {
    token: "--elevation-button-danger-focus",
    layers: 1,
    usage: "Figma danger focus rectangle: 4px outside red ring at 20% opacity.",
  },
]

export const tokenNames = [
  "--bh-font-family",
  "--font-sans",
  "--bh-text-button-font-size",
  "--bh-text-button-line-height",
  "--bh-text-button-letter-spacing",
  "--bh-text-button-font-weight",
  "--bh-text-body-md-font-size",
  "--bh-text-body-md-line-height",
  "--bh-text-body-md-letter-spacing",
  "--bh-text-body-md-medium-font-weight",
  "--primary",
  "--primary-hover",
  "--primary-pressed",
  "--primary-foreground",
  "--secondary",
  "--secondary-hover",
  "--secondary-pressed",
  "--secondary-foreground",
  "--soft",
  "--soft-hover",
  "--soft-pressed",
  "--ghost",
  "--ghost-hover",
  "--ghost-pressed",
  "--destructive",
  "--destructive-hover",
  "--destructive-pressed",
  "--destructive-soft",
  "--destructive-soft-hover",
  "--destructive-soft-pressed",
  "--destructive-soft-foreground",
  "--destructive-foreground",
  "--outline",
  "--outline-hover",
  "--outline-pressed",
  "--border",
  "--ring",
  "--danger-ring",
  "--radius",
  "--radius-sm",
  "--radius-md",
  "--radius-lg",
  "--radius-xl",
  "--elevation-button",
  "--elevation-button-raised",
  "--elevation-button-surface",
  "--elevation-button-secondary",
  "--elevation-button-soft",
  "--elevation-button-focus",
  "--elevation-button-secondary-focus",
  "--elevation-button-danger-focus",
  "--elevation-button-hover",
  "--elevation-button-active",
  "--bh-button-close-xs-size",
  "--bh-button-close-sm-size",
  "--bh-button-close-md-size",
  "--bh-button-close-lg-size",
  "--bh-button-close-xs-icon-size",
  "--bh-button-close-sm-icon-size",
  "--bh-button-close-md-icon-size",
  "--bh-button-close-lg-icon-size",
  "--elevation-component-focus-ring-sm",
]
