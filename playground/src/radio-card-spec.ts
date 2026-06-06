import type { RadioCardDirection, RadioCardState, RadioCardType } from "@/components/ui/radio-card"

export type { RadioCardDirection, RadioCardState, RadioCardType }

export const radioCardTypes: {
  id: RadioCardType
  label: string
  ltrHeight: string
  rtlHeight: string
}[] = [
  {
    id: "with-icon",
    label: "With Icon",
    ltrHeight: "78px default / 80px states",
    rtlHeight: "80px",
  },
  {
    id: "icon-radio-right",
    label: "Icon Radio - Right",
    ltrHeight: "78px",
    rtlHeight: "78px",
  },
  {
    id: "payment",
    label: "Payment",
    ltrHeight: "80px",
    rtlHeight: "80px",
  },
  {
    id: "with-avatar",
    label: "With Avatar",
    ltrHeight: "80px",
    rtlHeight: "80px",
  },
  {
    id: "company-icon",
    label: "Company icon",
    ltrHeight: "80px",
    rtlHeight: "80px",
  },
  {
    id: "icon-radio-left",
    label: "Icon Radio - Left",
    ltrHeight: "98px",
    rtlHeight: "78px",
  },
  {
    id: "radio-label",
    label: "Radio + Label",
    ltrHeight: "56px",
    rtlHeight: "56px",
  },
]

export const radioCardStates: {
  id: RadioCardState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "active", label: "Active" },
  { id: "disabled", label: "Disabled" },
]

export const radioCardDirections: {
  id: RadioCardDirection
  label: string
}[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const radioCardTokenNames = [
  "--bh-bg-raised",
  "--bh-bg-raised-hover",
  "--bh-border-default",
  "--bh-border-brand-strong",
  "--bh-border-disabled",
  "--bh-border-input",
  "--bh-border-subtle",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-disabled",
  "--bh-interactive-radiobutton-default",
  "--bh-text-body-md-medium-font-size",
  "--bh-text-body-md-medium-line-height",
  "--bh-text-body-md-medium-letter-spacing",
  "--bh-text-body-md-medium-font-weight",
  "--bh-text-body-sm-regular-font-size",
  "--bh-text-body-sm-regular-line-height",
  "--bh-text-body-sm-regular-letter-spacing",
  "--bh-text-body-sm-regular-font-weight",
  "--bh-space-xxs-2",
  "--bh-space-xs-4",
  "--bh-space-lg-10",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-space-4xl-20",
  "--bh-space-7xl-40",
  "--bh-radius-xl-10",
  "--bh-radius-full",
  "--shadow-component-default",
  "--shadow-radio-card-surface",
  "--shadow-radio-card",
  "--shadow-radio-card-disabled",
  "--shadow-radio-control",
]
