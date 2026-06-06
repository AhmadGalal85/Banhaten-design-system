export type AvatarSize = {
  id: "sm" | "default" | "lg" | "xl"
  label: string
  expectedSize: string
  fallbackFont: string
}

export const avatarSizes: AvatarSize[] = [
  { id: "sm", label: "Small", expectedSize: "32px", fallbackFont: "12px" },
  { id: "default", label: "Default", expectedSize: "40px", fallbackFont: "14px" },
  { id: "lg", label: "Large", expectedSize: "48px", fallbackFont: "14px" },
  { id: "xl", label: "Extra large", expectedSize: "64px", fallbackFont: "16px" },
]

export const avatarTokenNames = [
  "--muted",
  "--muted-foreground",
  "--secondary",
  "--secondary-foreground",
  "--primary",
  "--primary-foreground",
  "--success",
  "--warning",
  "--destructive",
  "--background",
  "--shadow-avatar-badge",
]
