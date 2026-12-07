"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"
import { cva, type VariantProps } from "class-variance-authority"
import {
  Add as AddIcon,
  Block as BlockIcon,
  Close as CloseIcon,
  Person as PersonIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import {
  Edit as EditFilledIcon,
  Verified as VerifiedFilledIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { cn } from "@/lib/utils"

const avatarSizeVariants = {
  "2xs":
    "[--bh-avatar-size:var(--bh-avatar-size-2xs)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-2xs)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-2xs)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-sm)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-thin)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-sm)]",
  xs: "[--bh-avatar-size:var(--bh-avatar-size-xs)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-xs)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-xs)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-sm)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-thin)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-sm)]",
  sm: "[--bh-avatar-size:var(--bh-avatar-size-sm)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-sm)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-sm)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-sm)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-thin)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-sm)]",
  md: "[--bh-avatar-size:var(--bh-avatar-size-md)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-md)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-md)] [--bh-avatar-icon-slot-size:var(--bh-icon-slot-size-default)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-md)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-default)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-md)]",
  lg: "[--bh-avatar-size:var(--bh-avatar-size-lg)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-lg)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-lg)] [--bh-avatar-icon-slot-size:var(--bh-icon-slot-size-default)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-md)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-default)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-md)]",
  default:
    "[--bh-avatar-size:var(--bh-avatar-size-xl)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-xl)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-xl)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-lg)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-default)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-md)]",
  xl: "[--bh-avatar-size:var(--bh-avatar-size-xl)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-xl)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-xl)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-lg)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-default)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-md)]",
  "2xl":
    "[--bh-avatar-size:var(--bh-avatar-size-2xl)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-2xl)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-2xl)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-lg)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-default)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-md)]",
  "3xl":
    "[--bh-avatar-size:var(--bh-avatar-size-3xl)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-3xl)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-3xl)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-lg)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-default)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-md)]",
  "4xl":
    "[--bh-avatar-size:var(--bh-avatar-size-4xl)] [--bh-avatar-fallback-size:var(--bh-avatar-fallback-font-size-4xl)] [--bh-avatar-icon-size:var(--bh-avatar-icon-size-4xl)] [--bh-avatar-icon-slot-size:var(--bh-avatar-icon-size)] [--bh-avatar-group-overlap:var(--bh-avatar-group-overlap-lg)] [--bh-avatar-group-ring:var(--bh-avatar-group-ring-default)] [--bh-avatar-rounded-radius:var(--bh-avatar-radius-rounded-lg)]",
} as const

type AvatarSize = keyof typeof avatarSizeVariants

// Below md (32px) an avatar is too small for legible initials, so text
// fallbacks render the user icon instead.
const iconOnlyAvatarSizes: ReadonlySet<AvatarSize> = new Set([
  "2xs",
  "xs",
  "sm",
])

const AvatarSizeContext = React.createContext<AvatarSize | undefined>(
  undefined
)

const arabicScript = /\p{Script=Arabic}/u
const letterOrNumber = /[\p{L}\p{N}]/u

function firstLetter(word: string) {
  return Array.from(word).find((character) => letterOrNumber.test(character)) ?? ""
}

/**
 * Initials for a name: first and last name ("Ahmed Galal" → "AG"), one letter
 * for a single name, and one letter for Arabic names, whose letters join into
 * a word when two are shown.
 */
function getAvatarInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)

  if (words.length === 0) {
    return ""
  }

  if (arabicScript.test(name) || words.length === 1) {
    return firstLetter(words[0]).toLocaleUpperCase()
  }

  return (
    firstLetter(words[0]) + firstLetter(words[words.length - 1])
  ).toLocaleUpperCase()
}

function normalizeInitials(text: string) {
  const value = text.trim()

  if (/\s/.test(value)) {
    return getAvatarInitials(value)
  }

  if (arabicScript.test(value)) {
    return firstLetter(value)
  }

  return Array.from(value).slice(0, 2).join("")
}

function textContent(children: React.ReactNode): string | null {
  if (typeof children === "string" || typeof children === "number") {
    return String(children)
  }

  if (
    Array.isArray(children) &&
    children.length > 0 &&
    children.every(
      (child) => typeof child === "string" || typeof child === "number"
    )
  ) {
    return children.join("")
  }

  return null
}

const avatarVariants = cva(
  "relative flex size-[var(--bh-avatar-size)] shrink-0 items-center justify-center overflow-visible rounded-[var(--bh-avatar-radius)] [--bh-avatar-radius:var(--bh-radius-full)]",
  {
    variants: {
      size: avatarSizeVariants,
      shape: {
        circular:
          "[--bh-avatar-radius:var(--bh-radius-full)] [--bh-avatar-status-x:var(--bh-avatar-status-x-circular)] [--bh-avatar-status-y:var(--bh-avatar-status-y-circular)] [--bh-avatar-action-x:var(--bh-avatar-action-x-circular)] [--bh-avatar-action-y:var(--bh-avatar-action-y-circular)]",
        // Figma Avatar Rounded: 6 up to sm, 8 from md to 3xl, 10 at 4xl.
        rounded:
          "[--bh-avatar-radius:var(--bh-avatar-rounded-radius,var(--bh-radius-lg-8))] [--bh-avatar-status-x:var(--bh-avatar-status-x-rounded)] [--bh-avatar-status-y:var(--bh-avatar-status-y-rounded)] [--bh-avatar-action-x:var(--bh-avatar-action-x-rounded)] [--bh-avatar-action-y:var(--bh-avatar-action-y-rounded)]",
      },
    },
    defaultVariants: {
      size: "default",
      shape: "circular",
    },
  }
)

const avatarFallbackVariants = cva(
  "flex size-full items-center justify-center rounded-[var(--bh-avatar-radius,var(--bh-radius-full))] bg-[var(--bh-bg-neutral-subtle)] text-[length:var(--bh-avatar-fallback-size,var(--bh-text-body-sm-medium-font-size))] font-[var(--bh-font-weight-semibold)] leading-none text-[var(--bh-content-default)] whitespace-nowrap",
  {
    variants: {
      size: avatarSizeVariants,
    },
    defaultVariants: {
      size: "default",
    },
  }
)

const avatarIconVariants = cva(
  "flex size-full items-center justify-center rounded-[var(--bh-avatar-radius,var(--bh-radius-full))] bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-default)]",
  {
    variants: {
      size: avatarSizeVariants,
    },
    defaultVariants: {
      size: "default",
    },
  }
)

// Figma Avatar: the status dot's center sits on the avatar's edge, about 38°
// below the inline-end side of a circle (and near the corner of a rounded
// square), with an inside ring cut from the surface color.
const avatarStatusVariants = cva(
  "absolute start-[calc(var(--bh-avatar-status-x,var(--bh-avatar-status-x-circular))_-_var(--bh-avatar-status-size)_/_2)] top-[calc(var(--bh-avatar-status-y,var(--bh-avatar-status-y-circular))_-_var(--bh-avatar-status-size)_/_2)] flex size-[var(--bh-avatar-status-size)] items-center justify-center rounded-[var(--bh-radius-full)] border-[length:var(--bh-avatar-status-ring)] border-[var(--bh-bg-default)] shadow-[var(--elevation-avatar-badge)]",
  {
    variants: {
      size: {
        tiny:
          "[--bh-avatar-status-size:var(--bh-avatar-status-size-tiny)] [--bh-avatar-status-ring:var(--bh-avatar-status-ring-tiny)]",
        xsmall:
          "[--bh-avatar-status-size:var(--bh-avatar-status-size-xsmall)] [--bh-avatar-status-ring:var(--bh-avatar-status-ring-xsmall)]",
        small:
          "[--bh-avatar-status-size:var(--bh-avatar-status-size-small)] [--bh-avatar-status-ring:var(--bh-avatar-status-ring-small)]",
        medium:
          "[--bh-avatar-status-size:var(--bh-avatar-status-size-medium)] [--bh-avatar-status-ring:var(--bh-avatar-status-ring-medium)]",
        large:
          "[--bh-avatar-status-size:var(--bh-avatar-status-size-large)] [--bh-avatar-status-ring:var(--bh-avatar-status-ring-large)]",
        xlarge:
          "[--bh-avatar-status-size:var(--bh-avatar-status-size-xlarge)] [--bh-avatar-status-ring:var(--bh-avatar-status-ring-xlarge)]",
      },
      status: {
        offline: "bg-[var(--bh-bg-neutral-medium)]",
        busy: "bg-[var(--bh-bg-accent-red-default)]",
        blocked:
          "bg-[var(--bh-bg-default)] text-[var(--bh-bg-accent-red-default)] ring-[var(--bh-border-width-default)] ring-inset ring-[var(--bh-bg-accent-red-default)]",
        available: "bg-[var(--bh-bg-success-default)]",
        away: "bg-[var(--bh-bg-accent-golden-default)]",
      },
    },
    defaultVariants: {
      size: "medium",
      status: "available",
    },
  }
)

// Figma Avatar call to action: the badge's center sits on the avatar's edge,
// about 48° above the inline-end side of a circle (near the corner of a
// rounded square). A colored circle sits inside a ring cut from the surface,
// like the status dot.
const avatarActionVariants = cva(
  "absolute start-[calc(var(--bh-avatar-action-x,var(--bh-avatar-action-x-circular))_-_var(--bh-avatar-action-size)_/_2)] top-[calc(var(--bh-avatar-action-y,var(--bh-avatar-action-y-circular))_-_var(--bh-avatar-action-size)_/_2)] flex size-[var(--bh-avatar-action-size)] items-center justify-center rounded-[var(--bh-radius-full)] border-[length:var(--bh-avatar-action-ring)] border-[var(--bh-bg-default)] text-[var(--bh-content-on-color)]",
  {
    variants: {
      size: {
        tiny:
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-tiny)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-tiny)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-tiny)]",
        xsmall:
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-xsmall)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-xsmall)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-xsmall)]",
        small:
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-small)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-small)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-small)]",
        medium:
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-medium)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-medium)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-medium)]",
        large:
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-large)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-large)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-large)]",
        xlarge:
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-xlarge)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-xlarge)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-xlarge)]",
        "2xl":
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-2xl)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-2xl)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-2xl)]",
        "3xl":
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-3xl)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-3xl)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-3xl)]",
        "4xl":
          "[--bh-avatar-action-size:var(--bh-avatar-action-size-4xl)] [--bh-avatar-action-icon-size:var(--bh-avatar-action-icon-size-4xl)] [--bh-avatar-action-ring:var(--bh-avatar-action-ring-4xl)]",
      },
      type: {
        custom: "bg-[var(--bh-bg-neutral-default)]",
        edit: "bg-[var(--bh-bg-accent-blue-default)]",
        remove: "bg-[var(--bh-bg-danger-default)]",
        verified:
          "border-0 bg-transparent p-0 text-[var(--bh-bg-accent-sky-default)] shadow-none",
      },
    },
    defaultVariants: {
      size: "medium",
      type: "custom",
    },
  }
)

function Avatar({
  "aria-label": ariaLabel,
  className,
  role,
  size,
  shape,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants>) {
  return (
    <AvatarSizeContext.Provider value={size ?? "default"}>
      <AvatarPrimitive.Root
        aria-label={ariaLabel}
        data-slot="avatar"
        data-size={size ?? "default"}
        data-shape={shape ?? "circular"}
        role={role ?? (ariaLabel ? "img" : undefined)}
        className={cn(avatarVariants({ size, shape, className }))}
        {...props}
      />
    </AvatarSizeContext.Provider>
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        // Figma Image Wrap: a 1px inside hairline so light photos keep an edge on white surfaces.
        // An outline paints over the image; an inset shadow would sit under it.
        "size-full rounded-[var(--bh-avatar-radius,var(--bh-radius-full))] object-cover outline-solid outline-[length:var(--bh-avatar-image-border-width)] -outline-offset-[var(--bh-avatar-image-border-width)] outline-[var(--bh-avatar-image-border)]",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  children,
  size,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback> &
  VariantProps<typeof avatarFallbackVariants>) {
  const avatarSize = React.useContext(AvatarSizeContext)
  const resolvedSize = size ?? avatarSize ?? "default"
  const text = textContent(children)
  const initials = text === null ? null : normalizeInitials(text)
  const showIcon =
    initials !== null && iconOnlyAvatarSizes.has(resolvedSize)

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      data-content={
        text === null ? "custom" : showIcon ? "icon" : "initials"
      }
      className={cn(avatarFallbackVariants({ size: resolvedSize, className }))}
      {...props}
    >
      {showIcon ? (
        <>
          <PersonIcon
            aria-hidden="true"
            className="size-[var(--bh-avatar-icon-size)] shrink-0"
          />
          {initials ? <span className="sr-only">{initials}</span> : null}
        </>
      ) : initials !== null ? (
        initials
      ) : (
        children
      )}
    </AvatarPrimitive.Fallback>
  )
}

function AvatarIcon({
  className,
  children,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof avatarIconVariants>) {
  const avatarSize = React.useContext(AvatarSizeContext)

  return (
    <span
      aria-hidden={props["aria-label"] ? undefined : true}
      data-slot="avatar-icon"
      className={cn(
        avatarIconVariants({ size: size ?? avatarSize, className })
      )}
      {...props}
    >
      <span
        data-slot="avatar-icon-slot"
        className="flex size-[var(--bh-avatar-icon-slot-size,var(--bh-avatar-icon-size))] shrink-0 items-center justify-center [&_svg]:size-[var(--bh-avatar-icon-size)]"
      >
        {children ?? (
          <PersonIcon
            aria-hidden="true"
          />
        )}
      </span>
    </span>
  )
}

function AvatarBadge({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute end-0 bottom-0 flex size-[var(--bh-space-xl-12)] items-center justify-center rounded-[var(--bh-radius-full)] border-[var(--bh-space-xxs-2)] border-[var(--bh-bg-default)] bg-[var(--bh-interactive-brand-default)] text-[var(--bh-content-on-brand)] shadow-[var(--elevation-avatar-badge)]",
        className
      )}
      {...props}
    />
  )
}

type AvatarStatusSize = NonNullable<VariantProps<typeof avatarStatusVariants>["size"]>
type AvatarActionSize = NonNullable<VariantProps<typeof avatarActionVariants>["size"]>

// Figma Avatar: each avatar size has its own Bottom (status) and Top (action)
// badge size. Bottom 6/8/10/14/14/16/16/20/20, Top 10/12/14/16/16/18/20/24/24
// from 2xs to 4xl. An explicit size prop still wins.
const avatarStatusSizeFor: Record<AvatarSize, AvatarStatusSize> = {
  "2xs": "tiny",
  xs: "xsmall",
  sm: "small",
  md: "medium",
  lg: "medium",
  default: "large",
  xl: "large",
  "2xl": "large",
  "3xl": "xlarge",
  "4xl": "xlarge",
}

const avatarActionSizeFor: Record<AvatarSize, AvatarActionSize> = {
  "2xs": "tiny",
  xs: "xsmall",
  sm: "small",
  md: "medium",
  lg: "medium",
  default: "large",
  xl: "large",
  "2xl": "xlarge",
  "3xl": "2xl",
  "4xl": "2xl",
}

function AvatarStatus({
  className,
  size,
  status,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof avatarStatusVariants>) {
  const avatarSize = React.useContext(AvatarSizeContext)
  const resolvedSize =
    size ?? (avatarSize ? avatarStatusSizeFor[avatarSize] : "medium")

  return (
    <span
      aria-hidden={props["aria-label"] ? undefined : true}
      data-slot="avatar-status"
      data-size={resolvedSize}
      data-status={status ?? "available"}
      className={cn(
        avatarStatusVariants({ size: resolvedSize, status, className })
      )}
      {...props}
    >
      {status === "blocked" ? (
        <BlockIcon
          aria-hidden="true"
          className="size-full"
        />
      ) : null}
    </span>
  )
}

function AvatarAction({
  className,
  children,
  size,
  type,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof avatarActionVariants>) {
  const avatarSize = React.useContext(AvatarSizeContext)
  const resolvedType = type ?? "custom"
  const resolvedSize =
    size ?? (avatarSize ? avatarActionSizeFor[avatarSize] : "medium")

  return (
    <span
      aria-hidden={props["aria-label"] ? undefined : true}
      data-slot="avatar-action"
      data-size={resolvedSize}
      data-type={resolvedType}
      className={cn(
        avatarActionVariants({ size: resolvedSize, type, className })
      )}
      {...props}
    >
      {children ?? <AvatarActionIcon type={resolvedType} />}
    </span>
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "flex items-center [&_[data-slot=avatar]]:-ms-[var(--bh-avatar-group-overlap)] [&_[data-slot=avatar]]:ring-[length:var(--bh-avatar-group-ring)] [&_[data-slot=avatar]]:ring-[var(--bh-bg-default)] [&_[data-slot=avatar]:first-child]:ms-[var(--bh-space-none)]",
        className
      )}
      {...props}
    />
  )
}

// Figma Avatar group stacked 1.2: the count is medium weight, body-2xs (12/16)
// on 32-36px avatars and body-sm (14/20) on 40px; larger stacks keep the
// initials size.
const avatarGroupCountText: Partial<Record<AvatarSize, string>> = {
  md: "text-[length:var(--bh-text-body-2xs-medium-font-size)]",
  lg: "text-[length:var(--bh-text-body-2xs-medium-font-size)]",
  default: "text-[length:var(--bh-text-body-sm-medium-font-size)]",
  xl: "text-[length:var(--bh-text-body-sm-medium-font-size)]",
  "2xl": "text-[length:var(--bh-avatar-fallback-size)]",
  "3xl": "text-[length:var(--bh-avatar-fallback-size)]",
  "4xl": "text-[length:var(--bh-avatar-fallback-size)]",
}

function AvatarGroupCount({
  className,
  children,
  dir,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof avatarVariants>) {
  // Below md a "+12" does not fit in the circle, so it sits as text after the
  // stack.
  if (iconOnlyAvatarSizes.has(size ?? "default")) {
    return (
      <span
        data-slot="avatar-group-count"
        data-placement="outside"
        className={cn(
          "ms-[var(--bh-space-sm-6)] inline-flex shrink-0 items-center text-[length:var(--bh-text-body-2xs-semibold-font-size)] leading-[var(--bh-text-body-2xs-semibold-line-height)] font-[var(--bh-font-weight-semibold)] whitespace-nowrap text-[var(--bh-content-subtle)]",
          className
        )}
        {...props}
      >
        <span dir={dir}>{children}</span>
      </span>
    )
  }

  return (
    <span
      data-slot="avatar-group-count"
      data-placement="inside"
      className={cn(
        avatarVariants({ size }),
        "-ms-[var(--bh-avatar-group-overlap)] bg-[var(--bh-bg-dim)] font-[var(--bh-font-weight-medium)] leading-none text-[var(--bh-content-default)] ring-[length:var(--bh-avatar-group-ring)] ring-[var(--bh-bg-default)]",
        avatarGroupCountText[size ?? "default"],
        className
      )}
      {...props}
    >
      <span dir={dir}>{children}</span>
    </span>
  )
}

function AvatarActionIcon({
  type,
}: {
  type: NonNullable<VariantProps<typeof avatarActionVariants>["type"]>
}) {
  if (type === "edit") {
    // Figma uses a filled pencil. The pencil fills more of its box than the
    // plus and close glyphs, so it renders at 70% to match Figma's size.
    return (
      <EditFilledIcon
        aria-hidden="true"
        className="size-[var(--bh-avatar-action-icon-size)] scale-70"
      />
    )
  }

  if (type === "remove") {
    return (
      <CloseIcon
        aria-hidden="true"
        className="size-[var(--bh-avatar-action-icon-size)]"
      />
    )
  }

  if (type === "verified") {
    // The filled badge has a see-through check, so a disc in the on-color
    // sits behind it to keep the check white on any avatar.
    return (
      <span className="relative inline-grid size-[var(--bh-avatar-action-size)] place-items-center">
        <span
          aria-hidden="true"
          className="absolute inset-[22%] rounded-full bg-[var(--bh-content-on-color)]"
        />
        <VerifiedFilledIcon
          aria-hidden="true"
          className="relative size-full text-[var(--bh-bg-accent-sky-default)]"
        />
      </span>
    )
  }

  return (
    <AddIcon
      aria-hidden="true"
      className="size-[var(--bh-avatar-action-icon-size)]"
    />
  )
}

export {
  Avatar,
  AvatarAction,
  AvatarImage,
  AvatarIcon,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
  AvatarStatus,
  avatarActionVariants,
  avatarVariants,
  avatarStatusVariants,
  getAvatarInitials,
}
