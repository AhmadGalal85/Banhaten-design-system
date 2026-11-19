export type AlertStatus = "danger" | "success" | "warning" | "info" | "neutral"
export type AlertDirection = "ltr" | "rtl"
export type AlertLayout = "compact" | "expandable"

export type AlertStatusSpec = {
  id: AlertStatus
  label: string
  tone: string
  backgroundToken: string
  borderToken: string
  titleToken: string
  descriptionToken: string
}

export type AlertLayoutSpec = {
  id: AlertLayout
  label: string
  description: string
  width: string
  height: string
  rtlHeight: string
  padding: string
  radius: string
}

export const alertStatuses: AlertStatusSpec[] = [
  {
    id: "danger",
    label: "Danger",
    tone: "Error and destructive feedback",
    backgroundToken: "--bh-bg-danger-subtle",
    borderToken: "--bh-border-danger-subtle",
    titleToken: "--bh-content-danger-strong",
    descriptionToken: "--bh-content-danger-default",
  },
  {
    id: "success",
    label: "Success",
    tone: "Successful completion feedback",
    backgroundToken: "--bh-bg-success-subtle",
    borderToken: "--bh-border-success-subtle",
    titleToken: "--bh-content-success-strong",
    descriptionToken: "--bh-content-success-default",
  },
  {
    id: "warning",
    label: "Warning",
    tone: "Important caution feedback",
    backgroundToken: "--bh-bg-warning-subtle",
    borderToken: "--bh-border-warning-subtle",
    titleToken: "--bh-content-warning-strong",
    descriptionToken: "--bh-content-warning-default",
  },
  {
    id: "info",
    label: "Info",
    tone: "Informational feedback",
    backgroundToken: "--bh-bg-info-subtle",
    borderToken: "--bh-border-info-subtle",
    titleToken: "--bh-content-brand-strong",
    descriptionToken: "--bh-content-brand-default",
  },
  {
    id: "neutral",
    label: "Neutral",
    tone: "General notice feedback",
    backgroundToken: "--bh-bg-neutral-subtle",
    borderToken: "--bh-border-subtle",
    titleToken: "--bh-content-default",
    descriptionToken: "--bh-content-default",
  },
]

export const alertLayouts: AlertLayoutSpec[] = [
  {
    id: "compact",
    label: "Compact",
    description: "Single-line alert with title, one action, and close control.",
    width: "470px",
    height: "56px",
    rtlHeight: "56px",
    padding: "16px",
    radius: "8px",
  },
  {
    id: "expandable",
    label: "Expandable",
    description: "Multi-line alert with description and two inline actions.",
    width: "500px",
    height: "Content-sized",
    rtlHeight: "Content-sized",
    padding: "20px 16px",
    radius: "10px",
  },
]

export const alertDirections: { id: AlertDirection; label: string }[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const alertTokenNames = [
  "--bh-bg-danger-subtle",
  "--bh-bg-success-subtle",
  "--bh-bg-warning-subtle",
  "--bh-bg-info-subtle",
  "--bh-bg-neutral-subtle",
  "--bh-border-danger-subtle",
  "--bh-border-success-subtle",
  "--bh-border-warning-subtle",
  "--bh-border-info-subtle",
  "--bh-border-subtle",
  "--bh-border-default",
  "--bh-content-danger-strong",
  "--bh-content-success-strong",
  "--bh-content-warning-strong",
  "--bh-content-brand-strong",
  "--bh-content-default",
  "--bh-radius-lg-8",
  "--bh-radius-xl-10",
  "--bh-space-md-8",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-space-4xl-20",
]
