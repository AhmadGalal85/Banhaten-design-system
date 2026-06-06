export type SocialButtonPlatform =
  | "apple"
  | "facebook"
  | "google"
  | "linkedin"
  | "twitter"
  | "whatsapp"

export type SocialButtonVariant = "solid" | "outline"
export type SocialButtonState = "default" | "hover" | "focused"
export type SocialButtonSize = "default" | "icon"

export type SocialButtonPlatformSpec = {
  id: SocialButtonPlatform
  label: string
  labelEn: string
  labelAr: string
  width: {
    ltr: number
    rtl: number
  }
  solidBg: string
  solidHover: string
  solidBorder: string
  outlineIcon: string
}

export const socialButtonPlatforms: SocialButtonPlatformSpec[] = [
  {
    id: "apple",
    label: "Apple",
    labelEn: "Sign in with Apple",
    labelAr: "تسجيل الدخول باستخدام آبل",
    width: { ltr: 181, rtl: 222 },
    solidBg: "#101B2E",
    solidHover: "#34404D",
    solidBorder: "#37537A / 13%",
    outlineIcon: "#101B2E",
  },
  {
    id: "facebook",
    label: "Facebook",
    labelEn: "Sign in with Facebook",
    labelAr: "تسجيل الدخول باستخدام فيسبوك",
    width: { ltr: 210, rtl: 254 },
    solidBg: "#1877F2",
    solidHover: "#1465CE",
    solidBorder: "transparent",
    outlineIcon: "#1877F2",
  },
  {
    id: "google",
    label: "Google",
    labelEn: "Sign in with Google",
    labelAr: "تسجيل الدخول باستخدام جوجل",
    width: { ltr: 191, rtl: 239 },
    solidBg: "#101B2E",
    solidHover: "#34404D",
    solidBorder: "#164070 / 15%",
    outlineIcon: "multi-color",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    labelEn: "Sign in with LinkedIn",
    labelAr: "تسجيل الدخول باستخدام لينكد إن",
    width: { ltr: 200, rtl: 252 },
    solidBg: "#0077B7",
    solidHover: "#006BA5",
    solidBorder: "transparent",
    outlineIcon: "#0077B7",
  },
  {
    id: "twitter",
    label: "Twitter (new)",
    labelEn: "Sign in with Twitter",
    labelAr: "تسجيل الدخول باستخدام تويتر",
    width: { ltr: 190, rtl: 231 },
    solidBg: "#101B2E",
    solidHover: "#34404D",
    solidBorder: "#37537A / 13%",
    outlineIcon: "#101B2E",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    labelEn: "Sign in with WhatsApp",
    labelAr: "تسجيل الدخول باستخدام واتساب",
    width: { ltr: 214, rtl: 250 },
    solidBg: "#09B248",
    solidHover: "#08973D",
    solidBorder: "transparent",
    outlineIcon: "#09B248",
  },
]

export const socialButtonVariants: {
  id: SocialButtonVariant
  label: string
}[] = [
  { id: "solid", label: "Solid" },
  { id: "outline", label: "Outlined" },
]

export const socialButtonStates: {
  id: SocialButtonState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "focused", label: "Focused" },
]

export const socialButtonSizes: {
  id: SocialButtonSize
  label: string
  expectedSize: string
}[] = [
  { id: "default", label: "Label", expectedSize: "36px height" },
  { id: "icon", label: "Icon only", expectedSize: "36px square" },
]

export const socialButtonShadowSpecs = [
  {
    token: "--shadow-social-button",
    layers: 3,
    usage:
      "Default and hover social buttons: inset platform border ring plus shared component-default shadow.",
  },
  {
    token: "--shadow-social-button-focus-ring",
    layers: 1,
    usage: "Figma focus rectangle: 4px outside blue ring at 30% opacity.",
  },
  {
    token: "--shadow-social-button-focus",
    layers: 4,
    usage:
      "Focused social buttons: surface shadow plus the 4px Figma focus ring.",
  },
]

export const socialButtonTokenNames = [
  "--bh-social-button-height",
  "--bh-social-button-radius",
  "--bh-social-button-gap",
  "--bh-social-button-padding-x",
  "--bh-social-button-padding-y",
  "--bh-social-button-icon-size",
  "--bh-text-button-font-size",
  "--bh-text-button-line-height",
  "--bh-text-button-letter-spacing",
  "--bh-text-button-font-weight",
  "--shadow-social-button",
  "--shadow-social-button-focus-ring",
  "--shadow-social-button-focus",
  "--bh-border-focus",
  "--bh-control-default",
]
