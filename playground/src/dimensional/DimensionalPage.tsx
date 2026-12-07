import * as React from "react"
import {
  ArrowForward as ArrowForwardIcon,
  PlayArrow as PlayArrowIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import { FILM, FILM_STEPS } from "./film"
import { Sheet, type FilmRequest } from "./Sheet"
import { subjects, type Reading } from "./subjects"
import "./dimensional.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

const today = new Date().toISOString().slice(0, 10)

/**
 * Exploration, dimensional drawing: a component documented the way hardware is, on one technical sheet.
 * After Enes Ozturk's dimensional-drawing skill and Apple's accessory drawings. Here the sheet is not
 * written by hand: every number is read from the live component at the bottom of the page.
 */
export default function DimensionalPage() {
  const [id, setId] = React.useState(subjects[0].id)
  const [reading, setReading] = React.useState<Reading | null>(null)
  const [film, setFilm] = React.useState<FilmRequest>({ from: 0, id: 0 })
  const [beat, setBeat] = React.useState<number | null>(null)
  const play = (from: number) => setFilm((current) => ({ from, id: current.id + 1 }))
  const hostRef = React.useRef<HTMLDivElement>(null)
  const subject = subjects.find((item) => item.id === id) ?? subjects[0]

  useDocumentMode("light", "ltr", "gray", "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Dimensional drawing" }, [])

  // Read the live part: once it is laid out, again when fonts land, and whenever it changes size.
  React.useLayoutEffect(() => {
    const host = hostRef.current
    if (!host) return
    let live = true
    const read = () => { if (live) setReading(subject.read(host)) }
    setReading(null)
    read()
    void document.fonts?.ready.then(read)
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(read) : null
    observer?.observe(host)
    return () => { live = false; observer?.disconnect() }
  }, [subject])

  // Play the film once, when the first sheet has been measured.
  const drawn = React.useRef(false)
  React.useEffect(() => {
    if (!reading || drawn.current) return
    drawn.current = true
    play(0)
  }, [reading])

  return (
    <div className="min-h-screen bg-[var(--bh-bg-subtle)] text-[var(--bh-content-default)]" dir="ltr" lang="en">
      <DirectionProvider dir="ltr">
        <AppHeader dir="ltr" lang="en" className="sticky top-0 z-40">
          <AppHeaderStart className="min-w-0">
            <a href="#welcome" className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring)] focus-visible:outline-none">
              <img src={logo} alt="" width={28} height={28} className="size-[28px] rounded-[var(--bh-radius-md-6)]" />
              <span className="bh-text-body-md-semibold">Banhaten</span>
            </a>
          </AppHeaderStart>
          <AppHeaderEnd className="ms-auto">
            <Button asChild size="sm" variant="ghost">
              <a href="#explorations">Explorations</a>
            </Button>
            <Button asChild size="sm">
              <a href="#overview">Playground<ArrowForwardIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" /></a>
            </Button>
          </AppHeaderEnd>
        </AppHeader>

        <main id="dimensional-main" className="mx-auto grid w-full max-w-[1760px] grid-cols-1 gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] pt-[var(--bh-space-6xl-32)] md:px-[var(--bh-space-6xl-32)]">
          <header className="flex flex-wrap items-end justify-between gap-[var(--bh-space-3xl-16)]">
            <div className="grid max-w-[680px] gap-[var(--bh-space-md-8)]">
              <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Exploration · Dimensional drawing</span>
              <h1 className="m-0 text-balance bh-text-heading-lg-semibold text-[var(--bh-content-default)]">
                A component, drawn like hardware.
              </h1>
              <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">
                One sheet per component: a plan with every distance named, the layers pulled apart, close-ups of the details and a table that ties each code to its token. Nothing on it is typed in. The numbers are measured from the live component at the bottom of this page, so the drawing changes when the component does.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
              <SegmentedControl aria-label="Component" density="compact" onValueChange={(value) => { if (typeof value === "string" && value) setId(value) }} value={id}>
                {subjects.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.name}</SegmentedControlItem>)}
              </SegmentedControl>
              <Button disabled={!reading} onClick={() => play(0)} size="sm" variant="secondary">
                <PlayArrowIcon aria-hidden="true" data-icon="inline-start" />
                Play the film
              </Button>
            </div>
          </header>

          <div className="dd grid gap-[var(--bh-space-5xl-24)]" data-slot="dd" data-subject={subject.id}>
            <section aria-label="Title block" className="dd-tb">
              <div className="dd-tb__big">
                <div>
                  <div className="dd-lbl">Banhaten component · dimensional drawing</div>
                  <h2>{subject.name}</h2>
                </div>
                <div className="dd-v">{subject.scope}</div>
              </div>
              <div><div className="dd-lbl">Dwg no.</div><div className="dd-v">{subject.dwg}</div></div>
              <div><div className="dd-lbl">Rev</div><div className="dd-v">{`Live · ${today}`}</div></div>
              <div><div className="dd-lbl">Sheets</div><div className="dd-v">1</div></div>
              <div><div className="dd-lbl">Units</div><div className="dd-v">CSS px @ 1×</div></div>
              <div><div className="dd-lbl">Scale</div><div className="dd-v">As noted per view</div></div>
              <div><div className="dd-lbl">Source</div><div className="dd-v" style={{ textTransform: "none" }}>{subject.source}</div></div>
              <div className="dd-tb__notes">
                <ol>
                  <li><b>Notes:</b> do not scale from screen. Read the numbers.</li>
                  <li>All dimensions are CSS px at 1×, measured from the live component.</li>
                  <li>Slots are placeholders. Text, icons and copy are not part of the drawing.</li>
                </ol>
                <ol start={4}>
                  <li>Every dimension is a code (S1, R2, H1…). The tables give its value and its token.</li>
                  <li>Hug = sized by its content · Flex = takes the space left · Fill = full width of its parent.</li>
                  <li>Grayscale by design. Colour is out of scope.</li>
                </ol>
              </div>
              <div className="dd-tb__figs">
                {(reading?.keys ?? []).map(([label, value]) => (
                  <div key={label}><div className="dd-lbl">{label}</div><div className="dd-v">{value}</div></div>
                ))}
              </div>
            </section>

            <section aria-label="Drawing sheet">
              <div className="dd-scroll">
                {reading ? (
                  <Sheet key={subject.id} label={`${subject.name}: plan view with named dimensions, exploded layers, detail views and variable tables`} film={film} onBeat={setBeat} spec={reading.spec} />
                ) : (
                  <div className="dd-measuring" role="status">Measuring the live component…</div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)] pt-[var(--bh-space-xl-12)]">
                <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Film steps</span>
                <SegmentedControl
                  aria-label="Film step"
                  density="compact"
                  onValueChange={(value) => { if (typeof value === "string" && value && reading) play(FILM.beats[Number(value)]) }}
                  value={beat === null ? "" : String(beat)}
                >
                  {FILM_STEPS.map((step, i) => <SegmentedControlItem key={step} value={String(i)}>{`${i + 1} · ${step}`}</SegmentedControlItem>)}
                </SegmentedControl>
              </div>
              <div className="dd-foot">
                <span>{`${today} | Banhaten component reference`}</span>
                <span><b>{`${subject.name}, architecture`}</b>{" | 1"}</span>
              </div>
            </section>
          </div>

          <section aria-labelledby="dimensional-live" className="grid gap-[var(--bh-space-xl-12)]">
            <div className="grid gap-[var(--bh-space-xs-4)]">
              <h2 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]" id="dimensional-live">The live part</h2>
              <p className="m-0 max-w-[680px] bh-text-body-sm-regular text-[var(--bh-content-muted)]">
                {`This is the real <${subject.name} /> the sheet above was measured from. Its text is only there to give the slots a size.`}
              </p>
            </div>
            <div className="flex justify-center rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-default)] p-[var(--bh-space-7xl-40)] outline-solid outline-[length:var(--bh-border-width-default)] outline-[color:var(--bh-border-subtle)]" data-slot="dd-specimen" key={subject.id} ref={hostRef}>
              {subject.specimen}
            </div>
          </section>
        </main>
      </DirectionProvider>
    </div>
  )
}
