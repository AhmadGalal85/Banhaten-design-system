import * as React from "react"
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  PauseIcon,
  PlayArrowIcon,
  ReplayIcon,
} from "@/components/ui/icons"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { Alert } from "@/components/ui/alert"
import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/expanded/EmptyState"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { Toaster, toast } from "@/components/ui/toast"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { directionById, directions, recommended, type Direction } from "./brand-directions"
import type { Cut } from "./brand-lettering"
import { Lettering, Mark } from "./brand-mark"
import { MotionContext, Surface } from "./brand-surface"
import { BrandObject, Icons, Landing, Lines, LiveWord, Notification, Posters, Release, Stickers, towers } from "./brand-uses"
import "./brand.css"

const pageColors = ({ page }: Direction) => ({
  "--paper": page.paper, "--ink": page.ink, "--band": page.band, "--on-band": page.onBand, "--deep": page.deep, "--on-deep": page.onDeep,
}) as React.CSSProperties

/* --- All three ------------------------------------------------------------ */

const facts = [["Starts from", "source"], ["Feels", "feels"], ["Best at", "strength"], ["Watch out", "risk"]] as const

function Overview() {
  return (
    <main className="bd-page bd-overview">
      <header className="bd-intro">
        <h2 className="bh-text-display-sm">Three ways Banhaten could look and sound</h2>
        <p className="bh-text-body-lg-regular">
          Each one grows out of something we already have: our name, our city or our mark. Open one to see it at full size.
        </p>
      </header>

      <div className="bd-panels">
        {directions.map((direction) => (
          <article key={direction.id} style={pageColors(direction)}>
            <a className="bd-panel" href={`#brand/${direction.id}`} aria-label={`Open ${direction.name}`}>
              <span className="bd-panel-line">
                <Lines lines={direction.line.map((line) => line.toUpperCase())} cut={direction.id} tall={direction.id === "skyline" ? 0.6 : 0} dotColor={direction.id === "dot" ? "#FF5433" : undefined} decorative />
              </span>
              <span className="bd-panel-art">
                <Surface kind={direction.id} live span={{ skyline: 58, honey: 2.4, dot: 66 }[direction.id]} time={{ skyline: 6, honey: 22, dot: 0 }[direction.id]} />
                {direction.id === "honey" ? <Mark className="bd-panel-mark" /> : null}
              </span>
            </a>
            <div className="bd-panel-title">
              <h3 className="bh-text-heading-md-semibold">{direction.name}</h3>
              <span className="bh-text-heading-md-semibold" lang="ar" dir="rtl">{direction.nameArabic}</span>
              {direction.id === recommended ? <Badge color="green">Recommended</Badge> : null}
            </div>
            <p className="bh-text-body-md-regular">{direction.idea}</p>
            <dl>
              {facts.map(([label, key]) => (
                <div key={key}>
                  <dt className="bh-text-body-xs-medium">{label}</dt>
                  <dd className="bh-text-body-sm-regular">{direction[key]}</dd>
                </div>
              ))}
            </dl>
            <Button asChild variant="secondary"><a href={`#brand/${direction.id}`}>Open {direction.name}<ArrowForwardIcon data-icon="inline-end" aria-hidden /></a></Button>
          </article>
        ))}
      </div>

      <section className="bd-pick">
        <h2 className="bh-text-heading-2xl-bold">Why Skyline</h2>
        <p className="bh-text-body-lg-regular">
          It is the only one where the product is the picture: the city is made of our components, so the brand grows every time we ship.
          Whichever you pick, keep two things from the others: Honey’s warmth for the voice, and Dot’s reading of the mark.
        </p>
      </section>

      <LetteringLab />
    </main>
  )
}

/** One alphabet for both scripts, drawn on the same grid, in three cuts. */
function LetteringLab() {
  const [cut, setCut] = React.useState<Cut>("skyline")
  const [rise, setRise] = React.useState(1.4)
  const [kashida, setKashida] = React.useState(3)
  const heights = towers(1, rise)
  return (
    <section className="bd-lab" style={pageColors(directionById(cut)!)}>
      <header>
        <div>
          <h2 className="bh-text-heading-2xl-bold">Lettering for both scripts</h2>
          <p className="bh-text-body-md-regular">
            Drawn for this page after square Kufic, on one grid with one stroke. English grows up, the way buildings do. Arabic grows sideways, the way it always has.
          </p>
        </div>
        <SegmentedControl type="single" value={cut} onValueChange={(next) => { if (next) setCut(next as Cut) }} aria-label="Cut">
          {directions.map(({ id, name }) => <SegmentedControlItem key={id} value={id}>{name}</SegmentedControlItem>)}
        </SegmentedControl>
      </header>
      <div className="bd-lab-words">
        <div><Lettering text="BANHATEN" cut={cut} rise={heights} /></div>
        <div dir="rtl"><Lettering text="بنهـاتن" cut={cut} kashida={kashida} /></div>
      </div>
      <div className="bd-lab-controls">
        <label className="bh-text-body-sm-medium"><span>English height</span>
          <Slider ariaLabels={["English height"]} className="data-[orientation=horizontal]:w-full" size="sm" min={0} max={3} step={0.1} value={[rise]} onValueChange={([next]) => setRise(next)} />
        </label>
        <label className="bh-text-body-sm-medium"><span>Arabic width</span>
          <Slider ariaLabels={["Arabic width"]} className="data-[orientation=horizontal]:w-full" size="sm" min={0} max={8} step={0.1} value={[kashida]} onValueChange={([next]) => setKashida(next)} />
        </label>
      </div>
    </section>
  )
}

/* --- One direction -------------------------------------------------------- */

function MarkState({ direction, index }: { direction: Direction; index: number }) {
  const { id, colors } = direction
  if (id === "skyline") return <Surface kind="skyline" built={[0, 0.2, 0.45, 1][index]} span={[32, 34, 40, 62][index]} time={9} />
  if (id === "honey") return <Mark star="#FFB300" fill={[0, 0.34, 0.72, 1][index]} style={{ color: colors[3].hex }} />
  const quiet = "color-mix(in srgb, currentColor 16%, transparent)"
  return <Mark dots={index === 1 ? quiet : undefined} pixels={index === 0 ? quiet : undefined} star={index === 3 ? colors[4].hex : undefined} />
}

function Voice({ direction }: { direction: Direction }) {
  const { voice } = direction
  const again = () => toast("Saved", { description: "Your changes are up to date.", intent: "success" })
  return (
    <section className="bd-section bd-voice" style={direction.tokens}>
      <header>
        <h2 className="bh-text-heading-2xl-bold">How it talks</h2>
        <p className="bh-text-body-lg-regular">{voice.summary}</p>
        <p className="bh-text-body-md-regular">The joke goes in the title. The next sentence always says what happened or what to do.</p>
      </header>
      <div className="bd-voice-grid">
        <div>
          <h3 className="bh-text-body-xs-medium">Something worked</h3>
          <div className="bd-voice-card">
            <p className="bh-text-heading-md-semibold">{voice.saved}</p>
            <p className="bh-text-heading-md-semibold" lang="ar" dir="rtl">{voice.savedArabic}</p>
            <Button onClick={() => toast(voice.saved, { description: "Your changes are up to date.", intent: "success" })}>Save changes</Button>
          </div>
        </div>
        <div>
          <h3 className="bh-text-body-xs-medium">Nothing to show</h3>
          <div className="bd-voice-card">
            <EmptyState size="compact" align="center" title={voice.empty.title} description={voice.empty.description} illustration={<Mark width={40} height={40} style={{ color: "var(--ink)" }} />} actions={[{ label: "Add project" }]} />
          </div>
        </div>
        <div>
          <h3 className="bh-text-body-xs-medium">Something broke</h3>
          <div className="bd-voice-card">
            <Alert status="danger" title={voice.error.title} description={voice.error.description} actions={[{ label: "Try again", onClick: again }]} isExpandable role="note" />
          </div>
        </div>
      </div>
    </section>
  )
}

function DirectionPage({ direction }: { direction: Direction }) {
  const { id: cut, colors } = direction
  const [run, setRun] = React.useState(0)
  const next = directions[(directions.indexOf(direction) + 1) % directions.length]
  return (
    <main className="bd-page bd-direction" style={pageColors(direction)}>
      <section className="bd-hero" aria-label={`The ${direction.name} surface`}>
        <Surface key={run} kind={cut} live interactive time={{ skyline: 6, honey: 22, dot: 0 }[cut]} center={cut === "skyline" ? CITY_CENTER : undefined} />
        {cut === "honey" ? <Mark className="bd-hero-mark" /> : null}
        <div className="bd-hero-note">
          <p className="bh-text-body-sm-medium">{direction.surface}</p>
          {cut === "skyline" ? <Button size="sm" variant="ghost" onClick={() => setRun(run + 1)}><ReplayIcon data-icon="inline-start" aria-hidden />Build it again</Button> : null}
        </div>
      </section>

      <section className="bd-band">
        <h2>
          <Lines lines={direction.line.map((line) => line.toUpperCase())} cut={cut} tall={cut === "skyline" ? 0.7 : 0} dotColor={cut === "dot" ? "#FF5433" : undefined} />
          <Lines lines={direction.lineArabic} cut={cut} dotColor={cut === "dot" ? "#FF5433" : undefined} />
        </h2>
        <div>
          <p className="bh-text-heading-lg-medium">{direction.story}</p>
          <p className="bh-text-body-lg-regular">{direction.idea}</p>
        </div>
      </section>

      <section className="bd-section">
        <h2 className="bh-text-heading-2xl-bold">The parts</h2>
        <div className="bd-words">
          <figure>
            <div><LiveWord text="BANHATEN" cut={cut} rest={cut === "skyline" ? 1.1 : 0} reach={cut === "skyline" ? 2.6 : 1.3} /></div>
            <figcaption className="bh-text-body-xs-medium">Move across it. English grows up.</figcaption>
          </figure>
          <figure>
            <div dir="rtl"><LiveWord text="بنهـاتن" cut={cut} rest={1} reach={3} dotColor={cut === "dot" ? "#FF5433" : undefined} /></div>
            <figcaption className="bh-text-body-xs-medium">Arabic grows sideways.</figcaption>
          </figure>
        </div>

        <h3 className="bh-text-heading-md-semibold">{direction.mark.title}</h3>
        <ol className="bd-marks">
          {direction.mark.states.map((state, index) => (
            <li key={state}><div><MarkState direction={direction} index={index} /></div><span className="bh-text-body-xs-medium">{state}</span></li>
          ))}
        </ol>

        <h3 className="bh-text-heading-md-semibold">Five colors, in the amounts to use them</h3>
        <ul className="bd-colors">
          {colors.map(({ name, hex, ink, share, use }) => (
            <li key={name} style={{ background: hex, color: ink, flexGrow: share }}>
              <span className="bh-text-body-sm-semibold">{name}</span>
              <span className="bh-text-code-2xs-regular">{hex}</span>
              <span className="bh-text-body-xs-regular">{use}</span>
            </li>
          ))}
        </ul>
      </section>

      <Voice direction={direction} />

      <section className="bd-section">
        <h2 className="bh-text-heading-2xl-bold">Out in the world</h2>
        <div className="bd-uses">
          <Posters direction={direction} />
          <BrandObject direction={direction} />
          <Landing direction={direction} />
          <Notification direction={direction} />
          <Release direction={direction} />
          <Icons direction={direction} />
          <Stickers direction={direction} />
        </div>
      </section>

      <a className="bd-next" href={`#brand/${next.id}`} style={pageColors(next)}>
        <span className="bh-text-body-md-medium">Next direction</span>
        <Lettering text={next.name.toUpperCase()} cut={next.id} rise={next.id === "skyline" ? towers(2, 1) : undefined} />
      </a>
    </main>
  )
}

const CITY_CENTER = [0.5, 0.52] as const

export default function BrandPage({ hash = "#brand" }: { hash?: string }) {
  const { settings } = useAppearanceSettings()
  const { radiusMode, englishFont, arabicFont } = settings
  const direction = directionById(hash.split("/")[1])
  const reduced = useReducedMotion()
  const [playing, setPlaying] = React.useState<boolean | null>(null)
  const moving = playing ?? !reduced
  // Each direction brings its own colors, so the page stays light and neutral around them.
  useDocumentMode("light", "ltr", "gray", radiusMode, englishFont, arabicFont)

  React.useEffect(() => {
    const previous = document.title
    document.title = direction ? `${direction.name}, a brand direction for Banhaten` : "Brand directions for Banhaten"
    return () => { document.title = previous }
  }, [direction])
  React.useLayoutEffect(() => { document.documentElement.scrollTo?.({ top: 0, behavior: "instant" }) }, [direction])

  return (
    <MotionContext.Provider value={moving}>
      <div className="bd" dir="ltr" lang="en" style={direction?.tokens}>
        <AppHeader>
          <AppHeaderStart className="min-w-0 gap-[var(--bh-space-md-8)]">
            <Button asChild size="icon-sm" variant="ghost">
              <a href="#showcase-all" aria-label="Back to Showcase" title="Back to Showcase"><ArrowBackIcon aria-hidden /></a>
            </Button>
            <h1 className="bh-text-body-sm-semibold truncate">Brand directions</h1>
          </AppHeaderStart>
          <AppHeaderEnd className="gap-[var(--bh-space-md-8)]">
            <SegmentedControl
              type="single" size="sm" aria-label="Direction" value={direction?.id ?? "all"}
              onValueChange={(next) => { if (next) window.location.hash = next === "all" ? "#brand" : `#brand/${next}` }}
            >
              <SegmentedControlItem value="all">All</SegmentedControlItem>
              {directions.map(({ id, name }) => <SegmentedControlItem key={id} value={id}>{name}</SegmentedControlItem>)}
            </SegmentedControl>
            <Button size="icon-sm" variant="ghost" aria-label={moving ? "Pause motion" : "Play motion"} onClick={() => setPlaying(!moving)}>
              {moving ? <PauseIcon aria-hidden /> : <PlayArrowIcon aria-hidden />}
            </Button>
          </AppHeaderEnd>
        </AppHeader>
        {direction ? <DirectionPage key={direction.id} direction={direction} /> : <Overview />}
        <Toaster />
      </div>
    </MotionContext.Provider>
  )
}
