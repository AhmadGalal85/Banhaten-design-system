import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ProgressActivityIcon,
} from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Kbd } from "@/components/ui/kbd"
import { PopoverTitle } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { cast } from "../../lib/portraits"
import {
  center,
  Cursor,
  divider,
  ease,
  fg,
  Layer,
  line,
  list,
  mint,
  mix,
  Panel,
  path,
  pos,
  show,
  soft,
  subtle,
  touch,
  useMotion,
  type Pose,
} from "./motion"

const start: Pose = [0, "label", "label + shortcut", 160, 44, 1.06]
const poses: Pose[] = [
  start,
  [0.95, "hint", "label + time", 248, 44, 1.04],
  [2.08, "picks", "quick picks", 257, 180],
  [3.48, "week", "week + time", 290, 205],
  [4.72, "month", "calendar + time", 290, 341, 1, 0.58],
  [6.47, "week", "selected date", 290, 205],
  [7.26, "clock", "time picker", 290, 277, 1.05, 0.56],
  [8.06, "clock", "time picker", 290, 277, 1.245, 0.7],
  [9.49, "clock", "time picker", 290, 277, 1.05, 0.55],
  [10.08, "group", "date + people", 268, 167],
  [11.36, "people", "recipient list", 288, 248, 1.04, 0.62],
  [13.77, "review", "summary + action", 324, 69, 1, 0.61],
  [15.27, "working", "progress", 240, 85, 1.06],
  [16.87, "sent", "confirmation + undo", 260, 60, 1.04],
  [18.77, "label", "label + shortcut", 160, 44, 1.06],
]
const selected = (t: number) => ease(t, 5.87, 0.32)
const minutes = (t: number) =>
  path(t, [
    [8.18, 0],
    [9.02, 32],
    [9.31, 30],
    [16, 30],
    [17, 0],
  ])

function Pointer() {
  const { t } = useMotion()
  const date = ease(t, 5.2, 0.62)
  const angle = (minutes(t) * Math.PI) / 30
  const send = ease(t, 14.29, 0.84)
  return (
    <>
      <Cursor x={mix(253, 149, date)} y={mix(193, 155, date)} alpha={show(t, 5.17, 6.13)} press={touch(t, 5.89)} />
      <Cursor
        x={145 + 51 * Math.sin(angle)}
        y={115 - 51 * Math.cos(angle)}
        alpha={show(t, 7.91, 9.36)}
        press={touch(t, 8.16)}
      />
      <Cursor x={mix(324, 274, send)} y={mix(84, 40, send)} alpha={show(t, 14.25, 15.18)} press={touch(t, 15.17)} />
    </>
  )
}

// The small clock becomes the actual time control. Its minute hand makes
// a half turn as the readout advances from 10:00 to 10:30.
function Clock() {
  const { t, a, b, p } = useMotion()
  const m = minutes(t)
  const details = mix(Number(a === "clock"), Number(b === "clock"), p)
  const scale = mix(1, 0.18, details)
  const tickCount = 60
  return (
    <>
      <Layer
        boxes={{
          label: [12, 12, 20, 20],
          hint: [12, 12, 20, 20],
          picks: [15, 13, 20, 20],
          week: [171, 123, 17, 17],
          month: [171, 259, 17, 17],
          clock: [74, 44, 142, 142],
          group: [15, 14, 19, 19],
          people: [15, 14, 19, 19],
        }}
      >
        <svg viewBox="-75 -75 150 150" style={{ width: "100%", height: "100%", display: "block" }}>
          <circle r="65" fill="none" stroke={fg} strokeWidth={12 * scale} opacity={1 - details} />
          <circle r="74" fill="#ffffff09" stroke="#ffffff12" opacity={details} />
          <g opacity={details}>
            {list(tickCount).map((i) => (
              <path
                key={i}
                d={i % 5 ? "M0 -67v4" : "M0 -67v10"}
                transform={`rotate(${6 * i})`}
                stroke={i % 5 ? "#fff" : "#ffffff54"}
                strokeWidth={i % 5 ? 1 : 2.1}
                strokeLinecap="round"
              />
            ))}
            <path
              d="M0 -52 A52 52 0 0 1 0 52"
              pathLength={180}
              stroke={mint}
              fill="none"
              strokeWidth={1.6}
              opacity={0.5}
              strokeDasharray={`${m * 6} 181`}
            />
          </g>
          <g strokeLinecap="round">
            <path
              d={`M0 0V-${32 + details * 5}`}
              stroke={fg}
              strokeWidth={11 - 7 * details}
              transform={`rotate(${300 + m * 0.5})`}
            />
            <path
              d={`M0 ${details * 8}V-${39 + details * 13}`}
              stroke={details > 0.4 ? mint : fg}
              strokeWidth={11 - 8.5 * details}
              transform={`rotate(${m * 6})`}
            />
          </g>
          <circle r="4.5" fill={details > 0.4 ? mint : fg} />
          <circle r="1.7" fill="#121519" opacity={details} />
        </svg>
      </Layer>
      <Layer
        boxes={{
          hint: [162, 12, 75, 20],
          week: [195, 121, 76, 20],
          month: [195, 257, 76, 20],
          clock: [113, 198, 64, 20, 1.45],
          group: [168, 58, 76, 20],
          people: [127, 38, 76, 20],
        }}
        style={{ ...center, ...line(13), color: details > 0.4 ? fg : subtle, fontVariantNumeric: "tabular-nums" }}
      >
        {10 + Math.floor(Math.round(m) / 60)}:{String(Math.round(m) % 60).padStart(2, "0")} AM
      </Layer>
    </>
  )
}

function Calendar() {
  const { t } = useMotion()
  const shift = selected(t)
  return (
    <>
      <Layer boxes={{ week: [15, 14], month: [15, 14] }}>
        <PopoverTitle>April 2027</PopoverTitle>
      </Layer>
      <Layer boxes={{ week: [221, 13], month: [221, 13] }} style={{ ...center, gap: 12, color: subtle }}>
        <ChevronLeftIcon width={20} height={20} />
        <ChevronRightIcon width={20} height={20} />
      </Layer>
      {["S", "M", "T", "W", "T", "F", "S"].map((name, i) => (
        <Layer
          key={i}
          boxes={{ week: [12 + i * 38, 44, 38, 20], month: [12 + i * 38, 44, 38, 20] }}
          style={{ ...center, ...line(11), color: subtle }}
        >
          {name}
        </Layer>
      ))}
      <Layer
        boxes={{ week: [54 + 76 * shift, 71, 30, 30], month: [54 + 76 * shift, 139, 30, 30] }}
        style={{ background: mint, borderRadius: "50%", scale: 1 - touch(t, 5.95) * 0.14 }}
      >
        {null}
      </Layer>
      {list(35).map((i) => {
        const n = i - 3
        const x = 12 + (i % 7) * 38
        const row = Math.floor(i / 7)
        const active = Math.abs(n - 12 - shift * 2) < 0.32
        return (
          <Layer
            key={i}
            boxes={{ month: [x, 71 + row * 34, 38, 30], week: row === 2 ? [x, 71, 38, 30] : undefined }}
            delay={row === 2 ? 0 : row * 0.035}
            style={{
              ...center,
              ...line(13, active ? 600 : 500),
              color: active ? "#062217" : n <= 0 || n > 30 ? "#616565" : fg,
            }}
          >
            {n <= 0 ? 31 + n : n > 30 ? 1 : n}
            {n === 9 && <div style={{ ...pos(17.5, 25, 3, 3), background: mint, borderRadius: "50%" }} />}
          </Layer>
        )
      })}
      <Layer boxes={{ week: [12, 111, 266, 1], month: [12, 247, 266, 1] }} style={divider}>
        {null}
      </Layer>
      <Layer boxes={{ week: [17, 121], month: [17, 257] }} style={line(13)}>
        Delivery time
      </Layer>
      <Layer boxes={{ clock: [17, 15], group: [16, 58], people: [41, 38] }} style={{ ...line(13), color: subtle }}>
        Wed, Apr 14
      </Layer>
      <Layer boxes={{ group: [12, 45, 244, 1] }} style={divider}>
        {null}
      </Layer>
      <Layer boxes={{ people: [15, 68, 258, 1] }} style={divider} delay={0.06}>
        {null}
      </Layer>
    </>
  )
}

function Options() {
  return (
    <>
      <Layer boxes={{ label: [39, 12], hint: [39, 12], picks: [43, 13], group: [41, 14], people: [41, 14] }}>
        <PopoverTitle>Send later</PopoverTitle>
      </Layer>
      <Layer boxes={{ label: [126, 12] }}>
        <Kbd style={{ color: subtle }}>S</Kbd>
      </Layer>
      <Layer boxes={{ hint: [119, 15, 1, 14] }} style={{ background: "var(--bh-border-subtle)" }}>
        {null}
      </Layer>
      <Layer boxes={{ hint: [130, 12] }} style={{ ...line(13), color: subtle }}>
        Mon,
      </Layer>
      <Layer boxes={{ picks: [224, 14], group: [235, 14], people: [255, 14] }}>
        <CloseIcon width={17} height={17} style={{ color: subtle }} />
      </Layer>
      <Layer boxes={{ picks: [12, 45, 233, 1] }} style={divider}>
        {null}
      </Layer>
      {["Today", "Tomorrow", "Monday"].map((text, i) => (
        <Layer
          key={text}
          boxes={{ picks: [9, 53 + i * 40, 239, 36] }}
          delay={i * 0.055}
          style={{
            ...center,
            ...line(13),
            justifyContent: "space-between",
            padding: "0 10px",
            background: i === 2 ? soft : "transparent",
            borderRadius: 8,
          }}
        >
          <span>{text}</span>
          <span style={{ color: i === 2 ? mint : subtle }}>{i === 0 ? "4:00 PM" : "10:00 AM"}</span>
        </Layer>
      ))}
      <Layer boxes={{ group: [16, 87] }} style={{ ...line(13), color: subtle }}>
        3 recipients
      </Layer>
    </>
  )
}

function People() {
  const { t } = useMotion()
  return (
    <>
      {[1, 2, 5].map((index, i) => {
        const person = cast[index]
        return (
          <div key={index}>
            <Layer
              boxes={{
                group: [186 + 20 * i, 84, 26, 26],
                people: [16, 80 + 37 * i, 28, 28],
                review: [14 + 20 * i, 20, 29, 29],
              }}
              delay={t < 13.77 ? i * 0.052 : 0}
              style={{ borderRadius: "50%", boxShadow: "0 0 0 2px var(--bh-popover-bg)", zIndex: 3 - i }}
            >
              <img src={person.portrait} style={{ borderRadius: "50%", width: "100%", height: "100%" }} />
            </Layer>
            <Layer boxes={{ people: [55, 84 + 37 * i] }} delay={0.05 + i * 0.07} style={line(13)}>
              {person.name}
            </Layer>
            <Layer boxes={{ people: [251, 86 + 37 * i, 16, 16] }} delay={0.11 + i * 0.049} style={center}>
              <Checkbox aria-label={person.name} checked />
            </Layer>
          </div>
        )
      })}
      <Layer boxes={{ review: [95, 15] }} style={line(13)}>
        3 recipients
      </Layer>
      <Layer boxes={{ review: [95, 34] }} style={{ ...line(12, 400), color: subtle }}>
        Wed, 10:30 AM
      </Layer>
      <Layer
        boxes={{
          week: [12, 161, 266, 32],
          month: [12, 297, 266, 32],
          clock: [12, 233, 266, 32],
          group: [12, 123, 244, 32],
          people: [12, 204, 264, 32],
          review: [215, 18.5, 97, 32],
        }}
        style={{ scale: 1 - 0.06 * touch(t, 15.17) }}
      >
        <Action />
      </Layer>
    </>
  )
}
function Action() {
  const { a, b, u } = useMotion()
  const text = (id: string) =>
    id === "group"
      ? "Review recipients"
      : id === "people"
        ? "Review message"
        : id === "review"
          ? "Schedule"
          : "Continue"
  const swap = a !== b && text(a) !== text(b) ? ease(u, 0.04, 0.39) : 1
  return (
    <Button
      size="sm"
      style={{
        width: "100%",
        height: "100%",
        background: "#f9faf9",
        color: "#161919",
        borderRadius: 8,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <span style={{ position: "absolute", opacity: swap, transform: `translateY(${(1 - swap) * 26}px)` }}>
        {text(b)}
      </span>
      {swap < 1 && (
        <span style={{ position: "absolute", opacity: 1 - swap, transform: `translateY(${-swap * 26}px)` }}>
          {text(a)}
        </span>
      )}
    </Button>
  )
}

function Result() {
  const { t } = useMotion()
  const progress = path(t, [
    [15.33, 0],
    [15.9, 41],
    [16.28, 67],
    [16.78, 100],
  ])
  const done = ease(t, 16.82, 0.34)
  return (
    <>
      <Layer boxes={{ working: [15, 15, 20, 20], sent: [14, 19, 22, 22] }} style={center}>
        <ProgressActivityIcon width={19} height={19} style={{ opacity: 1 - done, rotate: `${t * 375}deg`, color: mint }} />
        <div
          style={{ ...pos(0, 0, 22, 22), ...center, background: mint, color: "#052b1a", borderRadius: 15, scale: done }}
        >
          <CheckIcon width={16} height={16} />
        </div>
      </Layer>
      <Layer boxes={{ working: [43, 15], sent: [45, 20] }} style={line(13)}>
        {done < 0.35 ? "Scheduling…" : "Scheduled for 10:30 AM"}
      </Layer>
      <Layer
        boxes={{ working: [176, 15, 48, 20] }}
        style={{ ...line(13), textAlign: "right", fontVariantNumeric: "tabular-nums", color: subtle }}
      >
        {Math.round(progress)}%
      </Layer>
      <Layer boxes={{ working: [15, 51, 210, 9] }}>
        <Progress aria-label="Scheduling" tone="green" size="sm" value={progress} max={100} showIndicator={false} />
      </Layer>
      <Layer boxes={{ sent: [208, 20] }} style={{ ...line(13), color: mint }}>
        Undo
      </Layer>
    </>
  )
}

export function Schedule({ t }: { t: number }) {
  return (
    <Panel t={t} poses={poses} dark overlay={<Pointer />}>
      <Options />
      <Calendar />
      <Clock />
      <People />
      <Result />
    </Panel>
  )
}
