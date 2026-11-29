"use client"

import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * One keycap, built like shadcn/ui's Kbd: a 20px muted chip with 12px medium
 * text, no border or shadow. Keys are plain text, modifiers included (⌘ ⇧ ⌥ ⌃).
 * An icon inside without its own size class is drawn at 12px. Inside a
 * Tooltip the chip takes a see-through fill of the tooltip's text color.
 */
const kbdVariants = cva([
  "pointer-events-none inline-flex h-[var(--bh-space-4xl-20)] w-fit min-w-[var(--bh-space-4xl-20)] shrink-0 select-none items-center justify-center gap-[var(--bh-space-xs-4)] whitespace-nowrap rounded-[var(--bh-radius-md-6)] px-[var(--bh-space-xs-4)]",
  "bg-[var(--bh-interactive-soft-default)] text-[var(--bh-content-subtle)]",
  "[font-family:var(--bh-font-family)] text-[length:var(--bh-text-body-2xs-medium-font-size)] font-[var(--bh-text-body-2xs-medium-font-weight)] leading-[var(--bh-text-body-2xs-medium-line-height)] tracking-[var(--bh-text-body-2xs-medium-letter-spacing)]",
  "[&_svg:not([class*='size-'])]:size-[var(--bh-space-xl-12)] [&_svg]:shrink-0",
  "[[data-slot=tooltip-content]_&]:bg-[color-mix(in_srgb,var(--bh-tooltip-fg)_20%,transparent)] [[data-slot=tooltip-content]_&]:text-[var(--bh-tooltip-fg)]",
  "data-[disabled=true]:bg-[var(--bh-interactive-soft-disabled)] data-[disabled=true]:text-[var(--bh-content-disabled)]",
])

/** @deprecated Shortcut now uses the Kbd chip. Use `kbdVariants`; removed in 0.15.0. */
const shortcutVariants = kbdVariants

type KbdProps = React.ComponentProps<"kbd"> & {
  disabled?: boolean
  /** @deprecated Kbd has one size (20px). The prop is ignored and will be removed in 0.15.0. */
  size?: "sm" | "md" | null
}

/**
 * A plain <kbd> may not carry aria-label, and screen readers skip it there, so
 * a label is given as hidden text and the visible key (often a symbol such as
 * ⌘, or an icon) is hidden from screen readers instead.
 */
function labelledKeyContent(label: string | undefined, children: React.ReactNode) {
  if (!label) return children

  return (
    <>
      <span
        aria-hidden="true"
        className="inline-flex items-center gap-[var(--bh-space-xs-4)]"
      >
        {children}
      </span>
      <span className="sr-only">{label}</span>
    </>
  )
}

const Kbd = React.forwardRef<HTMLElement, KbdProps>(function Kbd(
  {
    "aria-label": ariaLabel,
    children,
    className,
    dir = "ltr",
    disabled = false,
    size: _size,
    ...props
  },
  ref
) {
  return (
    <kbd
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "true" : undefined}
      data-slot="kbd"
      dir={dir}
      ref={ref}
      className={cn(kbdVariants(), className)}
      {...props}
    >
      {labelledKeyContent(ariaLabel, children)}
    </kbd>
  )
})

type KbdGroupProps = React.ComponentProps<"kbd">

/** Lays keys out in a row 4px apart. Put Kbds, and any separators such as "+", inside. */
const KbdGroup = React.forwardRef<HTMLElement, KbdGroupProps>(
  function KbdGroup({ className, dir = "ltr", ...props }, ref) {
    return (
      <kbd
        data-slot="kbd-group"
        dir={dir}
        ref={ref}
        className={cn(
          "inline-flex items-center gap-[var(--bh-space-xs-4)]",
          className
        )}
        {...props}
      />
    )
  }
)

type ShortcutPlatform = "auto" | "mac" | "windows" | "linux"

type ShortcutProps = Omit<React.ComponentProps<"kbd">, "children"> & {
  children?: React.ReactNode
  disabled?: boolean
  keys?: readonly string[]
  platform?: ShortcutPlatform
}

/** A whole shortcut in one Kbd chip, for example "⌘K" or "Ctrl K". `Mod` follows the platform. */
const Shortcut = React.forwardRef<HTMLElement, ShortcutProps>(function Shortcut(
  {
    "aria-label": ariaLabel,
    children,
    className,
    disabled = false,
    keys = [],
    platform = "auto",
    ...props
  },
  ref
) {
  const resolvedPlatform = useShortcutPlatform(platform)
  const resolvedKeys = keys.map((key) =>
    resolveShortcutKey(key, resolvedPlatform)
  )
  const content =
    children ?? formatShortcutKeys(resolvedKeys, resolvedPlatform)
  const accessibleLabel =
    ariaLabel ??
    (resolvedKeys.length > 0
      ? resolvedKeys.map(readableShortcutKey).join(" plus ")
      : typeof children === "string"
        ? readableShortcutText(children)
        : undefined)

  return (
    <kbd
      className={cn(kbdVariants(), className)}
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "true" : undefined}
      data-platform={resolvedPlatform}
      data-slot="shortcut"
      dir="ltr"
      ref={ref}
      {...props}
    >
      {labelledKeyContent(accessibleLabel, content)}
    </kbd>
  )
})

type KbdShortcutProps = Omit<React.ComponentProps<"span">, "children"> & {
  disabled?: boolean
  keys: readonly string[]
  platform?: ShortcutPlatform
  /** @deprecated Kbd has one size (20px). The prop is ignored and will be removed in 0.15.0. */
  size?: KbdProps["size"]
}

/** A KbdGroup of one Kbd per key, built from a `keys` list. `Mod` follows the platform. */
const KbdShortcut = React.forwardRef<HTMLSpanElement, KbdShortcutProps>(
  function KbdShortcut(
    {
      "aria-label": ariaLabel,
      className,
      disabled = false,
      keys,
      platform = "auto",
      size: _size,
      ...props
    },
    ref
  ) {
    const resolvedPlatform = useShortcutPlatform(platform)

    const resolvedKeys = keys.map((key) =>
      resolveShortcutKey(key, resolvedPlatform)
    )
    const accessibleLabel =
      ariaLabel ?? resolvedKeys.map(readableShortcutKey).join(" plus ")

    return (
      <span
        aria-label={accessibleLabel}
        className={cn(
          "inline-flex shrink-0 items-center gap-[var(--bh-space-xs-4)]",
          className
        )}
        aria-disabled={disabled || undefined}
        data-disabled={disabled ? "true" : undefined}
        data-platform={resolvedPlatform}
        data-slot="kbd-shortcut"
        dir="ltr"
        ref={ref}
        role="group"
        {...props}
      >
        {resolvedKeys.map((key, index) => (
          <Kbd aria-hidden="true" disabled={disabled} key={`${key}-${index}`}>
            {key}
          </Kbd>
        ))}
      </span>
    )
  }
)

function useShortcutPlatform(
  platform: ShortcutPlatform
): Exclude<ShortcutPlatform, "auto"> {
  const [resolvedPlatform, setResolvedPlatform] = React.useState<
    Exclude<ShortcutPlatform, "auto">
  >(platform === "auto" ? "mac" : platform)

  React.useEffect(() => {
    if (platform !== "auto") {
      setResolvedPlatform(platform)
      return
    }

    setResolvedPlatform(detectShortcutPlatform())
  }, [platform])

  return resolvedPlatform
}

function detectShortcutPlatform(): Exclude<ShortcutPlatform, "auto"> {
  if (typeof navigator === "undefined") return "mac"
  const platform = navigator.platform.toLowerCase()
  if (
    platform.includes("mac") ||
    platform.includes("iphone") ||
    platform.includes("ipad")
  ) {
    return "mac"
  }
  if (platform.includes("linux")) return "linux"
  return "windows"
}

function resolveShortcutKey(
  key: string,
  platform: Exclude<ShortcutPlatform, "auto">
) {
  if (key !== "Mod") return key
  return platform === "mac" ? "⌘" : "Ctrl"
}

function readableShortcutKey(key: string) {
  if (key === "⌘") return "Command"
  if (key === "⌥") return "Option"
  if (key === "⇧") return "Shift"
  if (key === "⌃") return "Control"
  return key
}

function formatShortcutKeys(
  keys: readonly string[],
  platform: Exclude<ShortcutPlatform, "auto">
) {
  if (platform === "mac" && keys.slice(0, -1).every(isMacShortcutSymbol)) {
    return keys.join("")
  }

  return keys.join(" ")
}

function isMacShortcutSymbol(key: string) {
  return ["⌘", "⌥", "⇧", "⌃"].includes(key)
}

function readableShortcutText(value: string) {
  return value
    .replaceAll("⌘", "Command ")
    .replaceAll("⌥", "Option ")
    .replaceAll("⇧", "Shift ")
    .replaceAll("⌃", "Control ")
    .trim()
}

export {
  Kbd,
  KbdGroup,
  KbdShortcut,
  Shortcut,
  kbdVariants,
  shortcutVariants,
}
export type {
  KbdGroupProps,
  KbdProps,
  KbdShortcutProps,
  ShortcutPlatform,
  ShortcutProps,
}
