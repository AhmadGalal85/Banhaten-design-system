export type AvatarSizeId =
  | "2xs"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"

export type AvatarSize = {
  id: AvatarSizeId
  label: string
  expectedSize: string
  fallbackFont: string
}

export type AvatarStatusId =
  | "offline"
  | "busy"
  | "blocked"
  | "available"
  | "away"

export type AvatarActionId = "custom" | "edit" | "verified" | "remove"

export const avatarSizes: AvatarSize[] = [
  { id: "2xs", label: "2XSmall", expectedSize: "16px", fallbackFont: "9px" },
  { id: "xs", label: "XSmall", expectedSize: "20px", fallbackFont: "10px" },
  { id: "sm", label: "Small", expectedSize: "24px", fallbackFont: "12px" },
  { id: "md", label: "Medium", expectedSize: "32px", fallbackFont: "12px" },
  { id: "lg", label: "Large", expectedSize: "36px", fallbackFont: "14px" },
  { id: "xl", label: "XLarge", expectedSize: "40px", fallbackFont: "14px" },
  { id: "2xl", label: "2XLarge", expectedSize: "48px", fallbackFont: "14px" },
  { id: "3xl", label: "3XLarge", expectedSize: "56px", fallbackFont: "16px" },
  { id: "4xl", label: "4XLarge", expectedSize: "64px", fallbackFont: "16px" },
]

export const avatarStatuses: { id: AvatarStatusId; label: string }[] = [
  { id: "offline", label: "Offline" },
  { id: "busy", label: "Busy" },
  { id: "blocked", label: "Blocked" },
  { id: "available", label: "Available" },
  { id: "away", label: "Away" },
]

export const avatarActions: { id: AvatarActionId; label: string }[] = [
  { id: "custom", label: "Custom" },
  { id: "edit", label: "Edit" },
  { id: "verified", label: "Verified" },
  { id: "remove", label: "Remove" },
]

export const avatarTokenNames = [
  "--bh-avatar-size-2xs",
  "--bh-avatar-size-xs",
  "--bh-avatar-size-sm",
  "--bh-avatar-size-md",
  "--bh-avatar-size-lg",
  "--bh-avatar-size-xl",
  "--bh-avatar-size-2xl",
  "--bh-avatar-size-3xl",
  "--bh-avatar-size-4xl",
  "--bh-avatar-fallback-font-size-2xs",
  "--bh-avatar-fallback-font-size-xs",
  "--bh-avatar-fallback-font-size-sm",
  "--bh-avatar-fallback-font-size-md",
  "--bh-avatar-fallback-font-size-lg",
  "--bh-avatar-fallback-font-size-xl",
  "--bh-avatar-fallback-font-size-2xl",
  "--bh-avatar-fallback-font-size-3xl",
  "--bh-avatar-fallback-font-size-4xl",
  "--bh-avatar-icon-size-2xs",
  "--bh-avatar-icon-size-xs",
  "--bh-avatar-icon-size-sm",
  "--bh-avatar-icon-size-md",
  "--bh-avatar-icon-size-lg",
  "--bh-avatar-icon-size-xl",
  "--bh-avatar-icon-size-2xl",
  "--bh-avatar-icon-size-3xl",
  "--bh-avatar-icon-size-4xl",
  "--bh-avatar-status-size-tiny",
  "--bh-avatar-status-size-xsmall",
  "--bh-avatar-status-size-small",
  "--bh-avatar-status-size-medium",
  "--bh-avatar-status-size-large",
  "--bh-avatar-status-size-xlarge",
  "--bh-avatar-status-ring-thin",
  "--bh-avatar-status-ring-default",
  "--bh-avatar-action-size-tiny",
  "--bh-avatar-action-size-xsmall",
  "--bh-avatar-action-size-small",
  "--bh-avatar-action-size-medium",
  "--bh-avatar-action-size-large",
  "--bh-avatar-action-size-xlarge",
  "--bh-avatar-action-size-2xl",
  "--bh-avatar-action-size-3xl",
  "--bh-avatar-action-size-4xl",
  "--bh-avatar-action-icon-size-tiny",
  "--bh-avatar-action-icon-size-xsmall",
  "--bh-avatar-action-icon-size-small",
  "--bh-avatar-action-icon-size-medium",
  "--bh-avatar-action-icon-size-large",
  "--bh-avatar-action-icon-size-xlarge",
  "--bh-avatar-action-icon-size-2xl",
  "--bh-avatar-action-icon-size-3xl",
  "--bh-avatar-action-icon-size-4xl",
  "--bh-bg-neutral-subtle",
  "--bh-bg-neutral-medium",
  "--bh-bg-neutral-default",
  "--bh-bg-success-default",
  "--bh-bg-accent-red-default",
  "--bh-bg-accent-golden-default",
  "--bh-bg-accent-sky-default",
  "--bh-interactive-brand-default",
  "--bh-interactive-danger-default",
  "--bh-content-subtle",
  "--bh-content-on-brand",
  "--bh-bg-default",
  "--elevation-avatar-badge",
]
