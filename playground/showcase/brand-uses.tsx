import * as React from "react"
import { CheckIcon, NotificationsIcon } from "@/components/ui/icons"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { isArabic, setText, type Cut } from "./brand-lettering"
import type { Direction } from "./brand-directions"
import { Lettering, Mark, type LetteringProps } from "./brand-mark"
import { MotionContext, Surface } from "./brand-surface"

const EM = { honey: 2.62, skyline: 2.58, dot: 2.56 }
const widthOf = (text: string, cut: Cut, kashida?: number) => setText(text, { cut, kashida }).box.w / EM[cut]

/** Heights for the letters of a line, so a row of capitals reads as a skyline. */
export const towers = (seed: number, tallest = 2) => (index: number) =>
  Math.round(Math.pow(Math.abs(Math.sin(index * 2.4 + seed)), 1.6) * tallest * 10) / 10

type LinesProps = Omit<LetteringProps, "text" | "rise"> & {
  lines: readonly string[]
  /** Share of the container the longest line takes up, in percent. */
  width?: number
  tall?: number
}

/** Sets lines so the longest one fills the container it is in. */
export function Lines({ lines, cut, width = 100, tall = 0, kashida, ...props }: LinesProps) {
  const longest = Math.max(...lines.map((line) => widthOf(line, cut, kashida)))
  return (
    <span className="bd-lines" dir={isArabic(lines[0]) ? "rtl" : "ltr"}>
      <span style={{ fontSize: `${width / longest}cqw` }}>
        {lines.map((line, index) => (
          <Lettering key={line} text={line} cut={cut} kashida={kashida} rise={tall ? towers(index * 3 + 1, tall) : undefined} {...props} />
        ))}
      </span>
    </span>
  )
}

/** Letters that answer the pointer: English gets taller under it, Arabic gets longer towards it. */
export function LiveWord({ text, cut, rest = 0, reach = 2.6, ...props }: Omit<LetteringProps, "rise" | "kashida"> & {
  /** Height of the skyline, or length of the kashida, when nothing touches it. */
  rest?: number
  reach?: number
}) {
  const arabic = isArabic(text)
  const motion = React.useContext(MotionContext)
  const [at, setAt] = React.useState<number | null>(null)
  const [pull, setPull] = React.useState(0)
  const target = React.useRef({ at: null as number | null, pull: 0, raf: 0 })
  const live = React.useRef({ at: 0.5, pull: 0 })

  const move = (next: number | null) => {
    const goal = target.current
    goal.at = next
    goal.pull = next === null ? 0 : 1
    if (!motion) { setAt(next); setPull(goal.pull); return }
    if (goal.raf) return
    const step = () => {
      const now = live.current
      now.at += ((goal.at ?? now.at) - now.at) * 0.16
      now.pull += (goal.pull - now.pull) * 0.13
      setAt(now.at)
      setPull(now.pull)
      const resting = Math.abs(goal.pull - now.pull) < 0.004 && Math.abs((goal.at ?? now.at) - now.at) < 0.002
      goal.raf = resting ? 0 : requestAnimationFrame(step)
    }
    goal.raf = requestAnimationFrame(step)
  }
  React.useEffect(() => {
    const goal = target.current
    return () => { cancelAnimationFrame(goal.raf); goal.raf = 0 }
  }, [])

  const letters = text.length
  const base = towers(1, rest)
  return (
    <span
      className="bd-live"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        move((event.clientX - box.left) / box.width)
      }}
      onPointerLeave={() => move(null)}
    >
      <Lettering
        text={text} cut={cut} {...props}
        rise={arabic ? undefined : (index) => {
          const far = (index + 0.5) / letters - (at ?? 0.5)
          return base(index) * (1 - pull * 0.6) + pull * reach * Math.exp(-far * far * 26)
        }}
        kashida={arabic ? rest + pull * reach * (1 - (at ?? 0.5)) * 2 : undefined}
      />
    </span>
  )
}

/** The surface seen through the letters. */
export function FilledWord({ text, cut, time, span, kashida }: { text: string; cut: Cut; time?: number; span?: number; kashida?: number }) {
  const { strokes, dots, weight, box } = setText(text, { cut, kashida })
  return (
    <span className="bd-filled" role="img" aria-label={text.replaceAll("ـ", "")} lang={isArabic(text) ? "ar" : "en"} style={{ aspectRatio: `${box.w} / ${box.h}` }}>
      <span
        style={{
          maskImage: `url("data:image/svg+xml,${encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.x} ${box.y} ${box.w} ${box.h}" preserveAspectRatio="none"><path d="${strokes}" fill="none" stroke="#000" stroke-width="${weight}" stroke-linejoin="round" stroke-linecap="round"/><path d="${dots}"/></svg>`
          )}")`,
          maskSize: "100% 100%",
        }}
      >
        <Surface kind={cut} live time={time} span={span} />
      </span>
    </span>
  )
}

/* --- In use --------------------------------------------------------------- */

function Footer({ children = "Banhaten design system" }: { children?: React.ReactNode }) {
  return (
    <span className="bd-poster-foot bh-text-body-2xs-medium">
      <Mark width={20} height={20} />
      <span>{children}</span>
    </span>
  )
}

/** Posters in both languages. Each direction composes its own; none of them is a translation of the other's layout. */
export function Posters({ direction }: { direction: Direction }) {
  const { id: cut, line, lineArabic } = direction
  if (cut === "skyline") {
    return (
      <>
        <figure className="bd-poster" style={{ background: "#F2592F", color: "#2B1150" }}>
          <div className="bd-poster-half"><Surface kind="skyline" time={31} span={74} center={[0.5, 0.42]} /></div>
          <div className="bd-poster-top"><Lines lines={["START WITH", "ONE BLOCK."]} cut={cut} tall={0.9} /></div>
          <Footer />
        </figure>
        <figure className="bd-poster" style={{ background: "#FFC2B4", color: "#2B1150" }}>
          <div className="bd-poster-top"><Lines lines={["ابدأ", "بطوبة"]} cut={cut} width={62} /></div>
          <OneBlock />
          <Footer>
            <span lang="ar" dir="rtl">نظام تصميم بنهاتن</span>
          </Footer>
        </figure>
      </>
    )
  }
  if (cut === "honey") {
    return (
      <>
        <figure className="bd-poster" style={{ color: "#2A1203" }}>
          <Surface kind="honey" time={24} span={1.7} style={{ position: "absolute", inset: 0 }} />
          <div className="bd-poster-top"><Lines lines={["SWEET", "WORK."]} cut={cut} /></div>
          <Footer />
        </figure>
        <figure className="bd-poster" style={{ background: "#2A1203", color: "#FFB300" }}>
          <div className="bd-poster-top bd-stack">
            <FilledWord text="شغل" cut="honey" time={8} span={2.2} />
            <FilledWord text="عسل" cut="honey" time={14} span={2.2} />
          </div>
          <Footer>
            <span lang="ar" dir="rtl">نظام تصميم بنهاتن</span>
          </Footer>
        </figure>
      </>
    )
  }
  return (
    <>
      <figure className="bd-poster" style={{ background: "#FFFFFF", color: "#0B0C17" }}>
        <svg className="bd-big-dot" viewBox="0 0 100 100" aria-hidden><path d="M50 0 100 50 50 100 0 50Z" fill="#FF5433" /></svg>
        <div className="bd-poster-top"><Lines lines={line.map((each) => each.toUpperCase())} cut={cut} width={72} /></div>
        <Footer />
      </figure>
      <figure className="bd-poster" style={{ background: "#1B3FFF", color: "#FFFFFF" }}>
        <div className="bd-poster-half" style={{ top: "52%" }}><Surface kind="dot" time={11.4} span={66} /></div>
        <div className="bd-poster-top"><Lines lines={lineArabic} cut={cut} dotColor="#FF5433" /></div>
        <Footer>
          <span lang="ar" dir="rtl">نظام تصميم بنهاتن</span>
        </Footer>
      </figure>
    </>
  )
}

/** One brick on an empty page: the whole Arabic line in a drawing. */
function OneBlock() {
  return (
    <svg className="bd-one-block" viewBox="0 0 200 150" aria-hidden>
      <path d="M100 150 8 104 100 58l92 46Z" fill="#FF9C86" />
      <path d="M46 74v26l54 27v-26Z" fill="#F2592F" />
      <path d="M154 74v26l-54 27v-26Z" fill="#A82C17" />
      <path d="M46 74 100 47l54 27-54 27Z" fill="#FFFFFF" />
      <g transform="matrix(.894 -.447 .894 .447 100 74)">
        <rect x="-19" y="-10.5" width="38" height="21" rx="10.5" fill="#1F43F0" />
        <circle cx="8.5" r="7.5" fill="#FFFFFF" />
      </g>
    </svg>
  )
}

/** One thing you could hold or walk past, per direction. */
export function BrandObject({ direction }: { direction: Direction }) {
  if (direction.id === "skyline") {
    return (
      <figure className="bd-object" style={{ background: "#2B1150", color: "#2B1150" }}>
        <div className="bd-sign">
          <div className="bd-sign-board">
            <Lines lines={["بنهاتن"]} cut="skyline" width={78} kashida={2} />
            <Lines lines={["BANHATEN"]} cut="skyline" width={78} />
            <span className="bd-sign-line bh-text-body-2xs-semibold"><span>Platform 1</span><span lang="ar" dir="rtl">رصيف ١</span></span>
          </div>
          <i /><i />
        </div>
        <figcaption className="bh-text-body-2xs-medium">A station sign, with both languages at full size</figcaption>
      </figure>
    )
  }
  if (direction.id === "honey") {
    return (
      <figure className="bd-object" style={{ background: "#FFB300", color: "#2A1203" }}>
        <div className="bd-jar">
          <span className="bd-jar-lid" />
          <span className="bd-jar-glass">
            <Surface kind="honey" time={40} span={2} live />
            <span className="bd-jar-label">
              <Mark width={44} height={44} star="#FFB300" />
              <Lines lines={["بنهاتن"]} cut="honey" width={70} kashida={1.4} />
              <Lines lines={["BANHATEN"]} cut="honey" width={70} />
              <span className="bh-text-body-3xs-medium">Release 0.15. Keep it out of the fridge.</span>
            </span>
          </span>
        </div>
        <figcaption className="bh-text-body-2xs-medium">A jar for contributors, one per release</figcaption>
      </figure>
    )
  }
  return (
    <figure className="bd-object" style={{ background: "#B8C9FF", color: "#0B0C17" }}>
      <div className="bd-measure">
        <span>
          <svg viewBox="0 0 84 180" aria-hidden>
            <path d="M54 0h16v170l-16 10Z" fill="currentColor" />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M18 ${i * 36}l18 18-18 18-18-18Z`} fill="#FF5433" />)}
          </svg>
          <span className="bh-text-body-xs-semibold">This alef is 5 dots tall</span>
        </span>
        <span style={direction.tokens}>
          <span className="bd-measure-button">
            <span className="bd-pixels">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <Button size="md">{direction.voice.action}</Button>
          </span>
          <span className="bh-text-body-xs-semibold">This button is 9 pixels tall</span>
        </span>
      </div>
      <figcaption className="bh-text-body-2xs-medium">Two traditions, one habit: pick a unit and never leave it</figcaption>
    </figure>
  )
}

/** The front page, with the library’s own buttons and badge inside. */
export function Landing({ direction }: { direction: Direction }) {
  const { id: cut, voice, page, tokens } = direction
  return (
    <figure className="bd-landing" style={{ ...tokens, background: page.paper, color: page.ink }} aria-label={`A front page in the ${direction.name} direction`}>
      <div className="bd-landing-nav" inert>
        <Mark width={24} height={24} />
        <Lettering text="BANHATEN" cut={cut} decorative style={{ fontSize: 17 }} />
        <span className="bd-landing-links bh-text-body-xs-medium"><span>Components</span><span>Figma</span><span>العربية</span></span>
      </div>
      <div className="bd-landing-body" inert>
        <div>
          <Badge badgeStyle="outline" color="neutral">{voice.release}</Badge>
          <Lines lines={direction.line.map((each) => each.toUpperCase())} cut={cut} width={direction.line.length > 1 ? 92 : 100} />
          <p className="bh-text-body-md-regular">{voice.pitch}</p>
          <span className="bd-row">
            <Button size="lg">{voice.action}</Button>
            <Button size="lg" variant="secondary">Open in Figma</Button>
          </span>
        </div>
        <div className="bd-landing-art">
          <Surface kind={cut} live time={18} span={cut === "honey" ? 2.1 : cut === "dot" ? 58 : 66} />
          {cut === "honey" ? <Mark className="bd-landing-mark" /> : null}
        </div>
      </div>
    </figure>
  )
}

/** App icons down to a browser tab, where only the mark is left. */
export function Icons({ direction }: { direction: Direction }) {
  const { id: cut, page } = direction
  const art = (span: number) => (
    <>
      {cut === "skyline"
        ? <Surface kind="skyline" built={0} span={33} />
        : <Surface kind={cut} time={cut === "dot" ? 5.8 : 30} span={cut === "dot" ? 28 : span} />}
      {cut === "honey" ? <Mark /> : null}
    </>
  )
  return (
    <figure className="bd-icons" style={{ background: page.deep, color: page.onDeep }}>
      <div>
        {[112, 64, 32].map((size) => (
          <span key={size}>
            <i style={{ width: size, height: size, borderRadius: size * 0.235 }}>{art(1.5)}</i>
            <span className="bh-text-body-2xs-medium">{size}</span>
          </span>
        ))}
      </div>
      <span className="bd-tab bh-text-body-2xs-medium" style={{ background: page.paper, color: page.ink }}>
        <Mark width={16} height={16} style={{ color: cut === "honey" ? "#E87F00" : direction.colors[0].hex }} />
        Banhaten
      </span>
    </figure>
  )
}

/** A release post. The number is big enough to be the picture. */
export function Release({ direction }: { direction: Direction }) {
  const { id: cut, page, voice } = direction
  return (
    <figure className="bd-release" style={{ background: page.band, color: page.onBand }}>
      <span className="bd-row bh-text-body-xs-semibold"><Mark width={24} height={24} /> Banhaten</span>
      <Lines lines={["0.15"]} cut={cut} tall={cut === "skyline" ? 1.1 : 0} dotColor={cut === "dot" ? "#FF5433" : undefined} width={88} />
      <p className="bh-text-heading-md-semibold">{voice.release}</p>
    </figure>
  )
}

/** Stickers for laptops: the quickest way to find out if a brand is any good. */
export function Stickers({ direction }: { direction: Direction }) {
  const { id: cut, colors } = direction
  const [first, second, third] = colors
  const words = {
    skyline: ["MIND THE", "WET PAINT"],
    honey: ["STICKS"],
    dot: ["OFF BY", "ONE."],
  }[cut]
  return (
    <figure className="bd-stickers" style={{ background: { skyline: "#FFC2B4", honey: "#1E6B45", dot: "#B8C9FF" }[cut] }}>
      <span className="bd-sticker bd-sticker-round" style={{ background: first.hex, color: cut === "honey" ? second.hex : "#FFFFFF" }}>
        <Mark star={cut === "honey" ? "#FFF3D6" : undefined} />
      </span>
      <span className="bd-sticker" style={{ background: second.hex, color: cut === "honey" ? first.hex : "#FFFFFF" }}>
        <Lines lines={words} cut={cut} dotColor={cut === "dot" ? "#FF5433" : undefined} width={100} />
      </span>
      <span className="bd-sticker" style={{ background: third.hex, color: third.ink }}>
        <Lines lines={["بنهـاتن"]} cut={cut} kashida={1.6} dotColor={cut === "dot" ? "#FF5433" : undefined} width={100} />
      </span>
    </figure>
  )
}

/** A phone notification on the surface, to see how the voice sounds in the wild. */
export function Notification({ direction }: { direction: Direction }) {
  const { id: cut, voice } = direction
  return (
    <figure className="bd-notification">
      <Surface kind={cut} time={cut === "dot" ? 17.4 : 52} span={cut === "honey" ? 1.9 : cut === "dot" ? 52 : 46} />
      <span className="bd-notice">
        <i style={{ background: direction.colors[0].hex }}><Mark width={26} height={26} style={{ color: cut === "honey" ? "#2A1203" : "#FFFFFF" }} /></i>
        <span>
          <span className="bh-text-body-sm-semibold">{voice.saved}</span>
          <span className="bh-text-body-xs-regular" lang="ar" dir="rtl">{voice.savedArabic}</span>
        </span>
        {cut === "dot" ? <CheckIcon aria-hidden /> : <NotificationsIcon aria-hidden />}
      </span>
    </figure>
  )
}
