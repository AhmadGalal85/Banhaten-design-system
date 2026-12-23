import type { CSSProperties } from "react"
import { Confetti } from "@/components/ui/confetti"
import { Stage } from "../mark/stage"
import { defaultShots } from "../mark/cut"
import { ease, fill, mix, mono, out, Placed, Pointer, pop, pos, unit } from "../ping/motion"
import { blue, count, Emblem, Field, ink, milk, orange, type, yellow } from "./art"

const cuts = ["dock", "tabs", "toast", "chat", "menu", "command", "tags", "icons"]
const shots = cuts.map((id) => defaultShots.find((shot) => shot.id === id)!)

/** Eight quarter-second callbacks, aligned with the main mark's viewBox. */
function Flipbook({ t }: { t: number }) {
  const local = t - 19.5
  const i = Math.floor(local * 4)
  const zoom = 1 + 0.075 * (1 - out(local, i * 0.25, 0.25))
  return (
    <div className="orbit-cuts" style={{ ...fill, "--photo-scale": zoom } as CSSProperties}>
      <Stage shot={shots[i]} aspect="landscape" />
    </div>
  )
}

function Ribbons({ t }: { t: number }) {
  const sweep = (t - 21.5) * 419
  return (
    <Field bg={yellow}>
      {[-1, 1].map((sign) => (
        <div
          key={sign}
          style={{
            ...type,
            fontWeight: 700,
            fontSize: 246,
            color: ink,
            ...pos(sign === 1 ? -1220 + sweep : -135 - sweep, sign < 0 ? -26 : 828),
            letterSpacing: "-.08em",
          }}
        >
          BANHATEN ✳ BANHATEN ✳ BANHATEN ✳
        </div>
      ))}
      <svg width="1920" height="1080" viewBox="-960 -540 1920 1080" style={fill}>
        <g transform={`rotate(${(t - 21.5) * 82})`} fill="none" stroke={orange} strokeWidth="3">
          {count(32).map((i) => (
            <ellipse key={i} rx={290 + 42 * Math.sin(i * 0.17 + t * 7)} ry={114} transform={`rotate(${i * 5.625})`} />
          ))}
        </g>
      </svg>
      <Emblem color={ink} />
    </Field>
  )
}

const alphabet = ["BANHATEN", "DESIGN", "COMPONENTS", "TABS", "THEMES", "AVATARS", "BUTTONS"]
function Board({ t }: { t: number }) {
  return (
    <Field bg={ink}>
      {count(13 * 7).map((i) => {
        const col = i % 13,
          r = Math.floor(i / 13)
        if (Math.abs(col - 6) <= 1 && Math.abs(r - 3) <= 1) return null
        const a = ((col * 71 + r * 23 + i * i * 17) % 163) / 163
        const k = out(t, 22.25 + a * 0.26, 0.23)
        const leave = ease(t, 22.88 + a * 0.37, 0.25)
        const word = alphabet[r]
        const fg = [ink, milk, ink, milk, milk, ink]
        const n = Math.floor(a * 6)
        const bg = [orange, blue, yellow, ink, "#553dc3", milk]
        return (
          <div
            key={i}
            style={{
              ...pos(960 + (col - 6.5) * 154, 540 + (r - 3.5) * 156, 151, 153),
              ...type,
              fontSize: 114,
              fontWeight: 700,
              color: fg[n],
              background: bg[n],
              display: "grid",
              placeItems: "center",
              transform: `perspective(540px) rotateX(${(1 - k - leave) * 90}deg)`,
              opacity: k * (1 - leave),
            }}
          >
            {word[(col + Math.floor((t - 22.25) * 4) + r) % word.length]}
          </div>
        )
      })}
      <Emblem />
    </Field>
  )
}

function Countdown({ t }: { t: number }) {
  const k = out(t, 23.5, 0.68)
  const progress = ease(t, 23.56, 1.75)
  const release = ease(t, 25.45, 0.5)
  const radius = (365 + 14 * Math.sin(t * 7)) * (1 - release) + 128 * release
  return (
    <Field bg={ink}>
      <svg width="1920" height="1080" viewBox="-960 -540 1920 1080" style={fill}>
        {count(120).map((i) => {
          const strong = i % 10 === 0
          const n = out(t, 23.5 + i * 0.0022, 0.43)
          const active = i < progress * 120
          return (
            <path
              key={i}
              d={`M0 -${radius}v-${(strong ? 67 : 36) * n}`}
              stroke={active ? (i % 10 === 0 ? "#cde4ff" : "#598dff") : "#282d43"}
              strokeWidth={strong ? 12 : 7}
              strokeLinecap="round"
              opacity={n}
              transform={`rotate(${i * 3 - 52 * (1 - k) + release * 77})`}
            />
          )
        })}
      </svg>
      <Placed x={960} y={727} style={{ opacity: k * (1 - release) }}>
        <div style={{ font: `500 44px ${mono}`, color: milk, letterSpacing: "-.04em" }}>
          {Math.round(progress * 100)}%
        </div>
      </Placed>
      <Emblem />
      <Pointer t={t} x={1012} y={588} at={25.93} />
    </Field>
  )
}

const paper = [yellow, "#ff793f", "#ff88af", "#6beed2", "#c6b6ff", "#fffdf6", "#a6dfff"]
function Launch({ t }: { t: number }) {
  const local = t - 26
  const lock = ease(t, 26.04, 0.84)
  const name = out(t, 26.43, 0.72)
  const line = out(t, 26.89, 0.77)
  return (
    <Field bg={blue}>
      {[0, 0.12, 0.24].map((delay) => {
        const p = out(local, delay, 1.35)
        return (
          <Placed key={delay} x={960} y={540}>
            <div
              style={{
                width: p * 2630,
                height: p * 2630,
                border: "5px solid white",
                borderRadius: "50%",
                opacity: p ? 0.44 * (1 - p) : 0,
              }}
            />
          </Placed>
        )
      })}
      <Confetti
        burst={37}
        intensity="xl"
        origin="sides"
        scale={1.12}
        power={1.1}
        spread={1.19}
        colors={paper}
        progress={unit(local, 0, 3.9)}
      />
      <Emblem y={mix(540, 321, lock)} angle={90 * lock} scale={1 + 0.53 * pop(local, 0.04, 0.75)} />
      <Placed x={960} y={563 + (1 - name) * 76} style={{ opacity: name }}>
        <div style={{ ...type, fontSize: 205, color: "white", fontWeight: 600 }}>Banhaten</div>
      </Placed>
      <Placed x={960} y={759 + (1 - line) * 42} style={{ opacity: line }}>
        <div style={{ display: "flex", alignItems: "center", gap: 38, color: "white", fontSize: 57, fontWeight: 500 }}>
          <span style={{ letterSpacing: "-.04em" }}>Design System</span>
          <span style={{ width: 17, height: 17, background: yellow, rotate: "45deg" }} />
          <span lang="ar" dir="rtl">
            نظام تصميم
          </span>
        </div>
      </Placed>
    </Field>
  )
}

export function Encore({ t }: { t: number }) {
  if (t < 21.5) return <Flipbook t={t} />
  if (t < 22.25) return <Ribbons t={t} />
  if (t < 23.5) return <Board t={t} />
  if (t < 26) return <Countdown t={t} />
  return <Launch t={t} />
}
