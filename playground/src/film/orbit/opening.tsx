import {
  ArrowSelectorToolIcon,
  BackHandIcon,
  ChatIcon,
  CheckBoxOutlineBlankIcon,
  DrawIcon,
  ImageIcon,
  StickyNote2Icon,
  TextFieldsIcon,
} from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { center, ease, fill, mono, out, Placed, Pointer, pop, pos, press, row } from "../ping/motion"
import { blue, count, Emblem, Field, ice, ink, milk, orange, Pair, yellow } from "./art"

function Draft({ t }: { t: number }) {
  const p = out(t, 0, 0.43)
  return (
    <Field bg={milk}>
      <div
        style={{
          ...fill,
          background: "radial-gradient(#21438e35 1.6px, transparent 2px) center / 32px 32px",
          maskImage: "radial-gradient(ellipse, #0000 32%, #000 90%)",
        }}
      />
      <svg width={1920} height={1080} style={{ ...fill, color: blue }}>
        <g stroke="currentColor" strokeWidth={1.5} opacity={0.35} fill="none">
          {[-1, 1].map((i) => (
            <g key={i}>
              <path
                d={`M${960 + 96 * i} ${390 - 250 * p}v${300 + 500 * p} M${390 - 270 * p} ${540 + 96 * i}h${1140 + 540 * p}`}
              />
              <circle cx={960} cy={540} r={i < 0 ? 96 : 136} strokeDasharray={i < 0 ? "6 6" : undefined} />
            </g>
          ))}
        </g>
        <rect x={864} y={444} width={192} height={192} stroke={blue} strokeWidth={3} fill="none" />
        {[864, 1056].map((x) =>
          [444, 636].map((y) => (
            <rect key={x + y} x={x - 7} y={y - 7} width={14} height={14} fill="white" stroke={blue} strokeWidth={3} />
          ))
        )}
      </svg>
      <Pair en="Banhaten" ar="بنهاتن" size={139} color={ink} offset={55 * (1 - p)} />
      <Emblem color={blue} />
      <Placed x={960} y={684} z={pop(t, 0.07, 0.38)}>
        <span
          style={{ background: blue, padding: "6px 13px", borderRadius: 9, color: "white", font: `500 25px ${mono}` }}
        >
          24 × 24
        </span>
      </Placed>
      <Pointer t={t} x={1056} y={636} at={0.67} />
    </Field>
  )
}

function Action({ t }: { t: number }) {
  const ar = t >= 1.25
  const s = ar ? -1 : 1
  const local = t - (ar ? 1.25 : 0.75)
  const k = pop(local, 0, 0.37)
  return (
    <Field bg={ar ? blue : ice}>
      <div style={{ ...pos(960, 540), scale: String(5.6 - press(local, 0.41) * 0.35), transformOrigin: "0 0" }}>
        <div
          style={{
            position: "absolute",
            top: -24,
            [ar ? "right" : "left"]: -24,
            clipPath: `inset(0 ${ar ? 0 : Math.max(0, (1 - k) * 70)}% 0 ${ar ? Math.max(0, (1 - k) * 70) : 0}% round 28px)`,
          }}
        >
          <Button
            shape="pill"
            size="xl"
            dir={ar ? "rtl" : "ltr"}
            style={{
              height: 48,
              paddingInline: "7px 20px",
              gap: 5,
              fontSize: 17,
              letterSpacing: ar ? 0 : "-.04em",
              color: ar ? blue : "white",
              background: ar ? "white" : blue,
            }}
          >
            <span style={{ width: 34, flex: "none" }} />
            {ar ? "افتح المكتبة" : "Open library"}
          </Button>
        </div>
      </div>
      <Emblem color={ar ? blue : "white"} />
      <Pointer t={local} x={960 + s * 270} y={608} at={0.395} />
    </Field>
  )
}

const tools = [ArrowSelectorToolIcon, CheckBoxOutlineBlankIcon, DrawIcon, TextFieldsIcon, null, ImageIcon, StickyNote2Icon, BackHandIcon, ChatIcon]
function Shelf({ t }: { t: number }) {
  const k = pop(t, 1.75, 0.42)
  const dark = t >= 2.125
  return (
    <Field bg={dark ? "#101321" : milk}>
      <div style={{ ...fill, background: "radial-gradient(#7d89b45c 2px, transparent 2px) center / 46px 46px" }} />
      <Placed x={960} y={540}>
        <div
          style={{
            width: 246 + 1260 * k,
            height: 258,
            borderRadius: 74,
            background: dark ? "#252837" : "white",
            boxShadow: "0 48px 96px -38px #09165054,0 3px 10px #080b2821, inset 0 0 0 2px #858db236",
          }}
        />
      </Placed>
      {tools.map(
        (Icon, i) =>
          Icon && (
            <Placed
              key={i}
              x={960 + Math.sign(i - 4) * (70 + Math.abs(i - 4) * 144) * k}
              y={540}
              z={pop(t, 1.75 + Math.abs(i - 4) * 0.024, 0.31)}
            >
              <Icon size={88} style={{ color: dark ? milk : ink, width: 88, height: 88 }} />
            </Placed>
          )
      )}
      <Emblem tile={blue} radius={51} />
      <Placed x={960} y={331} z={pop(t, 1.91, 0.32)}>
        <div
          style={{
            ...row,
            gap: 15,
            background: dark ? "white" : ink,
            color: dark ? ink : "white",
            fontSize: 37,
            fontWeight: 500,
            borderRadius: 20,
            padding: "14px 32px",
          }}
        >
          Components{" "}
          <span style={{ ...center, width: 49 }}>
            <Kbd style={{ scale: 2 }}>C</Kbd>
          </span>
        </div>
      </Placed>
      <Pointer t={t} x={1016} y={612} at={2.42} />
    </Field>
  )
}

/** The wave fans out, then folds into twelve lanes for the icon orbit. */
export function Waves({ t }: { t: number }) {
  const k = ease(t, 2.5, 0.9)
  return (
    <Field bg="radial-gradient(ellipse at center,#0d2ba1,#070820 70%)">
      <svg width={1920} height={1080} viewBox="-960 -540 1920 1080" style={fill}>
        <defs>
          <linearGradient id="fold" x1="0%" x2="100%" y1="0%" y2="35%">
            <stop stopColor="#203bea" />
            <stop offset=".27" stopColor="#4299ff" />
            <stop offset=".44" stopColor="#b0f4ff" />
            <stop offset=".6" stopColor="#3576ff" />
            <stop offset=".81" stopColor="#635eff" />
            <stop offset="1" stopColor="#ffb2a3" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#fold)" transform={`rotate(${-24 + k * 58})`}>
          {count(96).map((i) => {
            const y = (i - 47.5) * 16
            const a = 190 * Math.sin(t * 6 - i * 0.065)
            const gap = Math.tanh(y / 160) * 345
            return (
              <path
                key={i}
                d={`M-1380 ${y + a} C-670 ${y - 560} -630 ${y + gap + a} 0 ${y * 0.62 + gap}
            S740 ${y + 460 + a} 1380 ${y - a}`}
                strokeWidth={i % 8 ? 3 : 7}
                opacity={0.67 + 0.32 * Math.sin(i * 0.2 - t * 12)}
              />
            )
          })}
        </g>
      </svg>
      <Emblem />
    </Field>
  )
}

export function Opening({ t }: { t: number }) {
  if (t < 0.75) return <Draft t={t} />
  if (t < 1.75) return <Action t={t} />
  if (t < 2.5) return <Shelf t={t} />
  if (t < 3.5) return <Waves t={t} />
  const i = Math.floor((t - 3.5) * 2)
  const [en, ar, bg, fg] = [
    ["Color", "الألوان", orange, ink],
    ["Type", "الخطوط", yellow, ink],
    ["Icons", "الأيقونات", blue, "white"],
  ][i]
  return (
    <Field bg={bg}>
      <Pair en={en} ar={ar} size={174} color={fg} offset={108 * (1 - out(t, 3.5 + i * 0.5, 0.32))} />
      <Emblem color={fg} />
    </Field>
  )
}
