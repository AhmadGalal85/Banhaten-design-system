import * as React from "react"

import { cuts, isArabic, setText, type Cut, type SetOptions } from "./brand-lettering"

/** The mark on its 28 unit grid: four of the calligrapher’s dots and four pixels. */
export const markDots = ["M14 10.69 10.69 7.38 14 4.07l3.31 3.31Z", "M23.93 14l-3.31 3.31L17.31 14l3.31-3.31Z", "M14 23.93l-3.31-3.31L14 17.31l3.31 3.31Z", "M10.69 14l-3.31 3.31L4.07 14l3.31-3.31Z"]
export const markPixels = ["M17.31 7.38h3.31v3.31h-3.31Z", "M17.31 17.31h3.31v3.31h-3.31Z", "M7.38 17.31h3.31v3.31H7.38Z", "M7.38 7.38h3.31v3.31H7.38Z"]
/** The space the eight tiles leave open. Nobody drew it. */
export const markStar = "M14 10.69 17.31 7.38V10.69H20.62L17.31 14 20.62 17.31H17.31V20.62L14 17.31 10.69 20.62V17.31H7.38L10.69 14 7.38 10.69H10.69V7.38Z"

export type MarkProps = Omit<React.SVGProps<SVGSVGElement>, "fill"> & {
  dots?: string
  pixels?: string
  star?: string
  /** How full the star is, 0 to 1. */
  fill?: number
}

export function Mark({ dots = "currentColor", pixels = "currentColor", star, fill = 1, ...props }: MarkProps) {
  const id = React.useId()
  return (
    <svg viewBox="4 4 20 20" aria-hidden {...props}>
      {star ? (
        <>
          <clipPath id={id}><path d={markStar} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <rect x="7" y={7.2 + (1 - fill) * 13.6} width="14" height="14" fill={star} />
          </g>
        </>
      ) : null}
      <path d={markDots.join("")} fill={dots} />
      <path d={markPixels.join("")} fill={pixels} />
    </svg>
  )
}

export type LetteringProps = Omit<React.SVGProps<SVGSVGElement>, "children"> & SetOptions & {
  text: string
  /** Colors only the dots: full stops in English, letter dots in Arabic. */
  dotColor?: string
  /** Hidden from assistive technology when the same words are next to it. */
  decorative?: boolean
}

/**
 * Sets a line in the brand lettering. One lattice unit is 1em / 2.56, so a font size is the height
 * of a capital, and lines set at the same font size share a weight.
 */
export function Lettering({ text, cut, rise, kashida, dotColor, decorative, style, ...props }: LetteringProps) {
  const { strokes, thin, dots, weight, box } = setText(text, { cut, rise, kashida })
  const unit = 1 / (2 + cuts[cut].weight)
  const round = cut === "honey"
  return (
    <svg
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative}
      aria-label={decorative ? undefined : text.replaceAll("ـ", "")}
      lang={isArabic(text) ? "ar" : "en"}
      style={{ display: "block", width: `${box.w * unit}em`, height: "auto", maxWidth: "100%", overflow: "visible", ...style }}
      {...props}
    >
      <g fill="none" stroke="currentColor" strokeLinejoin={round ? "round" : "miter"} strokeLinecap={round ? "round" : "square"}>
        <path d={strokes} strokeWidth={weight} />
        <path d={thin} strokeWidth={weight * 0.42} />
      </g>
      <path d={dots} fill={dotColor ?? "currentColor"} />
    </svg>
  )
}
