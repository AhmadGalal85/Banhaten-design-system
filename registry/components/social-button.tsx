import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { useResolvedDirection } from "@/hooks/use-direction"

type SocialPlatform =
  | "apple"
  | "facebook"
  | "google"
  | "linkedin"
  | "twitter"
  | "whatsapp"

type SocialButtonVariant = "solid" | "outline"
type SocialButtonSize = "default" | "icon"
type SocialButtonMessages = Record<SocialPlatform, string>

type SocialPlatformConfig = {
  label: string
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
    solidBg: "var(--bh-social-whatsapp-bg)",
    solidHover: "var(--bh-social-whatsapp-hover)",
    solidBorder: "transparent",
    solidFg: "var(--bh-social-whatsapp-fg)",
    solidIcon: "var(--bh-social-whatsapp-icon)",
    outlineIcon: "var(--bh-social-whatsapp-outline-icon)",
    width: { ltr: "var(--bh-social-whatsapp-width)", rtl: "var(--bh-social-whatsapp-width-rtl)" },
  },
}

const arabicSocialButtonMessages: SocialButtonMessages = {
  apple: "تسجيل الدخول بأبل",
  facebook: "تسجيل الدخول بفيسبوك",
  google: "تسجيل الدخول بجوجل",
  linkedin: "تسجيل الدخول باستخدام لينكد إن",
  twitter: "تسجيل الدخول باستخدام تويتر",
  whatsapp: "تسجيل الدخول باستخدام واتساب",
}

const socialButtonVariants = cva(
  "group/social-button relative inline-flex max-w-full min-w-0 items-center justify-center whitespace-nowrap rounded-[var(--bh-social-button-radius)] bg-[var(--bh-social-button-bg)] text-[var(--bh-social-button-fg)] shadow-[var(--elevation-social-button)] outline-none transition-[background-color,box-shadow,color] [--bh-social-button-current-border:var(--bh-social-button-border)] [--elevation-social-button:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-social-button-current-border,var(--bh-social-button-border,transparent)),var(--elevation-component-default)] hover:bg-[var(--bh-social-button-bg-hover)] focus-visible:[--bh-social-button-current-border:var(--bh-social-button-focus-border)] focus-visible:shadow-[var(--elevation-social-button-focus)] disabled:pointer-events-none disabled:opacity-[var(--bh-opacity-50)] [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        solid: "",
        outline: "",
      },
      size: {
        default:
          "h-[var(--bh-social-button-height)] w-fit gap-[var(--bh-social-button-gap)] px-[var(--bh-social-button-padding-x)] py-[var(--bh-social-button-padding-y)] text-[length:var(--bh-text-button-font-size)] font-[var(--bh-text-button-font-weight)] leading-[var(--bh-text-button-line-height)] tracking-[var(--bh-text-button-letter-spacing)]",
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
    messages?: Partial<SocialButtonMessages>
  }

const SocialButton = React.forwardRef<HTMLButtonElement, SocialButtonProps>(function SocialButton({
  className,
  platform,
  variant = "solid",
  size = "default",
  label,
  messages,
  asChild = false,
  children,
  dir,
  style,
  type,
  "aria-label": ariaLabel,
  ...props
}, ref) {
  const rootRef = React.useRef<HTMLButtonElement | null>(null)
  const resolvedDirection = useResolvedDirection(
    dir === "ltr" || dir === "rtl" ? dir : undefined,
    rootRef
  )
  const setRootRef = React.useCallback(
    (node: HTMLButtonElement | null) => {
      rootRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )
  const config = socialPlatformConfig[platform]
  const selectedVariant = variant || "solid"
  const selectedSize = size || "default"
  const isIcon = selectedSize === "icon"
  const defaultLabel = messages?.[platform] ?? config.label
  const visibleLabel = label ?? (isSimpleLabel(children) ? children : defaultLabel)
  const accessibleLabel =
    typeof visibleLabel === "string" || typeof visibleLabel === "number"
      ? String(visibleLabel)
      : defaultLabel
  const Comp = asChild ? Slot : "button"
  const cssVars = getSocialButtonVars(
    config,
    selectedVariant,
    isIcon,
    resolvedDirection
  )
  const content = (
    <>
      <SocialButtonIcon platform={platform} />
      {!isIcon && (
        <span
          data-slot="social-button-label"
          dir="auto"
          title={typeof visibleLabel === "string" ? visibleLabel : undefined}
          className="min-w-0 overflow-hidden text-ellipsis pe-[var(--bh-social-button-label-padding-inline-end)]"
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
      dir={resolvedDirection}
      ref={setRootRef}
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

function getSocialButtonVars(
  config: SocialPlatformConfig,
  variant: SocialButtonVariant,
  isIcon: boolean,
  direction: "ltr" | "rtl"
) {
  const isSolid = variant === "solid"
  const border = isSolid
    ? isIcon
      ? config.solidIconBorder || config.solidBorder
      : config.solidBorder
    : "var(--bh-border-default)"

  return {
    "--bh-social-button-bg": isSolid ? config.solidBg : "var(--bh-bg-default)",
    "--bh-social-button-bg-hover": isSolid
      ? config.solidHover
      : "var(--bh-bg-default-hover)",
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
      : config.width[direction],
    "--bh-social-button-width-rtl": isIcon
      ? "var(--bh-social-button-height)"
      : config.width.rtl,
  } as React.CSSProperties
}

// Simple Icons 13.21.0 (CC0-1.0), https://github.com/simple-icons/simple-icons/tree/13.21.0/icons
const socialButtonPaths: Record<Exclude<SocialPlatform, "google">, string> = {
  apple: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
  facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  twitter: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
}

// Google Identity provides the full-color mark for both light and dark buttons.
// https://developers.google.com/identity/branding-guidelines
const googleMark = new URL("./assets/images/google-mark.png", import.meta.url).href

function SocialButtonIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === "google") {
    return (
      <img
        alt=""
        className="pointer-events-none size-[var(--bh-social-button-icon-size)] shrink-0 object-contain"
        data-slot="social-button-icon"
        src={googleMark}
      />
    )
  }

  return (
    <svg
      aria-hidden="true"
      className="size-[var(--bh-social-button-icon-size)]"
      data-slot="social-button-icon"
      focusable="false"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ color: "var(--bh-social-button-icon)" }}
    >
      <path d={socialButtonPaths[platform]} />
    </svg>
  )
}

export {
  arabicSocialButtonMessages,
  SocialButton,
  socialButtonVariants,
  socialPlatformConfig,
}
export type {
  SocialButtonMessages,
  SocialButtonProps,
  SocialButtonSize,
  SocialButtonVariant,
  SocialPlatform,
}
