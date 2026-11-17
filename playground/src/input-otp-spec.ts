import { inputTokenNames } from "./input-spec"

export type InputOtpSize = "md" | "sm"
export type InputOtpVariant = "default" | "soft"
export type InputOtpState = "default" | "filled" | "error" | "disabled"
export type InputOtpDirection = "ltr" | "rtl"

export const inputOtpSizes: {
  id: InputOtpSize
  label: string
}[] = [
  { id: "md", label: "MD" },
  { id: "sm", label: "SM" },
]

export const inputOtpVariants: {
  id: InputOtpVariant
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "soft", label: "Soft" },
]

export const inputOtpStates: {
  id: InputOtpState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "filled", label: "Filled" },
  { id: "error", label: "Error" },
  { id: "disabled", label: "Disabled" },
]

export const inputOtpDirections: {
  id: InputOtpDirection
  label: string
}[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const inputOtpTokenNames = [
  ...inputTokenNames,
  "--bh-input-otp-width",
  "--bh-input-otp-group-gap",
  "--bh-input-otp-slot-gap",
  "--bh-input-otp-slot-sm-width",
  "--bh-input-otp-slot-md-width",
  "--bh-input-otp-separator-width",
  "--bh-input-otp-separator-height",
]
