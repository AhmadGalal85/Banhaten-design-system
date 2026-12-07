import * as React from "react"
import {
  Article as ArticleIcon,
  Asterisk as AsteriskIcon,
  Bolt as BoltIcon,
  Brush as BrushIcon,
  ChangeHistory as ChangeHistoryIcon,
  Code as CodeIcon,
  Contrast as ContrastIcon,
  Gesture as GestureIcon,
  Grain as GrainIcon,
  Navigation as NavigationIcon,
  Send as SendIcon,
  Token as TokenIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type Account, type OwnerId, type Stage, FIT_BARS, fitMeter, owners, stageTone } from "./data"

/**
 * Small shared pieces every view uses: logo tiles, owner initials, stage tags
 * and the fit meter. Their styles live in one-more-test.css.
 */

export type Icon = React.ComponentType<React.SVGProps<SVGSVGElement>>

/** Stand-in glyphs for the company logos (the real marks are not copied). */
const logoGlyph: Record<string, Icon> = {
  perplexity: AsteriskIcon,
  cursor: CodeIcon,
  linear: ContrastIcon,
  supabase: BoltIcon,
  resend: SendIcon,
  framer: NavigationIcon,
  figma: BrushIcon,
  vercel: ChangeHistoryIcon,
  notion: ArticleIcon,
  clerk: TokenIcon,
  raycast: GrainIcon,
  arc: GestureIcon,
}

/** Square logo tile. `size` picks the tile: sm 16, md 20 (default), lg 32, xl 40. */
export function Logo({ account, size = "md" }: { account: Pick<Account, "slug" | "tone">; size?: "sm" | "md" | "lg" | "xl" }) {
  const Glyph = logoGlyph[account.slug] ?? AsteriskIcon
  return (
    <span className="omt-logo" data-tone={account.tone} data-size={size} aria-hidden="true">
      <Glyph />
    </span>
  )
}

/** Round owner initials, tinted per owner. */
export function Initials({ owner, size = "md" }: { owner: OwnerId; size?: "sm" | "md" | "lg" }) {
  return (
    <span className="omt-initials" data-owner={owner} data-size={size} aria-hidden="true">
      {owner.toUpperCase()}
    </span>
  )
}

export function OwnerName({ owner, full = false }: { owner: OwnerId; full?: boolean }) {
  return (
    <span className="omt-owner">
      <Initials owner={owner} />
      {full ? owners[owner].name : owners[owner].short}
    </span>
  )
}

/** Grey tag with the stage's coloured dot. */
export function StageTag({ stage }: { stage: Stage }) {
  return (
    <span className="omt-stage" data-stage={stageTone[stage]}>
      {stage}
    </span>
  )
}

/** Just the coloured stage dot. */
export function StageDot({ stage }: { stage: Stage }) {
  return <span className="omt-stage-dot" data-stage={stageTone[stage]} aria-hidden="true" />
}

/** Segmented bars, coloured by band (≥90 green, ≥70 blue, else amber). */
export function FitBars({ score, bars = FIT_BARS }: { score: number; bars?: number }) {
  const { filled, band } = fitMeter(score, bars)
  return (
    <span className="omt-fit-bars" data-band={band} aria-hidden="true">
      {Array.from({ length: bars }, (_, index) => (
        <span key={index} className="omt-fit-bar" data-on={index < filled ? "" : undefined} />
      ))}
    </span>
  )
}

export function FitMeter({ score }: { score: number }) {
  return (
    <span className="omt-fit">
      <span className="omt-fit-score">{score}</span>
      <FitBars score={score} />
    </span>
  )
}

/** Blue unread dot. */
export function Unread({ label = "Unread" }: { label?: string }) {
  return <span className="omt-unread" role="img" aria-label={label} />
}

/**
 * Closes a popover or panel on Escape and on a click outside `ref`. A click on
 * `ignore` (the button that opened it, which toggles it itself) does not count.
 */
export function useDismiss(
  ref: React.RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void,
  ignore?: React.RefObject<HTMLElement | null>,
) {
  const latest = React.useRef(onClose)
  React.useEffect(() => {
    latest.current = onClose
  })
  React.useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") latest.current()
    }
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node
      if (ignore?.current?.contains(target)) return
      if (ref.current && !ref.current.contains(target)) latest.current()
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [ref, open, ignore])
}
