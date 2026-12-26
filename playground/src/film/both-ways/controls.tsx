import * as React from "react"
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  FavoriteIcon,
  PersonIcon,
  PlayArrowIcon,
  VolumeUpIcon,
} from "@/components/ui/icons"
import { ApprovalCommand } from "@/components/ui/approval-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Scene } from "../../craft/kit"
import { blue, Center, enter, Grid, ink, Layer, mono, move, out, Pair, paper, ramp, sides } from "./motion"
import { Next } from "./type"

const album = new URL("../../assets/images/art-14.jpg", import.meta.url).href

/** Distances are read in CSS pixels before the camera transform. */
function Macro({ t }: { t: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [bounds, setBounds] = React.useState({ width: 0, height: 0, icon: 0, edge: 0, gap: 0, padding: 0 })
  const zoom = 14 - 2 * out(t, 0, 1)
  React.useLayoutEffect(() => {
    const button = ref.current!.querySelector("button")!
    const style = getComputedStyle(button)
    const icon = button.querySelector("svg")!
    setBounds({
      width: parseFloat(style.width), height: button.offsetHeight,
      icon: parseFloat(getComputedStyle(icon).width), edge: parseFloat(style.paddingLeft),
      gap: parseFloat(style.columnGap), padding: parseFloat(style.paddingRight),
    })
  }, [])
  const x = 960 - bounds.width * zoom / 2
  const y = 540 - bounds.height * zoom / 2
  const left = x + bounds.edge * zoom
  const right = left + bounds.icon * zoom
  const end = 1920 - x
  const a = out(t, .45, .7)
  const measures = [
    [x, left, bounds.edge], [left, right, bounds.icon], [right, right + bounds.gap * zoom, bounds.gap],
    [end - bounds.padding * zoom, end, bounds.padding],
  ]
  return (
    <Layer style={{ background: paper }}>
      <Grid step={96} />
      <Pair en="Inside a button" ar="تفاصيل الزر" style={{ ...enter(t, .18), color: ink }} />
      <Center>
        <Scene ref={ref} direction="rtl" brand="blue" className="flex" style={{ transform: `scale(${zoom})` }}>
          <Next ar />
        </Scene>
      </Center>
      <Layer style={{ opacity: a, color: blue, fontFamily: mono, fontSize: 32 }}>
        {[y, 1080 - y].map((top, index) => <div key={index} style={{ position: "absolute", top, width: "100%", borderTop: "2px dashed #3c71f377" }} />)}
        <div style={{ position: "absolute", left: x - 105, top: y, height: 1080 - 2 * y, width: 18, borderBlock: "2px solid", background: `linear-gradient(to right, transparent 8px, ${blue} 8px 10px, transparent 10px)` }} />
        <div style={{ position: "absolute", left: x - 230, top: 514, background: paper, paddingInline: 6 }}>{bounds.height} px</div>
        {measures.map(([start, finish, length], i) => (
          <div key={i} style={{ position: "absolute", left: start, width: finish - start, top: y - 16, height: 894 - y,
            borderInline: "1.5px solid #648cf8aa", ...enter(t, .82 + i * .23, 0, .42) }}>
            <Layer style={{ background: "#acd6ff2e", top: 16, height: bounds.height * zoom }} />
            <div style={{ position: "absolute", width: "100%", bottom: 32, borderBottom: "2px solid" }} />
            <div style={{ position: "absolute", width: "100%", top: "100%", textAlign: "center", paddingTop: 10 }}>{length}</div>
          </div>
        ))}
        <div style={{ position: "absolute", top: 245, left, ...enter(t, 2.02, 25) }}>{bounds.icon} × {bounds.icon} px</div>
      </Layer>
      <Layer style={{ background: blue, clipPath: `circle(${(1 - out(t, 0, .68)) * 63}% at center)` }} />
    </Layer>
  )
}

function Aligned({ t }: { t: number }) {
  const rows = ["sm", "md", "lg"] as const
  const ref = React.useRef<HTMLDivElement>(null)
  const [heights, setHeights] = React.useState<number[]>([])
  React.useLayoutEffect(() => {
    setHeights(Array.from(ref.current!.querySelectorAll<HTMLElement>("[data-measure]"), row => row.offsetHeight))
  }, [])
  const focus = t < 1.44 ? 0 : t < 2.44 ? 1 : 2
  return (
    <Layer style={{ background: paper }}>
      <Grid opacity={.44} />
      <Pair en="One height across controls" ar="ارتفاع موحّد لعناصر التحكّم" style={{ ...enter(t, 0) }} />
      <div ref={ref}>
        {rows.map((size, i) => {
          const height = heights[i] || 0
          const active = focus === i
          const top = 348 + i * 237
          const grow = out(t, .24 + i * .25, .68)
          return (
            <div key={size} style={{ position: "absolute", top, width: "100%", opacity: active ? 1 : .68 }}>
              {[-1, 1].map((s) => <Layer key={s} style={{ height: 1, top: s * height * 1.5, background: active ? blue : "#bcc9e6",
                transform: `scaleX(${grow})`, transformOrigin: "right" }} />)}
              <div style={{ position: "absolute", left: 118, top: -35, fontFamily: mono, fontWeight: 500, fontSize: 48, color: active ? blue : ink, ...enter(t, i * .25, 18) }}>
                {height}<span style={{ fontSize: 31 }}> px</span>
              </div>
              <Center style={{ left: 260, height: 0 }}>
                <Scene direction="rtl" brand="blue" className="flex items-center gap-4" data-measure style={{ transform: "scale(3)" }}>
                  <div style={enter(t, i * .25 + .08, -13)} className="flex">
                    <Input size={size} aria-label="الاسم" className="w-[191px]" leadingIcon={<PersonIcon />} value="ليلى منصور" readOnly />
                  </div>
                  <div style={enter(t, i * .25 + .17, -13)} className="flex">
                    <Select dir="rtl" size={size} className="w-[136px]" aria-label="المدينة" selectValue="dubai" value="دبي">
                      <SelectMenuItem value="dubai" label="دبي" />
                    </Select>
                  </div>
                  <div style={enter(t, i * .25 + .26, -13)} className="flex"><Next ar size={size} /></div>
                </Scene>
              </Center>
            </div>
          )
        })}
      </div>
    </Layer>
  )
}

export function Sizing({ t }: { t: number }) {
  return <Layer>
    {t < 4.3 && <Macro t={t} />}
    {t > 3.54 && <Layer style={{ clipPath: `inset(0 0 0 ${(1 - move(t, 3.54, .76)) * 100}%)` }}><Aligned t={t - 3.68} /></Layer>}
    <Layer style={{ background: ink, transform: `scaleX(${move(t, 7.55, .5)})` }} />
  </Layer>
}

const beats = [1, 2, 3, 4]
const percent = new Intl.NumberFormat("ar-EG", { style: "percent" })

function Volume({ t }: { t: number }) {
  const amount = 15 + beats.reduce((current, when) => current + 20 * out(t, when, .55), 0)
  const key = beats.reduce((value, when) => value + out(t, when - .08, .1) - out(t, when + .08, .35), 0)
  return (
    <Layer style={{ background: ink, color: paper }}>
      <Pair en="Opposite keys. Same result." ar="اتجاهان مختلفان، والنتيجة واحدة" style={{ ...enter(t, .02) }} />
      <div style={{ position: "absolute", top: 265, bottom: 123, left: 960, width: 1, background: "#ffffff45" }} />
      {sides.map((ar) => {
        const Arrow = ar ? ArrowBackIcon : ArrowForwardIcon
        return (
          <Scene key={String(ar)} brand="blue" mode="dark" direction={ar ? "rtl" : "ltr"} style={{ position: "absolute", left: ar ? 960 : 0, width: 960, top: 0, bottom: 0, ...enter(t, .08) }}>
            <div style={{ position: "absolute", display: "flex", insetInlineStart: 114, insetInlineEnd: 114, top: 354, alignItems: "center", gap: 22, fontSize: 48, fontWeight: 500 }}>
              <VolumeUpIcon style={{ width: 63, height: 63 }} />
              <span>{ar ? "مستوى الصوت" : "Volume"}</span>
              <bdi dir={ar ? "rtl" : "ltr"} style={{ marginInlineStart: "auto", fontSize: 88, letterSpacing: "-.04em", fontVariantNumeric: "tabular-nums" }}>
                {ar ? percent.format(amount / 100) : Math.round(amount) + "%"}
              </bdi>
            </div>
            <Center style={{ height: 0, top: 580 }}>
              <div style={{ width: 244, transform: "scale(3)" }}>
                <Slider aria-label={ar ? "مستوى الصوت" : "Volume"} className="[--bh-slider-width:100%]" size="lg" value={[amount]} />
              </div>
            </Center>
            <Center style={{ height: 0, top: 824, ...enter(t, .35, 45) }}>
              <div style={{ padding: "20px 44px", borderRadius: 27, background: key > .3 ? blue : "#222e48", boxShadow: "0 6px 0 #394966, inset 0 0 0 2px #ffffff33", transform: `scale(${1 - .09 * key}) translateY(${6 * key}px)` }}>
                <Arrow style={{ width: 76, height: 76 }} />
              </div>
            </Center>
          </Scene>
        )
      })}
    </Layer>
  )
}

function Music({ t }: { t: number }) {
  const pull = out(t, 0, 1.45)
  return (
    <Layer style={{ background: paper, perspective: "2400px" }}>
      <Pair en="Play still points right." ar="يبقى رمز التشغيل متجهًا لليمين" style={{ top: 68, ...enter(t, .62) }} />
      {sides.map((ar) => (
        <Center key={String(ar)} style={{ height: 0, top: 625, width: 920, left: ar ? 948 : 52 }}>
          <Scene direction={ar ? "rtl" : "ltr"} brand="blue" style={{ width: 336, transform: `scale(${2.14 + .14 * (1 - ramp(t, 0, 3)) + .38 * (1 - pull)})` }}>
            <CardSurface className="w-full max-w-none flex-col gap-5 p-5">
              <img alt="" src={album} className="h-[128px] w-full rounded-[var(--bh-radius-lg-8)] object-cover" />
              <div className="flex items-center justify-between">
                <div>
                  <div className="bh-text-heading-sm-semibold">{ar ? "في الاتجاهين" : "Both ways"}</div>
                  <div className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{ar ? "بنهاتن" : "Banhaten"}</div>
                </div>
                <Badge badgeStyle="light" color="blue">{ar ? "موسيقى" : "Music"}</Badge>
              </div>
              <div className="flex items-center gap-4">
                <Button aria-label={ar ? "تشغيل" : "Play"} size="icon-xl" shape="pill"><PlayArrowIcon /></Button>
                <div className="flex-1"><Slider aria-label={ar ? "مستوى الصوت" : "Volume"} className="[--bh-slider-width:100%]" value={[95 - 36 * move(t, 1.45, 1.25)]} /></div>
                <Button variant="ghost" size="icon-md" aria-label={ar ? "المفضلة" : "Favourite"}><FavoriteIcon /></Button>
              </div>
            </CardSurface>
          </Scene>
        </Center>
      ))}
    </Layer>
  )
}

function MixedScript({ t }: { t: number }) {
  const command = "npx banhaten add button input select"
  return (
    <Layer style={{ background: ink, color: paper }}>
      <Pair en="Code still reads left to right." ar="تُقرأ الأوامر البرمجية من اليسار إلى اليمين" style={{ ...enter(t, 0), fontSize: 48 }} />
      <Center style={{ top: 117, ...enter(t, .04, 68) }}>
        <Scene direction="rtl" brand="blue" mode="dark" style={{ width: 440, transform: `scale(${3.35 + t * .06})` }}>
          <ApprovalCommand dir="rtl" approveLabel="تشغيل" rejectLabel="تخطي" title="هل تريد تشغيل هذا الأمر؟"
            command={command.slice(0, Math.max(1, Math.round(command.length * ramp(t, .06, .67))))} />
        </Scene>
      </Center>
    </Layer>
  )
}

export function Direction({ t }: { t: number }) {
  return <Layer>
    {t < 5.1 && <Volume t={t} />}
    {t > 4.46 && t < 8.1 && <Layer style={{ clipPath: `inset(${50 * (1 - move(t, 4.46, .6))}% 0)` }}><Music t={t - 4.5} /></Layer>}
    {t >= 7.55 && <Layer style={{ clipPath: `inset(0 0 0 ${100 * (1 - move(t, 7.55, .54))}%)` }}><MixedScript t={t - 7.7} /></Layer>}
  </Layer>
}
