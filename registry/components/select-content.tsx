import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  Add as AddIcon,
  Check as CheckIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Monitoring as MonitoringIcon,
  Person as PersonIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { cn } from "@/lib/utils"

type SelectItemType =
  | "default"
  | "icon"
  | "avatar"
  | "company"
  | "payment"
  | "dot"
type SelectStatusTone =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "brand"
  | "neutral"
type SelectIconName =
  | "check-fill"
  | "check-line"
  | "chevron-down"
  | "error"
  | "info"
  | "plus"
  | "user"

const selectStatusDot = cva(
  "block size-[var(--bh-select-status-dot-size)] rounded-[var(--bh-radius-full)]",
  {
    variants: {
      tone: {
        success: "bg-[var(--bh-bg-success-default)]",
        warning: "bg-[var(--bh-bg-warning-default)]",
        danger: "bg-[var(--bh-bg-danger-default)]",
        info: "bg-[var(--bh-bg-info-default)]",
        brand: "bg-[var(--bh-bg-brand-default)]",
        neutral: "bg-[var(--bh-bg-neutral-default)]",
      },
    },
    defaultVariants: {
      tone: "success",
    },
  }
)

type SelectItemAvatarProps = React.ComponentProps<"span"> & {
  alt?: string
  fallback?: React.ReactNode
  src?: string
}

function SelectItemAvatar({
  alt = "",
  className,
  fallback,
  src,
  ...props
}: SelectItemAvatarProps) {
  return (
    <span
      data-slot="select-item-avatar"
      className={cn(
        "relative flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center overflow-hidden rounded-[var(--bh-radius-full)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-accent-blue-soft)] text-[length:var(--bh-select-avatar-font-size)] font-[var(--bh-font-weight-semibold)] leading-none text-[var(--bh-content-accent-blue-strong)]",
        className
      )}
      {...props}
    >
      {src ? (
        <img alt={alt} className="size-full object-cover" src={src} />
      ) : fallback ? (
        <span aria-hidden={alt ? undefined : "true"}>{fallback}</span>
      ) : null}
    </span>
  )
}

type SelectItemCompanyLogoProps = React.ComponentProps<"span">

function SelectItemCompanyLogo({
  className,
  ...props
}: SelectItemCompanyLogoProps) {
  return (
    <span
      data-slot="select-item-company"
      className={cn(
        "flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-purple-soft)] text-[var(--bh-content-accent-purple-default)]",
        className
      )}
      {...props}
    >
      <MonitoringIcon
        aria-hidden="true"
        className="size-[var(--bh-select-company-icon-size)]"
        focusable="false"
      />
    </span>
  )
}

type SelectItemPaymentIconProps = React.ComponentProps<"span">

function SelectItemPaymentIcon({
  className,
  ...props
}: SelectItemPaymentIconProps) {
  return (
    <span
      data-slot="select-item-payment"
      className={cn(
        "flex h-[var(--bh-select-payment-height)] w-[var(--bh-select-payment-width)] shrink-0 items-center justify-center rounded-[var(--bh-select-payment-radius)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-always-white)] px-[var(--bh-select-payment-mark-offset)]",
        className
      )}
      {...props}
    >
      <svg aria-hidden="true" className="h-[var(--bh-select-payment-mark-size)] w-full" viewBox="0 0 32 20">
        <circle cx="10" cy="10" r="10" fill="var(--bh-select-payment-mark-red)" />
        <circle cx="22" cy="10" r="10" fill="var(--bh-select-payment-mark-yellow)" />
        <path d="M16 2a10 10 0 0 1 0 16 10 10 0 0 1 0-16Z" fill="var(--bh-select-payment-mark-orange)" />
      </svg>
    </span>
  )
}

type SelectItemStatusDotProps = React.ComponentProps<"span"> &
  VariantProps<typeof selectStatusDot>

function SelectItemStatusDot({
  className,
  tone,
  ...props
}: SelectItemStatusDotProps) {
  return (
    <span
      data-slot="select-item-dot-wrap"
      className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center p-[var(--bh-space-xxxs-1)]"
      {...props}
    >
      <span
        data-slot="select-item-dot"
        className={cn(selectStatusDot({ tone }), className)}
      />
    </span>
  )
}

const defaultSelectItemMedia: Partial<Record<SelectItemType, () => React.ReactNode>> = {
  avatar: () => <SelectItemAvatar />,
  company: () => <SelectItemCompanyLogo />,
  dot: () => <SelectItemStatusDot />,
  icon: () => <SelectIcon className="size-[var(--bh-select-item-icon-size)]" name="plus" />,
  payment: () => <SelectItemPaymentIcon />,
}

function getDefaultSelectItemMedia(itemType: SelectItemType) {
  return defaultSelectItemMedia[itemType]?.() ?? null
}

function SelectIcon({
  className,
  name,
}: {
  className?: string
  name: SelectIconName
}) {
  const iconClassName = cn("size-[var(--bh-select-icon-size)]", className)
  const iconProps = {
    "aria-hidden": true,
    className: iconClassName,
    focusable: false,
  } as const

  if (name === "user") {
    return <PersonIcon {...iconProps} />
  }

  if (name === "info") {
    return <InfoIcon {...iconProps} />
  }

  if (name === "error") {
    return <ErrorIcon {...iconProps} />
  }

  if (name === "chevron-down") {
    return <KeyboardArrowDownIcon {...iconProps} />
  }

  if (name === "plus") {
    return <AddIcon {...iconProps} />
  }

  if (name === "check-fill" || name === "check-line") {
    return <CheckIcon {...iconProps} />
  }

  return null
}

export {
  getDefaultSelectItemMedia,
  SelectIcon,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
}
export type { SelectIconName, SelectItemType, SelectStatusTone }
