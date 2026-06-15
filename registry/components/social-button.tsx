import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import {
  AppleIcon,
  ChromeIcon,
  FacebookIcon,
  LinkedinIcon,
  MessageCircleIcon,
  TwitterIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

type SocialPlatform =
  | "apple"
  | "facebook"
  | "google"
  | "linkedin"
  | "twitter"
  | "whatsapp"

type SocialButtonVariant = "solid" | "outline"
type SocialButtonSize = "default" | "icon"

type SocialPlatformConfig = {
  label: string
  labelAr: string
  solidBg: string
  solidHover: string
  solidBorder: string
  solidIconBorder?: string
  solidFg: string
  solidIcon: string
  outlineIcon: string
  width: {
    ltr: string
    rtl: string
  }
}

const socialPlatformConfig: Record<SocialPlatform, SocialPlatformConfig> = {
  apple: {
    label: "Sign in with Apple",
    labelAr: "تسجيل الدخول بأبل",
    solidBg: "var(--bh-social-apple-bg)",
    solidHover: "var(--bh-social-apple-hover)",
    solidBorder: "var(--bh-social-apple-border)",
    solidIconBorder: "var(--bh-social-apple-icon-border)",
    solidFg: "var(--bh-social-apple-fg)",
    solidIcon: "var(--bh-social-apple-icon)",
    outlineIcon: "var(--bh-social-apple-outline-icon)",
    width: { ltr: "var(--bh-social-apple-width)", rtl: "var(--bh-social-apple-width-rtl)" },
  },
  facebook: {
    label: "Sign in with Facebook",
    labelAr: "تسجيل الدخول بفيسبوك",
    solidBg: "var(--bh-social-facebook-bg)",
    solidHover: "var(--bh-social-facebook-hover)",
    solidBorder: "transparent",
    solidFg: "var(--bh-social-facebook-fg)",
    solidIcon: "var(--bh-social-facebook-icon)",
    outlineIcon: "var(--bh-social-facebook-outline-icon)",
    width: { ltr: "var(--bh-social-facebook-width)", rtl: "var(--bh-social-facebook-width-rtl)" },
  },
  google: {
    label: "Sign in with Google",
    labelAr: "تسجيل الدخول بجوجل",
    solidBg: "var(--bh-social-google-bg)",
    solidHover: "var(--bh-social-google-hover)",
    solidBorder: "var(--bh-social-google-border)",
    solidFg: "var(--bh-social-google-fg)",
    solidIcon: "currentColor",
    outlineIcon: "currentColor",
    width: { ltr: "var(--bh-social-google-width)", rtl: "var(--bh-social-google-width-rtl)" },
  },
  linkedin: {
    label: "Sign in with LinkedIn",
    labelAr: "تسجيل الدخول باستخدام لينكد إن",
    solidBg: "var(--bh-social-linkedin-bg)",
    solidHover: "var(--bh-social-linkedin-hover)",
    solidBorder: "transparent",
    solidFg: "var(--bh-social-linkedin-fg)",
    solidIcon: "var(--bh-social-linkedin-icon)",
    outlineIcon: "var(--bh-social-linkedin-outline-icon)",
    width: { ltr: "var(--bh-social-linkedin-width)", rtl: "var(--bh-social-linkedin-width-rtl)" },
  },
  twitter: {
    label: "Sign in with Twitter",
    labelAr: "تسجيل الدخول باستخدام تويتر",
    solidBg: "var(--bh-social-twitter-bg)",
    solidHover: "var(--bh-social-twitter-hover)",
    solidBorder: "var(--bh-social-twitter-border)",
    solidIconBorder: "var(--bh-social-twitter-icon-border)",
    solidFg: "var(--bh-social-twitter-fg)",
    solidIcon: "var(--bh-social-twitter-icon)",
    outlineIcon: "var(--bh-social-twitter-outline-icon)",
    width: { ltr: "var(--bh-social-twitter-width)", rtl: "var(--bh-social-twitter-width-rtl)" },
  },
  whatsapp: {
    label: "Sign in with WhatsApp",
    labelAr: "تسجيل الدخول باستخدام واتساب",
    solidBg: "var(--bh-social-whatsapp-bg)",
    solidHover: "var(--bh-social-whatsapp-hover)",
    solidBorder: "transparent",
    solidFg: "var(--bh-social-whatsapp-fg)",
    solidIcon: "var(--bh-social-whatsapp-icon)",
    outlineIcon: "var(--bh-social-whatsapp-outline-icon)",
    width: { ltr: "var(--bh-social-whatsapp-width)", rtl: "var(--bh-social-whatsapp-width-rtl)" },
  },
}

const socialButtonVariants = cva(
  "group/social-button relative inline-flex items-center justify-center whitespace-nowrap rounded-[var(--bh-social-button-radius)] bg-[var(--bh-social-button-bg)] text-[var(--bh-social-button-fg)] shadow-[var(--shadow-social-button)] outline-none transition-[background-color,box-shadow,color] [--bh-social-button-current-border:var(--bh-social-button-border)] [--shadow-social-button:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-social-button-current-border,var(--bh-social-button-border,transparent)),var(--shadow-component-default)] rtl:[--bh-social-button-width:var(--bh-social-button-width-rtl)] hover:bg-[var(--bh-social-button-bg-hover)] focus-visible:[--bh-social-button-current-border:var(--bh-social-button-focus-border)] focus-visible:shadow-[var(--shadow-social-button-focus)] disabled:pointer-events-none disabled:opacity-[var(--bh-opacity-50)] [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        solid: "",
        outline: "",
      },
      size: {
        default:
          "h-[var(--bh-social-button-height)] w-[var(--bh-social-button-width)] gap-[var(--bh-social-button-gap)] px-[var(--bh-social-button-padding-x)] py-[var(--bh-social-button-padding-y)] text-[length:var(--bh-text-button-font-size)] font-[var(--bh-text-button-font-weight)] leading-[var(--bh-text-button-line-height)] tracking-[var(--bh-text-button-letter-spacing)]",
        icon: "size-[var(--bh-social-button-height)] p-0",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  }
)

type SocialButtonProps = Omit<React.ComponentProps<"button">, "children"> &
  VariantProps<typeof socialButtonVariants> & {
    platform: SocialPlatform
    asChild?: boolean
    children?: React.ReactNode
    label?: string
  }

const SocialButton = React.forwardRef<HTMLButtonElement, SocialButtonProps>(function SocialButton({
  className,
  platform,
  variant = "solid",
  size = "default",
  label,
  asChild = false,
  children,
  dir,
  style,
  type,
  "aria-label": ariaLabel,
  ...props
}, ref) {
  const config = socialPlatformConfig[platform]
  const selectedVariant = variant || "solid"
  const selectedSize = size || "default"
  const isIcon = selectedSize === "icon"
  const defaultLabel = getDefaultLabel(config, dir)
  const visibleLabel = label || (isSimpleLabel(children) ? children : defaultLabel)
  const accessibleLabel =
    typeof visibleLabel === "string" || typeof visibleLabel === "number"
      ? String(visibleLabel)
      : defaultLabel
  const Comp = asChild ? Slot : "button"
  const cssVars = getSocialButtonVars(config, selectedVariant, isIcon)
  const content = (
    <>
      <SocialButtonIcon platform={platform} />
      {!isIcon && (
        <span
          data-slot="social-button-label"
          dir="auto"
          className="min-w-0 pe-[var(--bh-social-button-label-padding-inline-end)]"
        >
          {visibleLabel}
        </span>
      )}
    </>
  )
  const slottedChildren =
    asChild && React.isValidElement(children)
      ? React.cloneElement(children, undefined, content)
      : content

  return (
    <Comp
      aria-label={isIcon ? ariaLabel || accessibleLabel : ariaLabel}
      data-platform={platform}
      data-size={selectedSize}
      data-slot="social-button"
      data-variant={selectedVariant}
      dir={dir}
      ref={ref}
      className={cn(
        socialButtonVariants({
          variant: selectedVariant,
          size: selectedSize,
          className,
        })
      )}
      style={{ ...cssVars, ...style }}
      {...(!asChild ? { type: type || "button" } : {})}
      {...props}
    >
      {slottedChildren}
    </Comp>
  )
})

function isSimpleLabel(
  value: React.ReactNode
): value is string | number {
  return typeof value === "string" || typeof value === "number"
}

function getDefaultLabel(
  config: SocialPlatformConfig,
  dir: React.HTMLAttributes<HTMLElement>["dir"]
) {
  return dir === "rtl" ? config.labelAr : config.label
}

function getSocialButtonVars(
  config: SocialPlatformConfig,
  variant: SocialButtonVariant,
  isIcon: boolean
) {
  const isSolid = variant === "solid"
  const border = isSolid
    ? isIcon
      ? config.solidIconBorder || config.solidBorder
      : config.solidBorder
    : "var(--bh-border-default)"

  return {
    "--bh-social-button-bg": isSolid ? config.solidBg : "var(--bh-bg-raised)",
    "--bh-social-button-bg-hover": isSolid
      ? config.solidHover
      : "var(--bh-bg-raised-hover)",
    "--bh-social-button-border": border,
    "--bh-social-button-focus-border": isSolid
      ? border
      : "var(--bh-border-focus)",
    "--bh-social-button-fg": isSolid
      ? config.solidFg
      : "var(--bh-content-default)",
    "--bh-social-button-icon": isSolid ? config.solidIcon : config.outlineIcon,
    "--bh-social-button-width": isIcon
      ? "var(--bh-social-button-height)"
      : config.width.ltr,
    "--bh-social-button-width-rtl": isIcon
      ? "var(--bh-social-button-height)"
      : config.width.rtl,
  } as React.CSSProperties
}

function SocialButtonIcon({
  platform,
}: {
  platform: SocialPlatform
}) {
  const Icon = socialButtonIcons[platform]

  return (
    <Icon
      aria-hidden="true"
      className="size-[var(--bh-social-button-icon-size)]"
      data-slot="social-button-icon"
      focusable="false"
      strokeWidth={platform === "apple" ? 2 : 2.25}
      style={{ color: "var(--bh-social-button-icon)" }}
    />
  )
}

const socialButtonIcons: Record<SocialPlatform, LucideIcon> = {
  apple: AppleIcon,
  facebook: FacebookIcon,
  google: ChromeIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  whatsapp: MessageCircleIcon,
}

export { SocialButton, socialButtonVariants, socialPlatformConfig }
export type {
  SocialButtonProps,
  SocialButtonSize,
  SocialButtonVariant,
  SocialPlatform,
}
