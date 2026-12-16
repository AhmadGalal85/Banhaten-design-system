import { ArrowForward } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Button } from "@/components/ui/button"
import { Scene } from "../../craft/kit"
import { Arabic, blue, Center, enter, Grid, ink, Layer, mono, move, out, Pair, paper, Rosette, sides } from "./motion"

export function Next({ ar, size = "md", white = false }: { ar: boolean; size?: "sm" | "md" | "lg"; white?: boolean }) {
  return <Button size={size} variant={white ? "white" : "default"}>
    <span>{ar ? "التالي" : "Next"}</span>
    <ArrowForward aria-hidden data-rtl-flip="true" data-icon="inline-end" />
  </Button>
}

function Seal({ t }: { t: number }) {
  const lock = out(t, -.14, 1.08)
  return (
    <Layer style={{ background: blue, clipPath: `inset(0 0 0 ${move(t, 1.1, .68) * 100}%)` }}>
      <Center style={{ transform: `rotate(${16 * (lock - 1)}deg) scale(${1.34 - .34 * lock})` }}>
        {Array.from({ length: 45 }, (_, i) => {
          const x = i % 9 - 4
          const y = Math.floor(i / 9) - 2
          const distance = Math.hypot(x, y)
          const wave = out(t, distance * .085 - .28, .86)
          return <div key={i} style={{
            position: "absolute", opacity: distance ? .09 + .27 * (1 - wave) : 1,
            transform: `translate(${x * 283}px,${y * 283}px) rotate(${(1 - wave) * -90}deg) scale(${distance ? 1 : 1.22})`,
          }}><Rosette size={304} progress={distance ? 1 : lock} /></div>
        })}
      </Center>
    </Layer>
  )
}

export function Opening({ t }: { t: number }) {
  const reveal = move(t, 2.72, .86)
  const cut = move(t, 5.42, .65)
  return (
    <Layer style={{ background: paper }}>
      {sides.map((ar) => {
        const slide = out(t, ar ? 1.35 : 1.55, .9)
        const sign = ar ? 1 : -1
        return (
          <Scene key={String(ar)} direction={ar ? "rtl" : "ltr"} brand="blue" className="absolute inset-y-0 w-1/2 overflow-hidden"
            style={{ left: ar ? 960 : 0, background: ar ? blue : paper, color: ar ? "white" : ink }}>
            <Layer style={{ transform: `translateY(${sign * 900 * cut}px)` }}>
              <div style={{ position: "absolute", insetInlineStart: 98, top: 82, display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 600, ...enter(t, 3.1) }}>
                <Rosette size={57} color={ar ? blue : "white"} disc={ar ? "white" : blue} />
                {ar ? "بنهاتن" : "Banhaten"}
              </div>
              <div style={{ position: "absolute", insetInlineStart: 100, top: ar ? 308 : 340, lineHeight: ar ? 1.36 : 1.035,
                letterSpacing: ar ? 0 : "-.058em", fontSize: ar ? 118 : 112, fontWeight: 600 }}>
                <div style={enter(t, 3.18, 65, .68)}>{ar ? "نظام واحد" : "One system."}</div>
                <div style={{ ...enter(t, 3.52, 72), color: ar ? "#d6e6ff" : blue }}>{ar ? "في الاتجاهين" : "Both ways."}</div>
              </div>
              <Center style={{ transform: `translate(${sign * (860 * (1 - slide) + 230 * reveal)}px,${290 * reveal}px) scale(${8.8 - 5.1 * reveal})` }}>
                <Next ar={ar} white={ar} />
              </Center>
            </Layer>
          </Scene>
        )
      })}
      {t < 1.8 && <Seal t={t} />}
    </Layer>
  )
}

function Letterforms({ t }: { t: number }) {
  const weight = Math.min(700, 400 + 100 * Math.floor((t + .15) / .92))
  const pull = out(t, -.2, 1.35)
  const draw = move(t, .18, 1.22)
  const lift = move(t, 3.5, .62)
  return (
    <Layer style={{ background: paper, transform: `translateY(${-lift * 600}px)` }}>
      <Grid />
      <Pair en="Inter" ar="Noto Sans Arabic" style={{ fontSize: 39, letterSpacing: "-.02em", ...enter(t, .03) }} />
      {sides.map((ar) => (
        <Center key={String(ar)} style={{ left: ar ? 960 : 0, width: 960, transform: `scale(${2.3 - 1.3 * pull})` }}>
          {[false, true].map((fill) => <span key={String(fill)} dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"}
            style={{ position: "absolute", fontSize: ar ? 656 : 688, fontWeight: weight, lineHeight: 1.45, padding: 18,
              transform: `translateY(${ar ? -16 : 0}px)`,
              clipPath: fill ? `inset(0 ${ar ? 0 : 100 * (1 - draw)}% 0 ${ar ? 100 * (1 - draw) : 0}%)` : undefined,
              color: fill ? ar ? blue : ink : "transparent", WebkitTextStroke: `2px ${ar ? blue : ink}` }}>
            {ar ? "ب" : "B"}
          </span>)}
        </Center>
      ))}
      {[276, 546, 784].map((y, i) => <Layer key={y} style={{ top: y, height: 1, background: "#477af88a", transform: `scaleX(${out(t, i * .09, 1)})` }} />)}
      <Center style={{ height: 150, top: 875, gap: 54, fontFamily: mono, fontSize: 32, ...enter(t, .24, 16) }}>
        {[400, 500, 600, 700].map((w) => <span key={w} style={{ color: w === weight ? blue : "#8693ad", borderBottom: `4px solid ${w === weight ? blue : "transparent"}`, paddingBottom: 8 }}>{w}</span>)}
      </Center>
    </Layer>
  )
}

const levels = ["display-md", "heading-xl-bold", "heading-md-semibold", "heading-sm-semibold", "body-md-regular", "body-xs-regular"]

export function TypeScene({ t }: { t: number }) {
  const slide = move(t, 3.5, .74)
  const punch = move(t, 7.28, .82)
  return (
    <Layer style={{ background: paper }}>
      {t < 4.25 && <Letterforms t={t} />}
      {t > 3.5 && <Layer style={{ background: ink, color: "white", transform: `translateY(${(1 - slide) * 1080}px) scale(${1 + .04 * (t - 4) + 1.8 * punch})`, transformOrigin: "50% 62%" }}>
        <Pair en="One type scale" ar="مقياس واحد للخطوط" style={{ left: 182, right: 182, top: 110, fontSize: 47, color: "#91b9ff" }} />
        {levels.map((level, index) => {
          const on = Math.max(0, Math.min(levels.length - 1, Math.floor((t - 4.45) / .44))) === index
          const start = 3.78 + index * .12
          const dy = [328, 500, 620, 726, 818, 906][index]
          const zoom = index === 0 ? 1.77 : 2.15
          return <div key={level} style={{ position: "absolute", left: 182, right: 182, top: dy, ...enter(t, start, 68, .78) }}>
            <Layer style={{ height: 1, background: on ? "#528afa" : "#ffffff1c", transform: `scaleX(${out(t, start, .82)})` }} />
            <Center style={{ height: 0 }}>
              <span style={{ background: ink, color: on ? "#9dc1ff" : "#a5afc3", fontSize: 25, fontFamily: mono, padding: "0 24px" }}>{level}</span>
            </Center>
            {sides.map((ar) => <div key={String(ar)} dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"} style={{
              position: "absolute", left: ar ? "auto" : 0, right: ar ? 0 : "auto", paddingInlineEnd: 32,
              background: ink, color: on ? "#94bfff" : "white", transform: `translateY(-50%) scale(${zoom})`, transformOrigin: ar ? "right center" : "left center",
            }}>
              <div className={`bh-text-${level}`}>{ar ? "بنهاتن" : "Banhaten"}</div>
            </div>)}
          </div>
        })}
        <Layer style={{ background: blue, clipPath: `circle(${punch * 66}% at 50% 62%)` }} />
      </Layer>}
    </Layer>
  )
}

export function EndCard({ t }: { t: number }) {
  const k = move(t, .18, .93)
  return (
    <Layer style={{ background: blue, color: "white" }}>
      <Center style={{ transform: `translateY(${-56 * k}px) scale(${1.5 - .5 * k})` }}>
        <div style={{ transform: `translateX(${k * 62}px)` }}><Rosette size={188} progress={out(t, -.05, 1.04)} /></div>
        {sides.map((ar) => <div key={String(ar)} style={{
          position: "absolute", width: 720, fontWeight: 600, fontSize: ar ? 180 : 144, lineHeight: 1.6,
          letterSpacing: ar ? 0 : "-.057em", textAlign: ar ? "left" : "right",
          transform: `translateX(${(ar ? 1 : -1) * (250 + k * 240) + k * 62}px)`,
          opacity: out(t, .78, .69),
        }}>{ar ? <Arabic>بنهاتن</Arabic> : "Banhaten"}</div>)}
      </Center>
      <Center style={{ top: 642, height: 86, gap: 28, fontSize: 44, letterSpacing: "-.035em", ...enter(t, 1.12) }}>
        <span>One system. Both ways.</span>
        <span style={{ width: 2, height: 42, background: "#ffffff80" }} />
        <Arabic style={{ fontSize: 45 }}>نظام واحد في الاتجاهين</Arabic>
      </Center>
      <Center style={{ top: 924, height: 60, color: "#deebff", fontSize: 26, fontFamily: mono, ...enter(t, 1.64, 18) }}>
        Banhaten Design System
      </Center>
    </Layer>
  )
}
