import * as React from "react"

import { SkeletonText } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/** When the wall fills in: every tile starts as a skeleton, then turns real one after another. */
export const INTRO = { start: 700, stagger: 110, settle: 420 } as const

type WallClockValue = {
  /** False while the wall is paused. */
  playing: boolean
  /** Goes up by one on every replay, so tiles start over. */
  run: number
  /** True when tiles should skip the skeleton intro (reduced motion). */
  instant: boolean
}

export const WallClock = React.createContext<WallClockValue>({ playing: false, run: 0, instant: true })
const TileLive = React.createContext(false)

/**
 * A counter that goes up once every `every` ms while the wall plays and the tile is shown.
 * Tiles derive everything they show from it, so pausing freezes the wall and a replay resets it.
 */
export function useStep(every: number, offset = 0) {
  const { playing, run } = React.useContext(WallClock)
  const live = React.useContext(TileLive)
  const [step, setStep] = React.useState(0)

  React.useEffect(() => { setStep(0) }, [run])
  React.useEffect(() => {
    if (!playing || !live) return
    let interval = 0
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => setStep((value) => value + 1), every)
    }, offset)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [playing, live, every, offset, run])

  return step
}

/** The value at `step` in a list that loops. */
export function loop<T>(items: readonly T[], step: number): T {
  return items[((step % items.length) + items.length) % items.length]
}

/** Text being typed one character per step, held when complete for `hold` steps, then started over. */
export function typed(text: string, step: number, hold = 14) {
  const position = step % (text.length + hold)
  return text.slice(0, Math.min(position, text.length))
}

/** Reveal order for tile `index` of `total`: spread across the wall instead of sweeping row by row. */
export function revealOrder(index: number, total: number) {
  return (index * 7) % total
}

type TileProps = Omit<React.ComponentProps<"section">, "aria-label"> & {
  label: string
  order: number
  tone?: "default" | "brand"
}

export function Tile({ children, className, label, order, tone = "default", ...props }: TileProps) {
  const { run, instant } = React.useContext(WallClock)
  const [shown, setShown] = React.useState(instant)

  React.useEffect(() => {
    if (instant) {
      setShown(true)
      return
    }
    setShown(false)
    const id = window.setTimeout(() => setShown(true), INTRO.start + order * INTRO.stagger)
    return () => window.clearTimeout(id)
  }, [run, order, instant])

  return (
    <section
      aria-label={label}
      data-shown={shown ? "true" : "false"}
      data-slot="wall-tile"
      data-tone={tone}
      className={cn("bh-wall__tile", className)}
      {...props}
    >
      <TileLive.Provider value={shown}>
        <div className="bh-wall__content">{children}</div>
      </TileLive.Provider>
      <div aria-hidden="true" className="bh-wall__skeleton">
        <SkeletonText lineCount={3} widths={["48%", "100%", "72%"]} />
      </div>
    </section>
  )
}

export function Caption({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("bh-text-body-xs-medium text-[var(--bh-content-subtle)]", className)}>{children}</span>
}
