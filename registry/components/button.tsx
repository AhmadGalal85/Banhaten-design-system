import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type ControlDensity = "compact" | "default" | "comfortable"

const dangerButtonVariant =
  "bg-[var(--bh-interactive-danger-default)] text-[var(--bh-content-on-color)] shadow-[var(--elevation-button-raised)] hover:bg-[var(--bh-interactive-danger-hover)] active:bg-[var(--bh-interactive-danger-pressed)] focus-visible:shadow-[var(--elevation-button-danger-focus)] disabled:bg-[var(--bh-interactive-danger-disabled)] disabled:text-[var(--bh-content-disabled)]"

const softDangerButtonVariant =
  "border-[length:var(--bh-border-width-default)] border-transparent bg-[var(--bh-interactive-danger-soft-default)] text-[var(--bh-content-danger-default)] hover:bg-[var(--bh-interactive-danger-soft-hover)] active:bg-[var(--bh-interactive-danger-soft-pressed)] focus-visible:border-[var(--bh-interactive-danger-default)] focus-visible:shadow-[var(--elevation-button-danger-focus)] disabled:bg-[var(--bh-interactive-danger-soft-disabled)] disabled:text-[var(--bh-content-disabled)]"

const buttonVariants = cva(
  "group/button inline-flex min-w-0 items-center justify-center whitespace-nowrap rounded-[var(--bh-control-default)] text-[length:var(--bh-text-button-font-size)] font-[var(--bh-text-button-font-weight)] leading-[var(--bh-text-button-line-height)] tracking-[var(--bh-text-button-letter-spacing)] outline-none transition-[background-color,border-color,color,box-shadow] focus-visible:shadow-[var(--elevation-button-focus)] disabled:pointer-events-none disabled:shadow-none aria-invalid:border-[length:var(--bh-border-width-default)] aria-invalid:border-[var(--bh-border-danger-strong)] aria-invalid:shadow-[var(--elevation-button-danger-focus)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[var(--bh-button-icon-size)] [&_svg:not([class*='size-'])]:m-[calc((var(--bh-button-icon-slot-size)-var(--bh-button-icon-size))/2)] [&_svg[data-icon='inline-start']]:ms-[calc(var(--bh-button-icon-offset)+(var(--bh-button-icon-slot-size)-var(--bh-button-icon-size))/2)] [&_svg[data-icon='inline-end']]:me-[calc(var(--bh-button-icon-offset)+(var(--bh-button-icon-slot-size)-var(--bh-button-icon-size))/2)] rtl:[&_svg[data-rtl-flip='true']]:-scale-x-100",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--bh-interactive-brand-default)] text-[var(--bh-content-on-brand)] shadow-[var(--elevation-button-raised)] hover:bg-[var(--bh-interactive-brand-hover)] active:bg-[var(--bh-interactive-brand-pressed)] disabled:bg-[var(--bh-interactive-brand-disabled)] disabled:text-[var(--bh-content-disabled)]",
        danger: dangerButtonVariant,
        /** @deprecated Use `danger` instead. */
        destructive: dangerButtonVariant,
        success:
          "bg-[var(--bh-interactive-success-default)] text-[var(--bh-content-on-success)] shadow-[var(--elevation-button-raised)] hover:bg-[var(--bh-interactive-success-hover)] active:bg-[var(--bh-interactive-success-pressed)] disabled:bg-[var(--bh-interactive-brand-disabled)] disabled:text-[var(--bh-content-disabled)]",
        warning:
          "bg-[var(--bh-interactive-warning-default)] text-[var(--bh-content-on-warning)] shadow-[var(--elevation-button-raised)] hover:bg-[var(--bh-interactive-warning-hover)] active:bg-[var(--bh-interactive-warning-pressed)] disabled:bg-[var(--bh-interactive-brand-disabled)] disabled:text-[var(--bh-content-disabled)]",
        secondary:
          "bg-[var(--bh-interactive-secondary-default)] text-[var(--bh-content-default)] shadow-[var(--elevation-button-secondary)] [--bh-button-secondary-border:var(--bh-border-default)] hover:bg-[var(--bh-interactive-secondary-hover)] active:bg-[var(--bh-interactive-secondary-pressed)] focus-visible:[--bh-button-secondary-focus-border:var(--bh-border-brand-strong)] focus-visible:shadow-[var(--elevation-button-secondary-focus)] disabled:border-[length:var(--bh-border-width-default)] disabled:border-[var(--bh-border-disabled)] disabled:bg-[var(--bh-interactive-secondary-disabled)] disabled:text-[var(--bh-content-disabled)]",
        soft:
          "border-[length:var(--bh-border-width-default)] border-transparent bg-[var(--bh-interactive-soft-default)] text-[var(--bh-content-default)] shadow-[var(--elevation-button-soft)] hover:bg-[var(--bh-interactive-soft-hover)] active:bg-[var(--bh-interactive-soft-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] disabled:bg-[var(--bh-interactive-soft-disabled)] disabled:text-[var(--bh-content-disabled)]",
        outline:
          "border-[length:var(--bh-border-width-default)] border-[var(--bh-border-default)] bg-[var(--bh-interactive-outlined-default)] text-[var(--bh-content-default)] hover:bg-[var(--bh-interactive-outlined-hover)] active:bg-[var(--bh-interactive-outlined-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] disabled:border-[var(--bh-border-disabled)] disabled:bg-[var(--bh-interactive-outlined-disabled)] disabled:text-[var(--bh-content-disabled)]",
        ghost:
          "border-[length:var(--bh-border-width-default)] border-transparent bg-[var(--bh-interactive-ghost-default)] text-[var(--bh-content-default)] hover:bg-[var(--bh-interactive-ghost-hover)] active:bg-[var(--bh-interactive-ghost-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] disabled:bg-[var(--bh-interactive-ghost-disabled)] disabled:text-[var(--bh-content-disabled)]",
        "ghost-primary":
          "border-[length:var(--bh-border-width-default)] border-transparent bg-[var(--bh-interactive-ghost-default)] text-[var(--bh-content-brand-default)] hover:bg-[var(--bh-interactive-ghost-hover)] active:bg-[var(--bh-interactive-ghost-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] disabled:bg-[var(--bh-interactive-ghost-disabled)] disabled:text-[var(--bh-content-disabled)]",
        white:
          "border-[length:var(--bh-border-width-default)] border-transparent bg-[var(--bh-bg-always-white)] text-[var(--bh-content-on-light)] focus-visible:border-[var(--bh-border-focus)] disabled:opacity-[var(--bh-opacity-30)]",
        "soft-danger": softDangerButtonVariant,
        /** @deprecated Use `soft-danger` instead. */
        "soft-destructive": softDangerButtonVariant,
        link: "bg-[var(--bh-interactive-ghost-default)] text-[var(--bh-content-link)] hover:bg-[var(--bh-interactive-ghost-hover)] active:bg-[var(--bh-interactive-ghost-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] focus-visible:shadow-[var(--elevation-component-focus-ring-sm)] disabled:text-[var(--bh-content-disabled)]",
      },
      size: {
        xs: "h-[var(--bh-button-xs-height)] text-[length:var(--bh-text-button-sm-font-size)] leading-[var(--bh-text-button-sm-line-height)] tracking-[var(--bh-text-button-sm-letter-spacing)] gap-[var(--bh-button-gap-xs)] px-[var(--bh-button-xs-padding-x)] py-[var(--bh-button-sm-padding-y)] has-[>svg]:px-[var(--bh-button-xs-padding-x)]",
        sm: "h-[var(--bh-button-sm-height)] text-[length:var(--bh-text-button-sm-font-size)] leading-[var(--bh-text-button-sm-line-height)] tracking-[var(--bh-text-button-sm-letter-spacing)] gap-[var(--bh-button-gap)] px-[var(--bh-button-sm-padding-x)] py-[var(--bh-button-sm-padding-y)] has-[>svg]:px-[var(--bh-button-sm-padding-x)]",
        default: "h-[var(--bh-button-md-height)] gap-[var(--bh-button-gap)] px-[var(--bh-button-md-padding-x)] py-[var(--bh-button-sm-padding-y)] has-[>svg]:px-[var(--bh-button-md-padding-x)]",
        lg: "h-[var(--bh-button-lg-height)] gap-[var(--bh-button-gap)] px-[var(--bh-button-lg-padding-x)] py-[var(--bh-button-lg-padding-y)] has-[>svg]:px-[var(--bh-button-lg-padding-x)]",
        xl: "h-[var(--bh-button-xl-height)] gap-[var(--bh-button-gap)] px-[var(--bh-button-lg-padding-x)] py-[var(--bh-button-xl-padding-y)] has-[>svg]:px-[var(--bh-button-lg-padding-x)]",
        "icon-2xs": "size-[var(--bh-button-2xs-height)] gap-[var(--bh-space-none)] p-[var(--bh-space-none)]",
        "icon-xs": "size-[var(--bh-button-xs-height)] gap-[var(--bh-space-none)] p-[var(--bh-space-none)]",
        "icon-sm": "size-[var(--bh-button-sm-height)] gap-[var(--bh-space-none)] p-[var(--bh-space-none)]",
        icon: "size-[var(--bh-button-md-height)] gap-[var(--bh-space-none)] p-[var(--bh-space-none)]",
        "icon-lg": "size-[var(--bh-button-lg-height)] gap-[var(--bh-space-none)] p-[var(--bh-space-none)]",
        "icon-xl": "size-[var(--bh-button-xl-height)] gap-[var(--bh-space-none)] p-[var(--bh-space-none)]",
      },
      /** Figma Icon Button `form`: `pill` rounds the button fully. */
      shape: {
        default: "",
        pill: "rounded-[var(--bh-radius-full)]",
      },
      /** Figma Link Button: no box, text-height only. Applies to `variant="link"`. */
      inline: {
        true: "",
        false: "",
      },
      /** Figma Link Button style. Applies to `variant="link"`. */
      linkStyle: {
        primary: "",
        neutral: "",
        danger: "",
        white: "",
      },
      /** Keeps the link underlined at rest. Applies to `variant="link"`. */
      underline: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "link",
        inline: true,
        className:
          "gap-[var(--bh-button-link-gap)] px-[var(--bh-button-link-padding)] py-[var(--bh-button-link-padding)] has-[>svg]:px-[var(--bh-button-link-padding)] hover:bg-[var(--bh-interactive-ghost-default)] active:bg-[var(--bh-interactive-ghost-default)] hover:underline active:underline [text-underline-position:from-font]",
      },
      {
        variant: "link",
        inline: true,
        size: ["xs", "sm"],
        className:
          "h-[var(--bh-button-link-sm-height)] text-[length:var(--bh-text-body-xs-medium-font-size)] leading-[var(--bh-text-body-xs-medium-line-height)] tracking-[var(--bh-text-body-xs-medium-letter-spacing)]",
      },
      {
        variant: "link",
        inline: true,
        size: "default",
        className:
          "h-[var(--bh-button-link-md-height)] text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]",
      },
      {
        variant: "link",
        inline: true,
        size: ["lg", "xl"],
        className:
          "h-[var(--bh-button-link-lg-height)] text-[length:var(--bh-text-body-lg-medium-font-size)] leading-[var(--bh-text-body-lg-medium-line-height)] tracking-[var(--bh-text-body-lg-medium-letter-spacing)]",
      },
      {
        variant: "link",
        inline: true,
        size: ["icon-2xs", "icon-xs", "icon-sm"],
        className: "size-[var(--bh-button-link-sm-height)]",
      },
      {
        variant: "link",
        inline: true,
        size: "icon",
        className: "size-[var(--bh-button-link-md-height)]",
      },
      {
        variant: "link",
        inline: true,
        size: ["icon-lg", "icon-xl"],
        className: "size-[var(--bh-button-link-lg-height)]",
      },
      {
        variant: "link",
        inline: true,
        linkStyle: "primary",
        className: "hover:text-[var(--bh-content-link-hover)]",
      },
      {
        variant: "link",
        linkStyle: "neutral",
        className: "text-[var(--bh-content-default)]",
      },
      {
        variant: "link",
        linkStyle: "danger",
        className: "text-[var(--bh-content-danger-default)]",
      },
      {
        variant: "link",
        linkStyle: "white",
        className: "text-[var(--bh-content-on-color)]",
      },
      {
        variant: "link",
        underline: true,
        className: "underline [text-underline-position:from-font]",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
      inline: false,
      linkStyle: "primary",
      underline: false,
    },
  }
)

type ButtonLinkStyle = NonNullable<VariantProps<typeof buttonVariants>["linkStyle"]>

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    density?: ControlDensity
  }

type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({
  className,
  variant,
  size,
  density,
  shape,
  inline,
  linkStyle,
  underline,
  asChild = false,
  children,
  ...props
}, ref) {
  const Comp = asChild ? Slot : "button"
  const resolvedSize = resolveButtonSize(density, size)
  const isLink = variant === "link"

  return (
    <Comp
      data-density={density}
      data-inline={isLink && inline ? "true" : undefined}
      data-link-style={isLink ? (linkStyle ?? "primary") : undefined}
      data-shape={shape === "pill" ? "pill" : undefined}
      data-size={resolvedSize}
      data-slot="button"
      data-underline={isLink && underline ? "true" : undefined}
      data-variant={variant ?? "default"}
      ref={ref}
      className={cn(
        buttonVariants({
          variant,
          size: resolvedSize,
          shape,
          inline,
          linkStyle,
          underline,
          className,
        })
      )}
      {...props}
    >
      {asChild ? children : <ButtonChildren>{children}</ButtonChildren>}
    </Comp>
  )
})

function ButtonChildren({ children }: { children: React.ReactNode }) {
  return React.Children.map(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <span data-slot="button-label" dir="auto" className="min-w-0 px-[var(--bh-button-label-padding-x)]">
          {child}
        </span>
      )
    }

    return child
  })
}

function resolveButtonSize(
  density: ControlDensity | undefined,
  size: ButtonSize | null | undefined
): ButtonSize | null | undefined {
  if (!density) return size

  const iconOnly = size?.startsWith("icon") ?? false
  if (density === "compact") return iconOnly ? "icon-xs" : "xs"
  if (density === "default") return iconOnly ? "icon-sm" : "sm"
  return iconOnly ? "icon" : "default"
}

/**
 * Figma "Close Button": a round icon-only dismiss control. Ghost sits on
 * neutral surfaces, White on colored or dark surfaces, Outlined on busy
 * backgrounds where the button needs its own fill and edge.
 */
const closeButtonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--bh-radius-full)] border-0 p-[var(--bh-space-none)] outline-none transition-[background-color,box-shadow,color,opacity]",
    "size-[var(--bh-button-close-size-current)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-[var(--bh-button-close-icon-size-current)]",
    "focus-visible:shadow-[var(--elevation-component-focus-ring-sm)] disabled:pointer-events-none disabled:cursor-not-allowed",
  ],
  {
    variants: {
      variant: {
        ghost:
          "bg-[var(--bh-interactive-ghost-default)] text-[var(--bh-content-subtle)] hover:bg-[var(--bh-interactive-ghost-hover)] disabled:bg-[var(--bh-interactive-ghost-disabled)] disabled:text-[var(--bh-content-disabled)]",
        white:
          "bg-[var(--bh-interactive-ghost-default)] text-[var(--bh-content-on-color)] hover:bg-[var(--bh-interactive-ghost-hover)] disabled:opacity-[var(--bh-opacity-50)]",
        outlined:
          "bg-[var(--bh-interactive-secondary-default)] text-[var(--bh-content-subtle)] shadow-[inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-border-subtle)] hover:bg-[var(--bh-interactive-secondary-hover)] disabled:bg-[var(--bh-interactive-ghost-disabled)] disabled:text-[var(--bh-content-disabled)] disabled:shadow-[inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-border-disabled)]",
      },
      size: {
        xs: "[--bh-button-close-size-current:var(--bh-button-close-xs-size)] [--bh-button-close-icon-size-current:var(--bh-button-close-xs-icon-size)]",
        sm: "[--bh-button-close-size-current:var(--bh-button-close-sm-size)] [--bh-button-close-icon-size-current:var(--bh-button-close-sm-icon-size)]",
        md: "[--bh-button-close-size-current:var(--bh-button-close-md-size)] [--bh-button-close-icon-size-current:var(--bh-button-close-md-icon-size)]",
        lg: "[--bh-button-close-size-current:var(--bh-button-close-lg-size)] [--bh-button-close-icon-size-current:var(--bh-button-close-lg-icon-size)]",
      },
    },
    defaultVariants: {
      variant: "ghost",
      size: "md",
    },
  }
)

type CloseButtonVariant = NonNullable<
  VariantProps<typeof closeButtonVariants>["variant"]
>
type CloseButtonSize = NonNullable<
  VariantProps<typeof closeButtonVariants>["size"]
>

type CloseButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof closeButtonVariants> & {
    asChild?: boolean
    /** Accessible name. Defaults to "Close"; an explicit `aria-label` wins. */
    label?: string
  }

const CloseButton = React.forwardRef<HTMLButtonElement, CloseButtonProps>(
  function CloseButton(
    {
      asChild = false,
      children,
      className,
      label = "Close",
      size,
      type,
      variant,
      ...props
    },
    ref
  ) {
    const Comp = asChild ? Slot : "button"

    return (
      <Comp
        aria-label={props["aria-label"] ?? label}
        data-size={size ?? "md"}
        data-slot="close-button"
        data-variant={variant ?? "ghost"}
        ref={ref}
        type={asChild ? type : type || "button"}
        className={cn(closeButtonVariants({ variant, size }), className)}
        {...props}
      >
        {children ?? <CloseButtonIcon />}
      </Comp>
    )
  }
)

function CloseButtonIcon() {
  return (
    <svg
      aria-hidden="true"
      data-slot="close-button-icon"
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="var(--bh-icon-stroke-200)"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export { Button, buttonVariants, CloseButton, closeButtonVariants }
export type {
  ButtonLinkStyle,
  ButtonProps,
  CloseButtonProps,
  CloseButtonSize,
  CloseButtonVariant,
  ControlDensity,
}
