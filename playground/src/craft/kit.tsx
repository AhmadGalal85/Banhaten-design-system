import * as React from "react"
import {
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/hooks/use-direction"
import { cn } from "@/lib/utils"
import type { BrandTheme, Direction, Theme } from "../app/types"
import { LanguageProvider } from "../landing/widget"

/** One step of a chapter's own loop. The same loop is what a recorded clip would show. */
export const BEAT_MS = 1600

/**
 * Runs a chapter through its states on a steady beat. Off until someone presses
 * Play, so nothing on the page moves on its own.
 */
export function useAutoplay(step: () => void, interval = BEAT_MS) {
  const [playing, setPlaying] = React.useState(false)
  const latest = React.useRef(step)
  React.useEffect(() => { latest.current = step })
  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => latest.current(), interval)
    return () => window.clearInterval(timer)
  }, [playing, interval])
  return { playing, toggle: () => setPlaying((value) => !value) }
}

type Autoplay = ReturnType<typeof useAutoplay>

type ChapterProps = {
  id: string
  number: string
  title: string
  claim: string
  controls?: React.ReactNode
  autoplay?: Autoplay
  note?: React.ReactNode
  children: React.ReactNode
}

/** One claim, the controls that test it, and the live stage that proves it. */
export function Chapter({ id, number, title, claim, controls, autoplay, note, children }: ChapterProps) {
  const headingId = `craft-${id}-title`
  return (
    <section
      id={`craft-${id}`}
      data-slot="craft-chapter"
      aria-labelledby={headingId}
      className="grid min-w-0 scroll-mt-[var(--bh-space-11xl-96)] gap-[var(--bh-space-5xl-24)]"
    >
      <header className="grid max-w-[640px] gap-[var(--bh-space-md-8)]">
        <span className="bh-text-body-sm-medium tabular-nums text-[var(--bh-content-subtle)]">{number}</span>
        <h2 id={headingId} className="bh-text-heading-md-semibold text-[var(--bh-content-default)]">{title}</h2>
        <p className="bh-text-body-lg-regular text-pretty text-[var(--bh-content-muted)]">{claim}</p>
      </header>
      {controls || autoplay ? (
        <div className="flex min-w-0 flex-wrap items-center gap-x-[var(--bh-space-5xl-24)] gap-y-[var(--bh-space-xl-12)]">
          {controls}
          {autoplay ? (
            <Button
              variant="secondary"
              size="sm"
              className="ms-auto"
              aria-label={`${autoplay.playing ? "Pause" : "Play"} the ${title} loop`}
              aria-pressed={autoplay.playing}
              onClick={autoplay.toggle}
            >
              {autoplay.playing
                ? <PauseIcon aria-hidden="true" data-icon="inline-start" />
                : <PlayArrowIcon aria-hidden="true" data-icon="inline-start" />}
              {autoplay.playing ? "Pause" : "Play"}
            </Button>
          ) : null}
        </div>
      ) : null}
      {children}
      {note ? <p className="bh-text-body-sm-regular max-w-[720px] text-pretty text-[var(--bh-content-subtle)]">{note}</p> : null}
    </section>
  )
}

/** A named control in a chapter's control row. */
export function Control({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
      <span aria-hidden="true" className="bh-text-body-sm-regular shrink-0 text-[var(--bh-content-muted)]">{label}</span>
      {children}
    </div>
  )
}

type SceneProps = React.ComponentPropsWithoutRef<"div"> & {
  brand?: BrandTheme
  mode?: Theme
  direction?: Direction
}

/**
 * A part of the page with its own theme, color mode, direction and language.
 * Everything inside reads the same tokens the real product would.
 */
export const Scene = React.forwardRef<HTMLDivElement, SceneProps>(function Scene(
  { brand = "gray", mode = "light", direction = "ltr", className, children, ...props },
  ref
) {
  const arabic = direction === "rtl"
  return (
    <div
      ref={ref}
      data-theme={brand}
      dir={direction}
      lang={arabic ? "ar" : "en"}
      className={cn("min-w-0 text-[var(--bh-content-default)]", mode === "dark" && "dark", className)}
      {...props}
    >
      <DirectionProvider dir={direction}>
        <LanguageProvider arabic={arabic}>{children}</LanguageProvider>
      </DirectionProvider>
    </div>
  )
})

/** The framed area a chapter's proof sits in. */
export const stageClass = "min-w-0 rounded-[var(--bh-radius-6xl-28)] bg-[var(--bh-bg-muted)] p-[var(--bh-space-3xl-16)] md:p-[var(--bh-space-6xl-32)]"

/** A result line under a stage: the measured fact, said plainly. */
export function Readout({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="status" className={cn("flex min-w-0 flex-wrap items-center gap-[var(--bh-space-md-8)] bh-text-body-sm-regular text-[var(--bh-content-muted)]", className)}>
      {children}
    </div>
  )
}

/** Next item in a list, wrapping at the end. */
export function after<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
