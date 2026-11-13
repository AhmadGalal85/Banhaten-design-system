export type ModalSize = "sm" | "default" | "lg"
export type ModalDirection = "ltr" | "rtl"
export type ModalIntent = "default" | "warning" | "danger"

export type ModalSizeSpec = {
  id: ModalSize
  figmaLabel: string
  label: string
  nodeId: string
  width: string
  ltrHeight: string
  rtlHeight: string
}

export type ModalMatrixItem = {
  dir: ModalDirection
  height: number
  id: string
  size: ModalSize
  width: number
  x: number
  y: number
}

export const modalSizes: ModalSizeSpec[] = [
  {
    id: "sm",
    figmaLabel: "Small",
    label: "Small",
    nodeId: "227:5481",
    width: "440px",
    ltrHeight: "198px",
    rtlHeight: "198px",
  },
  {
    id: "default",
    figmaLabel: "Default",
    label: "Default",
    nodeId: "227:5487",
    width: "560px",
    ltrHeight: "198px",
    rtlHeight: "174px",
  },
  {
    id: "lg",
    figmaLabel: "Large",
    label: "Large",
    nodeId: "227:5493",
    width: "700px",
    ltrHeight: "198px",
    rtlHeight: "174px",
  },
]

export const modalDirections: { id: ModalDirection; label: string }[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const modalMatrixItems: ModalMatrixItem[] = [
  { id: "227:5481", size: "sm", dir: "ltr", x: 162, y: 139, width: 440, height: 198 },
  { id: "451:115183", size: "sm", dir: "rtl", x: 1083, y: 139, width: 440, height: 198 },
  { id: "227:5487", size: "default", dir: "ltr", x: 162, y: 462, width: 560, height: 198 },
  { id: "451:115189", size: "default", dir: "rtl", x: 1083, y: 462, width: 560, height: 174 },
  { id: "227:5493", size: "lg", dir: "ltr", x: 162, y: 785, width: 700, height: 198 },
  { id: "451:115195", size: "lg", dir: "rtl", x: 1083, y: 785, width: 700, height: 174 },
]

export const modalFeatureRows = [
  {
    name: "Header",
    value: "Icon, title, close",
    token: "--bh-text-heading-sm-semibold-*",
  },
  {
    name: "Body",
    value: "Message copy",
    token: "--bh-text-body-md-regular-*",
  },
  {
    name: "Footer",
    value: "Checkbox and two actions",
    token: "--bh-space-3xl-16 / --bh-space-4xl-20",
  },
  {
    name: "Divider",
    value: "Subtle separator",
    token: "--bh-border-subtle",
  },
  {
    name: "Confirm",
    value: "Alert-dialog role, safe focus, intent action",
    token: "--bh-content-danger-default / --bh-bg-danger-subtle",
  },
]

export const modalIntentRows = [
  {
    id: "default" satisfies ModalIntent,
    label: "Default",
    actionVariant: "default",
    iconToken: "--bh-content-subtle",
  },
  {
    id: "warning" satisfies ModalIntent,
    label: "Warning",
    actionVariant: "warning",
    iconToken: "--bh-content-warning-default",
  },
  {
    id: "danger" satisfies ModalIntent,
    label: "Danger",
    actionVariant: "danger",
    iconToken: "--bh-content-danger-default",
  },
]

export const modalTokenNames = [
  "--bh-bg-raised",
  "--bh-bg-backdrop",
  "--bh-bg-danger-subtle",
  "--bh-bg-warning-subtle",
  "--bh-border-subtle",
  "--bh-content-default",
  "--bh-content-danger-default",
  "--bh-content-subtle",
  "--bh-content-warning-default",
  "--bh-radius-2xl-12",
  "--bh-radius-full",
  "--bh-space-xs-4",
  "--bh-space-sm-6",
  "--bh-space-md-8",
  "--bh-space-lg-10",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-space-4xl-20",
  "--bh-space-5xl-24",
  "--bh-space-6xl-32",
  "--bh-space-8xl-48",
  "--bh-space-9xl-64",
  "--bh-text-heading-sm-semibold-font-size",
  "--bh-text-heading-sm-semibold-line-height",
  "--bh-text-heading-sm-semibold-font-weight",
  "--bh-text-body-md-regular-font-size",
  "--bh-text-body-md-regular-line-height",
  "--bh-text-body-md-regular-font-weight",
  "--elevation-component-default",
  "--elevation-button-focus",
  "--elevation-button-danger-focus",
]
