import * as React from "react"
import {
  Check as CheckIcon,
  Close as CloseIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { CardSurface } from "@/components/ui/card"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"
import { castPortrait } from "../lib/portraits"
import {
  alphaOf,
  freshLength,
  shadowFacts,
  splitLayers,
  statusGeometry,
  tint,
  typedLines,
  type CodeLine,
  type Verdict,
} from "./build"
import { Chapter, Control, Readout, Scene, useAutoplay } from "./kit"

/** A story step holds long enough to type its line, show the change and be read. */
export const STORY_BEAT_MS = 2800
const TYPE_TICK_MS = 20
const TYPE_TICKS = 40

/** Reads a token as the browser resolved it, in light and in dark. */
type Tokens = {
  light: (name: string) => string
  dark: (name: string) => string
  /** A length token resolved to pixels, for tokens declared as a calc(). */
  length: (name: string) => string
}
type Facts = Record<string, number>

type Mark =
  | { kind: "bracket"; from: number; to: number; y: number; label: string }
  | { kind: "circle"; cx: number; cy: number; r: number }
  | { kind: "line"; x1: number; y1: number; x2: number; y2: number }
  | { kind: "note"; x: number; y: number; text: string }

type Reading = { facts: Facts; marks: Mark[] }

type Step = {
  caption: string
  code: CodeLine[]
  verdicts: (facts: Facts) => Verdict[]
  mode?: "dark"
}

type Story = {
  id: string
  label: string
  /** How far the live part is enlarged on the stage. */
  scale: number
  steps: (tokens: Tokens) => Step[]
  /** The shipped component with this step's decisions still missing. The last step overrides nothing. */
  subject: (step: number, tokens: Tokens, count: number) => React.ReactNode
  /** Facts and guides read from the rendered part, in stage pixels. */
  read: (subject: HTMLElement, zone: DOMRect, scale: number) => Reading
}

const line = (text: string, fresh = false): CodeLine => ({ text, fresh })
const ok = (label: string): Verdict => ({ ok: true, label })
const bad = (label: string): Verdict => ({ ok: false, label })
const px = (value: number) => `${Math.round(value * 10) / 10}px`

/**
 * A length as it was declared, resolved in the part's own scope. Borders are read
 * this way because the browser snaps a rendered border to whole device pixels.
 */
function resolveLength(host: HTMLElement, expression: string) {
  const probe = document.createElement("span")
  probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:${expression}`
  host.append(probe)
  const width = parseFloat(getComputedStyle(probe).width) || 0
  probe.remove()
  return width
}

// ---------------------------------------------------------------------------
// Avatar status: the dot's centre sits on the circle, 38° below the side.
// ---------------------------------------------------------------------------

const statusHalf = "calc(var(--bh-avatar-status-size-large) / 2)"
const statusCorner = `calc(100% - ${statusHalf})`
const statusOverrides: Record<string, string>[] = [
  { "--bh-avatar-status-x-circular": statusCorner, "--bh-avatar-status-y-circular": statusCorner, "--bh-avatar-status-ring-large": "0px" },
  { "--bh-avatar-status-x-circular": statusCorner, "--bh-avatar-status-y-circular": statusCorner },
  { "--bh-avatar-status-x-circular": "85.36%", "--bh-avatar-status-y-circular": "85.36%" },
  {},
]

const statusVerdicts = (facts: Facts): Verdict[] => {
  const onEdge = facts.off < 0.25
  return [
    onEdge ? ok("Centre on the avatar's edge") : bad(`Centre ${px(facts.off)} off the edge`),
    facts.ring > 0 ? ok(`${facts.ring}px ring in the surface colour`) : bad("No ring between dot and photo"),
    ...(onEdge ? [Math.abs(facts.angle - 38) < 0.5 ? ok("At 38°, as designed") : bad(`At ${Math.round(facts.angle)}°, not 38°`)] : []),
  ]
}

const statusStory: Story = {
  id: "status",
  label: "Avatar status",
  scale: 5,
  steps: (tokens) => {
    const x = tokens.light("--bh-avatar-status-x-circular") || "var(--bh-avatar-status-x-circular)"
    const y = tokens.light("--bh-avatar-status-y-circular") || "var(--bh-avatar-status-y-circular)"
    const ring = tokens.light("--bh-avatar-status-ring-large") || "var(--bh-avatar-status-ring-large)"
    const open = [line(".avatar-status {"), line("  position: absolute;")]
    const border = (fresh = false) => line(`  border: ${ring} solid var(--bh-bg-default);`, fresh)
    const corner = [line("  inset-inline-end: 0;"), line("  bottom: 0;")]
    return [
      { caption: "Pin the dot to the corner of the avatar's box", code: [...open, ...corner, line("}")], verdicts: statusVerdicts },
      { caption: "Cut a ring around it in the surface colour", code: [...open, ...corner, border(true), line("}")], verdicts: statusVerdicts },
      {
        caption: "Move its centre onto the circle",
        code: [...open, line("  inset-inline-start: calc(85.4% - 8px);  /* 50% + 50% × cos 45° */", true), line("  top: calc(85.4% - 8px);", true), border(), line("}")],
        verdicts: statusVerdicts,
      },
      {
        caption: "Turn it to 38°, the angle in the design",
        code: [...open, line(`  inset-inline-start: calc(${x} - 8px);  /* 50% + 50% × cos 38° */`, true), line(`  top: calc(${y} - 8px);  /* 50% + 50% × sin 38° */`, true), border(), line("}")],
        verdicts: statusVerdicts,
      },
    ]
  },
  subject: (step) => (
    <div style={statusOverrides[Math.min(step, statusOverrides.length - 1)] as React.CSSProperties}>
      <Avatar size="xl">
        <AvatarImage src={castPortrait("Menna Hassan")} alt="Menna Hassan" />
        <AvatarFallback>M</AvatarFallback>
        <AvatarStatus status="available" />
      </Avatar>
    </div>
  ),
  read: (subject, zone, scale) => {
    const avatar = subject.querySelector<HTMLElement>("[data-slot='avatar']")
    const dot = subject.querySelector<HTMLElement>("[data-slot='avatar-status']")
    if (!avatar || !dot) return { facts: { off: 0, angle: 0, ring: 0 }, marks: [] }
    const a = avatar.getBoundingClientRect()
    const d = dot.getBoundingClientRect()
    const geometry = statusGeometry(a, d)
    const cx = a.left + a.width / 2 - zone.left
    const cy = a.top + a.height / 2 - zone.top
    const dx = d.left + d.width / 2 - zone.left
    const dy = d.top + d.height / 2 - zone.top
    return {
      facts: { off: geometry.off / scale, angle: geometry.angle, ring: resolveLength(dot, "var(--bh-avatar-status-ring)") },
      marks: [
        { kind: "circle", cx, cy, r: a.width / 2 },
        { kind: "line", x1: cx, y1: cy, x2: cx + a.width / 2, y2: cy },
        { kind: "line", x1: cx, y1: cy, x2: dx, y2: dy },
        { kind: "note", x: d.right - zone.left + 12, y: dy, text: `${Math.round(geometry.angle)}°` },
      ],
    }
  },
}

// ---------------------------------------------------------------------------
// Badge padding: the border is taken out of the padding, so the label stays on the scale.
// ---------------------------------------------------------------------------

const badgeVerdicts = (facts: Facts): Verdict[] => [
  facts.inset === 8 ? ok("Label 8px from the edge, on the spacing scale") : bad(`Label ${facts.inset}px from the edge, off the scale`),
  ...(facts.parts > 1 ? [facts.gap === 4 ? ok("Dot and label 4px apart") : bad(`Dot and label ${facts.gap}px apart`)] : []),
]

const badgeStory: Story = {
  id: "badge",
  label: "Badge padding",
  scale: 6,
  steps: (tokens) => {
    const border = tokens.length("--bh-badge-outline-border-width") || "var(--bh-badge-outline-border-width)"
    const open = [line(".badge {"), line(`  border: ${border} solid;`)]
    return [
      { caption: "Start with 8px of padding and a border", code: [...open, line("  padding-inline: 8px;"), line("}")], verdicts: badgeVerdicts },
      {
        caption: "Take the border out of the padding",
        code: [...open, line(`  padding-inline: calc(8px - ${border});  /* the border is part of the 8 */`, true), line("}")],
        verdicts: badgeVerdicts,
      },
      {
        caption: "Add a dot: the ends stay at 8",
        code: [...open, line(`  padding-inline: calc(8px - ${border});`), line("  gap: 4px;", true), line("}")],
        verdicts: badgeVerdicts,
      },
    ]
  },
  subject: (step) => (
    <Badge
      badgeStyle="outline"
      color="blue"
      type={step >= 2 ? "dot" : "default"}
      style={step === 0 ? { paddingInline: "var(--bh-space-md-8)" } : undefined}
    >
      In review
    </Badge>
  ),
  read: (subject, zone) => {
    const badge = subject.querySelector<HTMLElement>("[data-slot='badge']")
    if (!badge) return { facts: { inset: 0, gap: 0, parts: 0 }, marks: [] }
    const style = getComputedStyle(badge)
    const inset = (parseFloat(style.paddingInlineStart) || 0) + resolveLength(badge, "var(--badge-border-width, var(--bh-border-width-default))")
    const gap = parseFloat(style.columnGap) || 0
    const box = badge.getBoundingClientRect()
    const parts = Array.from(badge.children).map((child) => child.getBoundingClientRect())
    const y = box.bottom - zone.top + 16
    const marks: Mark[] = []
    if (parts.length > 0) {
      marks.push({ kind: "bracket", from: box.left - zone.left, to: parts[0].left - zone.left, y, label: String(inset) })
      parts.slice(1).forEach((part, index) => {
        marks.push({ kind: "bracket", from: parts[index].right - zone.left, to: part.left - zone.left, y, label: String(gap) })
      })
      marks.push({ kind: "bracket", from: parts[parts.length - 1].right - zone.left, to: box.right - zone.left, y, label: String(inset) })
    }
    return { facts: { inset, gap, parts: parts.length }, marks }
  },
}

// ---------------------------------------------------------------------------
// Card shadow: elevation 04, one layer at a time, straight from the token.
// ---------------------------------------------------------------------------

function cardRecipe(tokens: Tokens) {
  return {
    ring: tokens.light("--elevation-04-ring") || "var(--elevation-04-ring)",
    // Light keeps its inset layers at zero alpha, so only the outer ones are worth typing.
    layers: splitLayers(tokens.light("--elevation-04-shadow")).filter((layer) => !layer.startsWith("inset")),
    darkRing: tokens.dark("--elevation-04-ring") || "var(--elevation-04-ring)",
    darkLayers: splitLayers(tokens.dark("--elevation-04-shadow") || "var(--elevation-04-shadow)"),
  }
}

const cardVerdicts = (facts: Facts): Verdict[] => [
  facts.edge ? ok("1px edge, drawn as an outline") : bad("No edge against the page"),
  facts.outer ? ok(`${facts.outer} shadow ${facts.outer === 1 ? "layer" : "layers"}, ${facts.reach}px deep`) : bad("No depth"),
  ...(facts.lit ? [ok(`${facts.lit} lit inner ${facts.lit === 1 ? "edge" : "edges"} in dark`)] : []),
]

const cardStory: Story = {
  id: "card",
  label: "Card shadow",
  scale: 1,
  steps: (tokens) => {
    const recipe = cardRecipe(tokens)
    const open = [line(".card {"), line("  background: var(--bh-bg-raised);")]
    const outline = (fresh = false) => line(`  outline: 1px solid ${recipe.ring};`, fresh)
    const shadow = (count: number) => [
      line("  box-shadow:", count === 1),
      ...recipe.layers.slice(0, count).map((layer, index) => line(`    ${layer}${index === count - 1 ? ";" : ","}`, index === count - 1)),
    ]
    return [
      { caption: "Start flat: a white card on a white page", code: [...open, line("}")], verdicts: cardVerdicts },
      { caption: "Draw a hairline ring as an outline, so it takes no space", code: [...open, outline(true), line("}")], verdicts: cardVerdicts },
      ...recipe.layers.map((_, index) => ({
        caption: `Add soft layer ${index + 1} of ${recipe.layers.length}, each twice as deep as the last`,
        code: [...open, outline(), ...shadow(index + 1), line("}")],
        verdicts: cardVerdicts,
      })),
      {
        caption: "In dark, the same recipe darkens the ring and lights the inner edges",
        code: [
          line(".dark .card {"),
          line("  background: var(--bh-bg-raised);"),
          line(`  outline: 1px solid ${recipe.darkRing};`, true),
          line("  box-shadow:", true),
          ...recipe.darkLayers.map((layer, index) => line(`    ${layer}${index === recipe.darkLayers.length - 1 ? ";" : ","}`, true)),
          line("}"),
        ],
        verdicts: cardVerdicts,
        mode: "dark" as const,
      },
    ]
  },
  subject: (step, tokens, count) => {
    const recipe = cardRecipe(tokens)
    const shown = Math.min(Math.max(step - 1, 0), recipe.layers.length)
    const style: React.CSSProperties = step >= count - 1
      ? { ["--bh-card-border" as string]: "var(--elevation-04-ring)", boxShadow: "var(--elevation-04-shadow)" }
      : { ["--bh-card-border" as string]: step >= 1 ? recipe.ring : "transparent", boxShadow: shown ? recipe.layers.slice(0, shown).join(", ") : "none" }
    return (
      <CardSurface aria-label="Profile card" className="w-[var(--bh-space-18xl-320)] max-w-none flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-4xl-20)]" style={style}>
        <ItemGroup variant="plain" size="md" className="-mx-[var(--bh-item-md-padding-x)]">
          <Item>
            <ItemMedia variant="avatar"><img src={castPortrait("Laila Mansour")} alt="" /></ItemMedia>
            <ItemContent>
              <ItemTitle>Laila Mansour</ItemTitle>
              <ItemDescription>Product designer</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
        <AttributeList>
          <AttributeItem label="Office">Banha, 2nd floor</AttributeItem>
          <AttributeItem label="Joined">March 2024</AttributeItem>
        </AttributeList>
      </CardSurface>
    )
  },
  read: (subject) => {
    const card = subject.querySelector<HTMLElement>("[data-slot='card-surface']")
    if (!card) return { facts: { edge: 0, outer: 0, lit: 0, reach: 0 }, marks: [] }
    const style = getComputedStyle(card)
    return { facts: { edge: alphaOf(style.outlineColor) > 0 ? 1 : 0, ...shadowFacts(style.boxShadow) }, marks: [] }
  },
}

export const buildStories = [statusStory, badgeStory, cardStory] as const

function readToken(element: HTMLElement | null, name: string) {
  return element ? getComputedStyle(element).getPropertyValue(name).trim() : ""
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function Marks({ marks }: { marks: Mark[] }) {
  return (
    <div aria-hidden="true" className="bh-craft-build__marks">
      <svg>
        {marks.map((mark, index) => {
          if (mark.kind === "circle") return <circle key={index} cx={mark.cx} cy={mark.cy} r={mark.r} />
          if (mark.kind === "line") return <line key={index} x1={mark.x1} y1={mark.y1} x2={mark.x2} y2={mark.y2} />
          return null
        })}
      </svg>
      {marks.map((mark, index) => {
        if (mark.kind === "bracket") {
          return (
            <span key={index} className="bh-craft-build__bracket" style={{ left: mark.from, top: mark.y, width: Math.max(0, mark.to - mark.from) }}>
              <span>{mark.label}</span>
            </span>
          )
        }
        if (mark.kind === "note") return <span key={index} className="bh-craft-build__note" style={{ left: mark.x, top: mark.y }}>{mark.text}</span>
        return null
      })}
    </div>
  )
}

/** The card is as tall as the story's longest step, so the stage does not jump between steps. */
function Code({ code, typed, rows }: { code: CodeLine[]; typed: number; rows: number }) {
  return (
    <CardSurface aria-label="The CSS for this step" data-slot="craft-build-code" className="bh-craft-build__code w-full max-w-[640px] flex-col p-[var(--bh-space-3xl-16)]">
      <pre style={{ minHeight: `calc(var(--bh-space-5xl-24) * ${rows})` }}>
        <code>
          {typedLines(code, typed).map((row, index) => (
            <span key={index} className="bh-craft-build__line" data-fresh={row.fresh ? "" : undefined}>
              {tint(row.text).map((run, part) => <span key={part} data-tint={run.kind}>{run.text}</span>)}
              {row.typing ? <span className="bh-craft-build__caret" /> : null}
            </span>
          ))}
        </code>
      </pre>
    </CardSurface>
  )
}

export function BuildChapter() {
  const [storyId, setStoryId] = React.useState<string>(buildStories[0].id)
  const [cursor, setCursor] = React.useState({ step: 0, typed: Number.POSITIVE_INFINITY })
  const [ready, setReady] = React.useState(false)
  const [reading, setReading] = React.useState<Reading>({ facts: {}, marks: [] })
  const lightProbe = React.useRef<HTMLSpanElement>(null)
  const darkProbe = React.useRef<HTMLSpanElement>(null)
  const zone = React.useRef<HTMLDivElement>(null)
  const subject = React.useRef<HTMLDivElement>(null)

  const story = buildStories.find((item) => item.id === storyId) ?? buildStories[0]
  const tokens = React.useMemo<Tokens>(() => ({
    light: (name) => readToken(lightProbe.current, name),
    dark: (name) => readToken(darkProbe.current, name),
    length: (name) => {
      const probe = lightProbe.current
      if (!probe) return ""
      probe.style.width = `var(${name})`
      const width = getComputedStyle(probe).width
      probe.style.width = ""
      return /^[0-9.]+px$/.test(width) ? width : ""
    },
  }), [])
  // The token probes only exist after the first paint, so the steps are built again once they do.
  React.useLayoutEffect(() => { setReady(true) }, [])
  const steps = React.useMemo(() => story.steps(tokens), [story, tokens, ready])

  const current = Math.min(cursor.step, steps.length - 1)
  const step = steps[current]
  const total = freshLength(step.code)
  const typing = cursor.typed < total
  // A step's change lands when its line has been typed, not before.
  const applied = typing ? Math.max(0, current - 1) : current

  const go = (next: number, animate: boolean) => {
    setCursor({ step: next, typed: animate && !reducedMotion() ? 0 : Number.POSITIVE_INFINITY })
  }

  React.useEffect(() => {
    if (!typing) return
    const perTick = Math.max(1, Math.ceil(total / TYPE_TICKS))
    const timer = window.setInterval(() => setCursor((value) => ({ ...value, typed: value.typed + perTick })), TYPE_TICK_MS)
    return () => window.clearInterval(timer)
  }, [typing, total, current])

  const autoplay = useAutoplay(() => {
    const next = (current + 1) % steps.length
    go(next, next !== 0)
  }, STORY_BEAT_MS)

  React.useLayoutEffect(() => {
    const area = zone.current
    const part = subject.current
    if (!area || !part) return
    const measure = () => {
      const room = area.getBoundingClientRect()
      // The part is enlarged as far as the story asks, or as far as a narrow stage allows.
      const scale = part.offsetWidth > 0 && part.offsetHeight > 0
        ? Math.min(story.scale, (room.width - 32) / part.offsetWidth, (room.height - 48) / part.offsetHeight)
        : story.scale
      part.style.transform = `scale(${scale})`
      setReading(story.read(part, room, scale))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(area)
    void document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [story, applied, ready])

  const mode = steps[applied].mode === "dark" ? "dark" : "light"
  const verdicts = steps[applied].verdicts(reading.facts)

  return (
    <Chapter
      id="build"
      number="08"
      title="Built in steps"
      claim="Three parts, rebuilt one decision at a time. The stage holds the shipped component with a decision taken away; the last step is exactly what the library renders."
      autoplay={autoplay}
      note="Every chip is read from the rendered part, not written by hand. The format follows Diego Haz's CSS breakdowns."
      controls={
        <>
          <Control label="Part">
            <SegmentedControl aria-label="Part" density="compact" value={story.id} onValueChange={(value) => { if (typeof value === "string" && value) { setStoryId(value); go(0, false) } }}>
              {buildStories.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <Control label="Step">
            <SegmentedControl aria-label="Step" density="compact" value={String(current)} onValueChange={(value) => { const next = Number(value); if (typeof value === "string" && value && next < steps.length) go(next, next === current + 1) }}>
              {steps.map((_, index) => <SegmentedControlItem key={index} value={String(index)} className="tabular-nums">{index + 1}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
        </>
      }
    >
      <span ref={lightProbe} hidden data-theme="gray" />
      <span ref={darkProbe} hidden data-theme="gray" className="dark" />
      <Scene
        mode={mode}
        data-slot="craft-build-stage"
        data-story={story.id}
        data-step={applied}
        className={cn("bh-craft-build grid justify-items-center rounded-[var(--bh-radius-6xl-28)] p-[var(--bh-space-3xl-16)] md:p-[var(--bh-space-6xl-32)]")}
      >
        <ul aria-label="Checks" className="flex min-h-[var(--bh-space-6xl-32)] flex-wrap items-center justify-center gap-[var(--bh-space-md-8)]">
          {verdicts.map((verdict) => (
            <li key={verdict.label} className="flex">
              <Badge color={verdict.ok ? "green" : "danger"} type="leading-icon" data-ok={verdict.ok ? "true" : "false"}>
                {verdict.ok ? <CheckIcon aria-hidden="true" /> : <CloseIcon aria-hidden="true" />}
                {verdict.label}
              </Badge>
            </li>
          ))}
        </ul>
        <div ref={zone} data-slot="craft-build-zone" className="relative flex h-[304px] w-full items-center justify-center">
          <div ref={subject} className="w-max">
            {story.subject(applied, tokens, steps.length)}
          </div>
          <Marks marks={reading.marks} />
        </div>
        <span aria-hidden="true" className="bh-craft-build__stem" />
        <Code code={step.code} typed={cursor.typed} rows={Math.max(...steps.map((item) => item.code.length))} />
      </Scene>
      <Readout>
        <span className="tabular-nums text-[var(--bh-content-default)]">Step {current + 1} of {steps.length}</span>
        <span>{step.caption}</span>
      </Readout>
    </Chapter>
  )
}
