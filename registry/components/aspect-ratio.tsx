"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"

const aspectRatioBreakpoints = ["sm", "md", "lg", "xl", "2xl"] as const

type AspectRatioBreakpoint = (typeof aspectRatioBreakpoints)[number]

/**
 * A ratio per breakpoint, mobile first. `base` applies below `sm`; each
 * breakpoint keeps applying until a larger one overrides it. The breakpoints
 * are Tailwind's defaults, the same as the `--bh-breakpoint-*` tokens.
 */
type AspectRatioResponsiveValue = { base: number } & Partial<
  Record<AspectRatioBreakpoint, number>
>

type AspectRatioProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Width divided by height, such as `16 / 9`, or one ratio per breakpoint. Defaults to 1. */
  ratio?: number | AspectRatioResponsiveValue
  /** Render the only child as the box instead of a `div`. */
  asChild?: boolean
}

// One box sized by the CSS `aspect-ratio` property. It is full width until a
// width class replaces `w-full`; `relative` keeps overlays positioned inside.
//
// Media placed directly inside fills the box, and so does media that is the
// box itself (`asChild`). `:where()` keeps these rules at zero specificity, so
// a class on the media (such as `object-contain`) still wins.
const aspectRatioClassName =
  "relative w-full overflow-hidden rounded-[var(--bh-radius-xl-10)] bg-[var(--bh-bg-neutral-subtle)] [:where(&>img,&>video,&>iframe,&>picture,&>picture>img,&:is(img,video,iframe))]:block [:where(&>img,&>video,&>iframe,&>picture,&>picture>img)]:size-full [:where(&>img,&>video,&>picture>img,&:is(img,video))]:object-cover [:where(&>iframe,&:is(iframe))]:border-0"

// One class per breakpoint, written out so Tailwind can find them.
const responsiveRatioClassName =
  "[aspect-ratio:var(--aspect-ratio-base)] sm:[aspect-ratio:var(--aspect-ratio-sm,var(--aspect-ratio-base))] md:[aspect-ratio:var(--aspect-ratio-md,var(--aspect-ratio-base))] lg:[aspect-ratio:var(--aspect-ratio-lg,var(--aspect-ratio-base))] xl:[aspect-ratio:var(--aspect-ratio-xl,var(--aspect-ratio-base))] 2xl:[aspect-ratio:var(--aspect-ratio-2xl,var(--aspect-ratio-base))]"

function getResponsiveRatioStyle(ratio: AspectRatioResponsiveValue) {
  // Fill the gaps so every breakpoint variable is set; an unset one would
  // reset aspect-ratio to auto and collapse the box.
  let current = ratio.base
  const style: Record<string, number> = { "--aspect-ratio-base": current }

  for (const breakpoint of aspectRatioBreakpoints) {
    current = ratio[breakpoint] ?? current
    style[`--aspect-ratio-${breakpoint}`] = current
  }

  return style as React.CSSProperties
}

const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  function AspectRatio(
    { asChild = false, className, ratio, style, ...props },
    ref
  ) {
    const Comp = asChild ? Slot : "div"
    const value = ratio ?? 1
    const isResponsive = typeof value === "object"

    return (
      <Comp
        data-slot="aspect-ratio"
        ref={ref}
        className={cn(
          aspectRatioClassName,
          isResponsive && responsiveRatioClassName,
          className
        )}
        style={{
          ...(isResponsive
            ? getResponsiveRatioStyle(value)
            : { aspectRatio: value }),
          ...style,
        }}
        {...props}
      />
    )
  }
)

export { AspectRatio }
export type { AspectRatioProps, AspectRatioResponsiveValue }
