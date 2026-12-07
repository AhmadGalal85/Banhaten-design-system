import * as React from "react"

import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import { createFilm, FILM } from "./film"
import { filmGeometry, Sheet, type FilmRequest, type Stage } from "./Sheet"
import { subjects, type Reading } from "./subjects"
import "./dimensional.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

/** A vertical video frame, 9:16. The sheet is drawn in these units, so one unit is one video pixel. */
const PORTRAIT: Stage = { height: 1920, width: 1080 }
const STILL: FilmRequest = { from: 0, id: 0 }
/** How long the finished sheet is held at the end, in milliseconds. */
const HOLD = 1600
const DURATION = Math.round(FILM.end * FILM.speed * 1000) + HOLD

declare global {
  interface Window {
    /** The recorder's handle: set the film to a time and photograph it. */
    __ddFilm?: { duration: number; seek: (ms: number) => void }
  }
}

/**
 * The dimensional drawing film on a vertical stage, for recording (playground/scripts/record-dimensional.mjs).
 * It is the same sheet and the same film as the page; only the frame the camera looks through is taller.
 * Open #dimensional-drawing/film/modal (or card, button). It loops until the recorder takes the clock.
 */
export default function FilmView({ subjectId }: { subjectId: string }) {
  const subject = subjects.find((item) => item.id === subjectId) ?? subjects[0]
  const [reading, setReading] = React.useState<Reading | null>(null)
  const [ready, setReady] = React.useState(false)
  const benchRef = React.useRef<HTMLDivElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)

  useDocumentMode("light", "ltr", "gray", "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = `Banhaten — Dimensional drawing film, ${subject.name}` }, [subject])

  // Measure the live part once the fonts are in, so the film is never built from fallback metrics.
  React.useLayoutEffect(() => {
    const bench = benchRef.current
    if (!bench) return
    let live = true
    void (document.fonts?.ready ?? Promise.resolve()).then(() => { if (live) setReading(subject.read(bench)) })
    return () => { live = false }
  }, [subject])

  React.useEffect(() => {
    const svg = stageRef.current?.querySelector<SVGSVGElement>("[data-slot='dd-sheet']")
    if (!reading || !svg) return
    const movie = createFilm(svg, filmGeometry(reading.spec, PORTRAIT))
    const show = (ms: number) => movie.render(Math.min(FILM.end, ms / 1000 / FILM.speed))
    let frame = 0
    let started: number | null = null
    const tick = (now: number) => {
      if (started === null) started = now
      show((now - started) % (DURATION + 600))
      frame = requestAnimationFrame(tick)
    }
    show(0)
    frame = requestAnimationFrame(tick)
    window.__ddFilm = { duration: DURATION, seek: (ms) => { cancelAnimationFrame(frame); show(ms) } }
    setReady(true)
    return () => {
      cancelAnimationFrame(frame)
      movie.reset()
      delete window.__ddFilm
      setReady(false)
    }
  }, [reading])

  return (
    <div className="dd dd-film" dir="ltr" lang="en">
      <DirectionProvider dir="ltr">
        <div className="dd-film__stage" data-ready={ready ? "" : undefined} data-slot="dd-film-stage" ref={stageRef} style={{ height: PORTRAIT.height / 2, width: PORTRAIT.width / 2 }}>
          {reading ? (
            <Sheet film={STILL} label={`${subject.name}: dimensional drawing film`} poster={{ dwg: subject.dwg, keys: reading.keys, name: subject.name }} spec={reading.spec} stage={PORTRAIT} />
          ) : null}
          {/* The mark stays put while the camera moves. 48 CSS px is the file's own 96 px at the recorder's 2x. */}
          <img alt="Banhaten" className="dd-film__logo" height={48} src={logo} width={48} />
        </div>
        <div aria-hidden="true" className="dd-film__bench" ref={benchRef}>{subject.specimen}</div>
      </DirectionProvider>
    </div>
  )
}
