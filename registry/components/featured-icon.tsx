import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Figma "Featured Icon" (Assets): an icon on a tinted tile that marks the
 * subject of a card, step, notice or empty state.
 * Styles: circle-light (tint), square-white (raised tile with a 1px line),
 * solid-circle and solid-square (filled, icon on color).
 * Sizes: sm 32 / lg 48 / xl 60 with 20 / 24 / 32 icons.
 */
const featuredIconVariants = cva(
  "bh-smooth-icon inline-flex shrink-0 items-center justify-center [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        "circle-light": "rounded-[var(--bh-radius-full)]",
        "square-white":
          "bg-[var(--bh-bg-raised)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)]",
        "solid-circle": "rounded-[var(--bh-radius-full)]",
        "solid-square": "",
      },
      color: {
        default: "",
        brand: "",
        success: "",
        info: "",
        warning: "",
        danger: "",
      },
      size: {
        sm: "size-[var(--bh-space-6xl-32)] [&_svg]:size-[var(--bh-space-4xl-20)]",
        lg: "size-[var(--bh-space-8xl-48)] [&_svg]:size-[var(--bh-space-5xl-24)]",
        xl: "size-[calc(var(--bh-space-8xl-48)+var(--bh-space-xl-12))] [&_svg]:size-[var(--bh-space-6xl-32)]",
      },
    },
    compoundVariants: [
      // Square corners scale with the tile: 8 / 12 / 16.
      { variant: ["square-white", "solid-square"], size: "sm", className: "rounded-[var(--bh-radius-lg-8)]" },
      { variant: ["square-white", "solid-square"], size: "lg", className: "rounded-[var(--bh-radius-2xl-12)]" },
      { variant: ["square-white", "solid-square"], size: "xl", className: "rounded-[var(--bh-radius-3xl-16)]" },

      { variant: "circle-light", color: "default", className: "bg-[var(--bh-bg-neutral-soft)] text-[var(--bh-content-subtle)]" },
      { variant: "circle-light", color: "brand", className: "bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]" },
      { variant: "circle-light", color: "success", className: "bg-[var(--bh-bg-success-subtle)] text-[var(--bh-content-success-default)]" },
      { variant: "circle-light", color: "info", className: "bg-[var(--bh-bg-info-subtle)] text-[var(--bh-content-information-default)]" },
      { variant: "circle-light", color: "warning", className: "bg-[var(--bh-bg-warning-subtle)] text-[var(--bh-content-warning-default)]" },
      { variant: "circle-light", color: "danger", className: "bg-[var(--bh-bg-danger-subtle)] text-[var(--bh-content-danger-default)]" },

      { variant: "square-white", color: "default", className: "text-[var(--bh-content-subtle)]" },
      { variant: "square-white", color: "brand", className: "text-[var(--bh-content-brand-default)]" },
      { variant: "square-white", color: "success", className: "text-[var(--bh-content-success-default)]" },
      { variant: "square-white", color: "info", className: "text-[var(--bh-content-information-default)]" },
      { variant: "square-white", color: "warning", className: "text-[var(--bh-content-warning-default)]" },
      { variant: "square-white", color: "danger", className: "text-[var(--bh-content-danger-default)]" },

      { variant: ["solid-circle", "solid-square"], color: "default", className: "bg-[var(--bh-bg-neutral-default)] text-[var(--bh-content-on-color)]" },
      { variant: ["solid-circle", "solid-square"], color: "brand", className: "bg-[var(--bh-bg-brand-default)] text-[var(--bh-content-on-brand)]" },
      { variant: ["solid-circle", "solid-square"], color: "success", className: "bg-[var(--bh-bg-success-default)] text-[var(--bh-content-on-color)]" },
      { variant: ["solid-circle", "solid-square"], color: "info", className: "bg-[var(--bh-bg-info-default)] text-[var(--bh-content-on-color)]" },
      { variant: ["solid-circle", "solid-square"], color: "warning", className: "bg-[var(--bh-bg-warning-default)] text-[var(--bh-content-on-color)]" },
      { variant: ["solid-circle", "solid-square"], color: "danger", className: "bg-[var(--bh-bg-danger-default)] text-[var(--bh-content-on-color)]" },
    ],
    defaultVariants: {
      color: "default",
      size: "sm",
      variant: "circle-light",
    },
  }
)

type FeaturedIconVariant = NonNullable<VariantProps<typeof featuredIconVariants>["variant"]>
type FeaturedIconColor = NonNullable<VariantProps<typeof featuredIconVariants>["color"]>
type FeaturedIconSize = NonNullable<VariantProps<typeof featuredIconVariants>["size"]>

type FeaturedIconProps = Omit<React.ComponentProps<"span">, "color"> & {
  color?: FeaturedIconColor
  size?: FeaturedIconSize
  variant?: FeaturedIconVariant
}

/** Decorative by default; pass aria-label (and role="img") when the icon carries meaning. */
function FeaturedIcon({
  className,
  color,
  size,
  variant,
  ...props
}: FeaturedIconProps) {
  const labelled = Boolean(props["aria-label"])
  return (
    <span
      aria-hidden={labelled ? undefined : true}
      data-color={color ?? "default"}
      data-size={size ?? "sm"}
      data-slot="featured-icon"
      data-variant={variant ?? "circle-light"}
      role={labelled ? "img" : undefined}
      className={cn(featuredIconVariants({ color, size, variant }), className)}
      {...props}
    />
  )
}

export {
  FeaturedIcon,
  featuredIconVariants,
  type FeaturedIconColor,
  type FeaturedIconProps,
  type FeaturedIconSize,
  type FeaturedIconVariant,
}
