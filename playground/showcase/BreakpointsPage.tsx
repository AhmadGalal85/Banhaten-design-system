import * as React from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayArrowIcon,
} from "@/components/ui/icons"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { getExample, loadExampleScreen } from "@/app/examples/catalog"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { DirectionProvider } from "@/hooks/use-direction"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import {
  breakpointExamples,
  copies,
  copyNames,
  dictionary,
  translate,
  type BreakpointExample,
  type Copy,
} from "./breakpoints-examples"
import { amountOf, flowChildren, resolvePath, scan, setBoxWidth, textLines, textsIn, type Finding } from "./breakpoints-measure"
import { Marker, Ruler } from "./breakpoints-ruler"
import "./breakpoints.css"

/* --- The example ---------------------------------------------------------- */

const screens = new Map<string, React.LazyExoticComponent<React.ComponentType>>()

function screenOf({ category, id, screen }: BreakpointExample) {
  let Screen = screens.get(id)
  if (!Screen) {
    Screen = React.lazy(async () => {
      const module = await loadExampleScreen(getExample(category, screen)!)!
      return { default: module.Screen as React.ComponentType }
    })
    screens.set(id, Screen)
  }
  return Screen
}

/** With breakpoints off, a shell that measures itself in JavaScript also has to see the full width. */
function freezeWidth(root: HTMLElement, width: number) {
  const block = root.querySelector('[class*="@container/block"]')
  if (block) Object.defineProperty(block, "clientWidth", { configurable: true, get: () => width })
}

type SpecimenProps = {
  copy: Copy
  example: BreakpointExample
  frozen: boolean
  onReady: (root: HTMLElement) => void
}

/** One rendering of the example. The stage and the hidden measuring copy both use it. */
const Specimen = React.memo(function Specimen(props: SpecimenProps) {
  return (
    <React.Suspense fallback={null}>
      <SpecimenBody {...props} />
    </React.Suspense>
  )
})

function SpecimenBody({ copy, example, frozen, onReady }: SpecimenProps) {
  const Screen = screenOf(example)
  const root = React.useRef<HTMLDivElement>(null)
  const arabic = copy === "arabic"

  React.useLayoutEffect(() => {
    const node = root.current!
    const stop = translate(node, dictionary(example, copy))
    if (frozen && example.stops) freezeWidth(node, example.max)
    onReady(node.closest<HTMLElement>("[data-width-box]")!)
    return stop
  }, [copy, example, frozen, onReady])

  return (
    <DirectionProvider dir={arabic ? "rtl" : "ltr"}>
      <div className="bp-specimen" dir={arabic ? "rtl" : "ltr"} lang={arabic ? "ar" : "en"} ref={root}>
        <Screen />
      </div>
    </DirectionProvider>
  )
}

/* --- Finding the changes -------------------------------------------------- */

type Scan = { findings: Finding[]; done: boolean }
const scans = new Map<string, Scan>()
const noScan: Scan = { done: false, findings: [] }

function useScan(key: string, example: BreakpointExample) {
  const [, redraw] = React.useReducer((count: number) => count + 1, 0)
  const running = React.useRef<AbortController>(undefined)
  const probe = React.useRef<HTMLElement>(undefined)

  const start = React.useCallback(async (root: HTMLElement) => {
    probe.current = root
    running.current?.abort()
    if (scans.get(key)?.done) return
    const { signal } = running.current = new AbortController()
    await document.fonts?.ready
    await Promise.all([...root.querySelectorAll("img")].map((image) => image.decode().catch(() => {})))
    if (signal.aborted) return
    const result: Scan = { done: false, findings: [] }
    scans.set(key, result)
    await scan({
      from: example.max, root, signal, stops: key.endsWith("/off") ? [] : example.stops, to: example.min,
      onFind: (findings) => {
        result.findings = findings
        redraw()
      },
    })
    if (signal.aborted) return
    result.done = true
    redraw()
  }, [example, key])

  React.useEffect(() => () => running.current?.abort(), [key])
  return { probe, scan: scans.get(key) ?? noScan, start }
}

/* --- Pointing at a change ------------------------------------------------- */

type Rect = { left: number; top: number; width: number; height: number }
type Pointer = { id: string; kind: Finding["kind"]; boxes: Rect[]; outlines: Rect[]; from: { x: number; y: number }; label: string; note: string; settled?: boolean }

/** Where the change sits, in the example's own pixels. */
function locate(root: HTMLElement, finding: Finding, width: number, changed: boolean, scale = 1): Pointer | undefined {
  const node = resolvePath(root, finding.path)
  if (!node) return undefined
  const origin = root.getBoundingClientRect()
  const relative = (box: { left: number; right: number; top: number; bottom: number }): Rect => ({
    height: (box.bottom - box.top) / scale, left: (box.left - origin.left) / scale,
    top: (box.top - origin.top) / scale, width: (box.right - box.left) / scale,
  })
  let boxes: Rect[] = []
  let outlines: Rect[] = []

  if (finding.collides !== undefined) {
    outlines = flowChildren(node).slice(finding.collides, finding.collides + 2).map((child) => {
      const box = child.getBoundingClientRect()
      // Draw the content, not the box it escaped from, so the overlap shows.
      const over = Math.max(0, child.scrollWidth - child.clientWidth) * scale
      const rtl = getComputedStyle(child).direction === "rtl"
      return relative({ bottom: box.bottom, left: box.left - (rtl ? over : 0), right: box.right + (rtl ? 0 : over), top: box.top })
    })
  } else if (finding.moved !== undefined) {
    const children = flowChildren(node).map((child) => relative(child.getBoundingClientRect()))
    outlines = children
    if (finding.kind === "wrap") boxes = children.slice(finding.moved, finding.moved + 1)
  } else if (finding.kind === "wrap") {
    const lines = textLines(textsIn(node)).map(relative)
    boxes = changed ? lines.slice(1) : lines
  } else {
    const box = node.getBoundingClientRect()
    if (box.width > 1) outlines = [relative(box)]
  }

  const target = boxes.at(-1) ?? outlines.at(finding.moved ?? 0) ?? { height: 0, left: width, top: 40, width: 0 }
  const amount = changed && (finding.kind === "spill" || finding.kind === "clip") ? amountOf(node, root) : 0
  const y = target.top + Math.min(target.height / 2, 24)
  // Start past everything highlighted on that line, so the leader never crosses it.
  const right = Math.max(...[target, ...outlines].filter((box) => box.top <= y && box.top + box.height >= y).map((box) => box.left + box.width), 0)
  return {
    boxes, outlines,
    id: finding.id, kind: finding.kind,
    note: amount > 0 ? `${amount} px ${finding.kind === "clip" ? "hidden" : "over"}` : `${changed ? finding.px : finding.px + 1} px`,
    from: { x: Math.min(right || target.left, width), y },
    label: changed ? titleOf(finding) : finding.before,
  }
}

function titleOf({ subject, title }: Finding) {
  return subject ? title.charAt(0).toUpperCase() + title.slice(1) : title
}

/* --- Gliding parts between layouts ---------------------------------------- */

const gliders = "button, a, img, input, [role=radio], [data-slot=badge], [data-slot=tag], p, h1, h2, h3, h4, dt, dd, span, label, td, th"

/** The outermost small pieces: moving these reads as the layout rearranging, and nothing stretches. */
function pieces(root: HTMLElement) {
  const found: HTMLElement[] = []
  for (const node of root.querySelectorAll<HTMLElement>(gliders)) {
    if (!found.length || !found[found.length - 1].contains(node)) found.push(node)
  }
  return found
}

function useGlide(stage: React.RefObject<HTMLElement | null>, layoutKey: string, width: number, still: boolean) {
  const last = React.useRef<{ key: string; at: Map<HTMLElement, DOMRect> }>(undefined)
  React.useLayoutEffect(() => {
    const root = stage.current
    if (!root) return
    const origin = root.getBoundingClientRect()
    const nodes = pieces(root)
    const before = last.current
    const changed = before && before.key !== layoutKey && !still
    if (changed) for (const node of nodes) node.getAnimations().forEach((animation) => animation.id === "glide" && animation.cancel())
    const at = new Map(nodes.map((node) => {
      const box = node.getBoundingClientRect()
      return [node, new DOMRect(box.x - origin.x, box.y - origin.y, box.width, box.height)]
    }))
    if (changed) {
      for (const [node, now] of at) {
        const was = before.at.get(node)
        if (!was || !was.width || !now.width || getComputedStyle(node).display === "inline") continue
        const x = was.x - now.x
        const y = was.y - now.y
        if (Math.abs(x) + Math.abs(y) < 2) continue
        node.animate({ transform: [`translate(${x}px, ${y}px)`, "none"] }, { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", id: "glide" })
      }
    }
    last.current = { at, key: layoutKey }
  }, [layoutKey, stage, still, width])
}

/* --- Page ----------------------------------------------------------------- */

const calloutRoom = 196
const rulerHeight = 118

function useRoom() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [room, setRoom] = React.useState(0)
  React.useLayoutEffect(() => {
    const node = ref.current!
    const measure = () => setRoom(node.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, room] as const
}

/** Full size when it nearly fits; otherwise the range is scaled into the room there is. */
export function fitRange(example: BreakpointExample, room: number) {
  const side = room >= 900 ? calloutRoom : 0
  const free = Math.max(240, room - side)
  if (example.max <= free) return { max: example.max, scale: 1 }
  if (free >= example.max * 0.9) return { max: Math.floor(free / 8) * 8, scale: 1 }
  return { max: example.max, scale: free / example.max }
}

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

function Bench({ copy, example, onCopy }: { copy: Copy; example: BreakpointExample; onCopy: (copy: Copy) => void }) {
  const reduced = useReducedMotion()
  const [bench, room] = useRoom()
  const { max, scale } = fitRange(example, room)
  const { min } = example
  const [on, setOn] = React.useState(true)
  const key = `${example.id}/${copy}/${on ? "on" : "off"}`
  const { probe, scan: result, start } = useScan(key, example)
  const findings = React.useMemo(() => result.findings.filter((finding) => finding.px < max), [max, result.findings])

  const [chosenWidth, setWidth] = React.useState(max)
  const width = Math.min(max, chosenWidth)
  // Marks land on the ruler the first time the edge passes them, and stay.
  const [reached, setReached] = React.useState<Record<string, number>>({})
  const lowest = Math.min(reached[key] ?? max, width)
  if (lowest !== reached[key]) setReached({ ...reached, [key]: lowest })
  const marks = findings.filter((finding) => finding.px >= lowest)

  const passed = marks.filter((finding) => finding.px >= width)
  const active = passed.at(-1)
  const [comparing, setComparing] = React.useState<Finding>()
  const [lastId, setLastId] = React.useState<string>()
  if (active && active.id !== lastId) setLastId(active.id)
  const shown = comparing ?? active ?? marks.find((finding) => finding.id === lastId) ?? marks.at(-1)
  const position = shown ? marks.indexOf(shown) : -1

  const stage = React.useRef<HTMLDivElement>(null)
  const view = React.useRef<HTMLDivElement>(null)
  const scroller = React.useRef<HTMLDivElement>(null)
  const [stageReady, setStageReady] = React.useState("")
  const switches = passed.filter((finding) => finding.kind === "switch").length
  // The app shell animates its own sidebar, so gliding its parts too would move them twice.
  useGlide(stage, `${copy}${on}${switches}`, width, reduced || !!example.stops)

  /* Moving the edge */
  const motion = React.useRef(0)
  const [playing, setPlaying] = React.useState(false)
  const run = React.useRef(0)
  const halt = React.useCallback(() => {
    cancelAnimationFrame(motion.current)
    run.current += 1
    setPlaying(false)
  }, [])
  React.useEffect(() => halt, [halt, key])

  const latest = React.useRef(width)
  React.useLayoutEffect(() => { latest.current = width })

  const move = React.useCallback((to: number, duration: number, curve = ease) =>
    new Promise<void>((done) => {
      cancelAnimationFrame(motion.current)
      const from = latest.current
      if (reduced || from === to) {
        setWidth(to)
        done()
        return
      }
      const began = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - began) / duration)
        setWidth(Math.round(from + (to - from) * curve(t)))
        if (t < 1) motion.current = requestAnimationFrame(step)
        else done()
      }
      motion.current = requestAnimationFrame(step)
    }), [reduced])

  const glideTo = (px: number) => {
    halt()
    void move(px, Math.min(900, 280 + Math.abs(px - latest.current) * 1.1))
  }

  const play = async () => {
    halt()
    const id = run.current
    setPlaying(true)
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
    if (latest.current !== max) await move(max, 700)
    while (!scans.get(key)?.done && run.current === id) await wait(60)
    const list = scans.get(key)!.findings.filter((finding) => finding.px < max)
    // A busy screen gets shorter stops, so the whole run stays under half a minute.
    const hold = Math.min(1250, Math.max(400, 12000 / list.length))
    for (const finding of list) {
      if (run.current !== id) return
      const distance = latest.current - finding.px
      await move(finding.px, 220 + distance * (max > 900 ? 2.6 : 4), (t) => 1 - (1 - t) ** 1.6)
      if (run.current !== id) return
      await wait(hold)
    }
    if (run.current !== id) return
    if (latest.current !== min) await move(min, 500)
    await wait(500)
    if (run.current !== id) return
    await move(max, 1100)
    if (run.current === id) setPlaying(false)
  }

  const step = (by: number) => {
    // Unmarked changes count too, so Next can walk the whole ruler.
    const at = active ? findings.indexOf(active) : by > 0 ? -1 : findings.length
    const next = findings[at + by] ?? findings[by > 0 ? 0 : findings.length - 1]
    if (next) glideTo(next.px)
  }

  const compare = (finding: Finding | undefined) => {
    if (finding === comparing) return
    halt()
    if (finding) setWidth(finding.px + 1)
    else if (comparing) setWidth(comparing.px)
    setComparing(finding)
  }

  /* Callout */
  const [pointer, setPointer] = React.useState<Pointer>()
  const pointed = comparing ?? active
  React.useLayoutEffect(() => {
    if (!probe.current || !pointed || stageReady !== key) {
      setPointer(undefined)
      return
    }
    // Read the measuring copy, which never catches a part mid-animation. An app shell only takes
    // its real shape on the stage, so read it there and again once its sidebar has settled.
    if (!example.stops) {
      setBoxWidth(probe.current, width)
      setPointer(locate(probe.current, pointed, width, !comparing))
      return
    }
    const update = (settled: boolean) => {
      const found = locate(stage.current!, pointed, width, !comparing, scale)
      setPointer(found && { ...found, settled })
    }
    update(false)
    const later = setTimeout(update, 360, true)
    return () => clearTimeout(later)
  }, [comparing, example.stops, key, pointed, probe, scale, stageReady, width])

  // Bring a change below the fold into view, once per change.
  const targetTop = pointer?.from.y
  React.useEffect(() => {
    const node = example.kind === "card" ? scroller.current : view.current
    if (!node || !stage.current || targetTop === undefined || node.scrollHeight <= node.clientHeight) return
    const frame = node.getBoundingClientRect()
    // A card scrolls under the ruler, which stays put.
    const top = frame.top + (example.kind === "card" ? rulerHeight : 0)
    const y = stage.current.getBoundingClientRect().top + targetTop * scale
    if (y < top + 32 || y > frame.bottom - 72) {
      node.scrollBy({ behavior: reduced ? "instant" : "smooth", top: y - (top + frame.bottom) / 2 })
    }
    // Only when the change itself is new; following every pixel would fight the person scrolling.
  }, [pointer?.id, pointer?.settled, key])
  const [scrolled, setScrolled] = React.useState(0)

  // Scaling leaves the full height behind, so a scaled card gives back what it no longer fills.
  React.useLayoutEffect(() => {
    if (view.current && example.kind === "card") {
      view.current.style.height = scale === 1 ? "" : `${stage.current!.offsetHeight * scale}px`
    }
  })

  const markReady = React.useCallback(() => setStageReady(key), [key])
  const isCard = example.kind === "card"
  // Narrow examples still get a ruler long enough to hold the note and buttons under it.
  const rulerEnd = isCard || max < 768 ? Math.max(768, Math.ceil(max / 64) * 64) : max
  const benchWidth = Math.min(room, rulerEnd * scale)
  const offset = Math.max(0, Math.min((room - benchWidth) / 2, room - max * scale - (room >= 900 ? calloutRoom : 0)))
  const viewHeight = view.current?.clientHeight ?? 0
  const calloutY = pointer ? pointer.from.y * scale - scrolled : 0
  const inView = isCard || (calloutY > 0 && calloutY < viewHeight)
  const labelFits = room - offset - width * scale >= 150

  return (
    <main className="bp-bench" data-kind={example.kind}>
      <div className="bp-scroll" ref={scroller}>
        <div className="bp-room" ref={bench}>
          {room > 0 && (
            <div className="bp-column" style={{ marginInlineStart: offset, width: benchWidth }}>
              <div className="bp-options">
                <SegmentedControl
                  aria-label="Breakpoints"
                  density="compact"
                  onValueChange={(value) => { if (value) { halt(); setOn(value === "on") } }}
                  value={on ? "on" : "off"}
                >
                  <SegmentedControlItem value="on">Breakpoints on</SegmentedControlItem>
                  <SegmentedControlItem value="off">Off</SegmentedControlItem>
                </SegmentedControl>
                <Tally marks={marks} />
                <TabsRoot onValueChange={(value) => { halt(); onCopy(value as Copy) }} value={copy}>
                  <TabsList aria-label="Content" size="sm" variant="underline">
                    {copies.map((item) => <TabsTrigger key={item} value={item}>{copyNames[item]}</TabsTrigger>)}
                  </TabsList>
                </TabsRoot>
              </div>

              <div className="bp-sheet" style={{ "--edge": `${width * scale}px`, "--range": `${max * scale}px` } as React.CSSProperties}>
                <Ruler
                  activeId={shown?.id}
                  end={rulerEnd}
                  marks={marks}
                  max={max}
                  min={min}
                  onDrag={(px) => { halt(); setWidth(px) }}
                  onPick={(finding) => glideTo(finding.px)}
                  onStep={step}
                  scale={scale}
                  width={width}
                />
                <div className="bp-stage">
                  <div
                    className="bp-view"
                    onScroll={(event) => setScrolled(event.currentTarget.scrollTop)}
                    ref={view}
                    style={{ width: width * scale }}
                  >
                    <div
                      className="bp-box"
                      data-frozen={!on || undefined}
                      data-width-box
                      ref={stage}
                      style={{ "--w": `${width}px`, transform: scale === 1 ? undefined : `scale(${scale})` } as React.CSSProperties}
                    >
                      <div className="bp-freeze" style={{ "--full": `${example.max}px` } as React.CSSProperties}>
                        <Specimen copy={copy} example={example} frozen={!on} key={example.stops ? key : copy} onReady={markReady} />
                      </div>
                      {pointer && <Highlights pointer={pointer} />}
                    </div>
                  </div>
                  {pointer && inView && (
                    <Callout
                      kind={pointer.kind}
                      label={labelFits ? pointer.label : undefined}
                      note={pointer.note}
                      x={pointer.from.x * scale}
                      y={calloutY}
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="bp-dock">
        <div style={room > 0 ? { marginInlineStart: offset, width: benchWidth } : undefined}>
          <div className="bp-note" role="status" aria-live={playing ? "off" : "polite"}>
            {shown ? (
              <>
                <Marker kind={shown.kind} />
                <p>
                  <b>{shown.subject && <>“<bdi>{shown.subject}</bdi>” </>}{shown.title}</b>
                  {shown.breakpoint && <span>Breakpoint {shown.breakpoint}</span>}
                </p>
                <p>{shown.detail}{shown.also > 0 && ` · +${shown.also} more`}</p>
              </>
            ) : (
              <p>{result.done && !findings.length ? "Nothing changes at any width" : "Drag the handle to see what changes"}</p>
            )}
          </div>
          <div className="bp-actions">
            {shown && (
              <>
                <div className="bp-pager" role="group" aria-label="Changes">
                  <Button aria-label="Previous change" onClick={() => step(-1)} size="icon-sm" variant="ghost"><ChevronLeftIcon aria-hidden /></Button>
                  <span>{position + 1} / {findings.length}</span>
                  <Button aria-label="Next change" onClick={() => step(1)} size="icon-sm" variant="ghost"><ChevronRightIcon aria-hidden /></Button>
                </div>
                <CompareButton comparing={!!comparing} finding={shown} onCompare={compare} />
              </>
            )}
            <Button onClick={playing ? halt : play} size="sm" variant="secondary">
              {playing ? <PauseIcon aria-hidden data-icon="inline-start" /> : <PlayArrowIcon aria-hidden data-icon="inline-start" />}
              {playing ? "Pause" : "Play"}
            </Button>
          </div>
        </div>
      </footer>

      {/* The measuring copy: same example, same width, no transitions, never seen. */}
      <div aria-hidden className="bp-probe" inert>
        <div className="bp-box" data-frozen={!on || undefined} data-width-box>
          <div className="bp-freeze" style={{ "--full": `${example.max}px` } as React.CSSProperties}>
            <Specimen copy={copy} example={example} frozen={!on} key={key} onReady={start} />
          </div>
        </div>
      </div>
    </main>
  )
}

const tallyWords: Record<Finding["kind"], [one: string, many: string]> = {
  switch: ["layout change", "layout changes"], wrap: ["wrap", "wraps"], clip: ["cut", "cuts"], spill: ["overflow", "overflows"],
}

/** Counts what the edge has passed so far, and doubles as the key to the shapes on the ruler. */
function Tally({ marks }: { marks: Finding[] }) {
  return (
    <ul aria-label="Found so far" className="bp-tally">
      {(Object.keys(tallyWords) as Finding["kind"][]).map((kind) => {
        const count = marks.filter((mark) => mark.kind === kind).length
        return count > 0 && <li key={kind}><Marker kind={kind} />{count} {tallyWords[kind][count === 1 ? 0 : 1]}</li>
      })}
    </ul>
  )
}

function Highlights({ pointer }: { pointer: Pointer }) {
  return (
    <div aria-hidden className="bp-highlights" data-kind={pointer.kind}>
      {pointer.outlines.map((box, index) => <i key={index} style={box} />)}
      {pointer.boxes.map((box, index) => <b key={index} style={box} />)}
    </div>
  )
}

function Callout({ kind, label, note, x, y }: { kind: Finding["kind"]; label?: string; note: string; x: number; y: number }) {
  return (
    <div aria-hidden className="bp-callout" data-kind={kind} data-label={label ? "" : undefined} style={{ "--from": `${x}px`, top: y } as React.CSSProperties}>
      {label && <p key={label}><b>{label}</b><span>{note}</span></p>}
    </div>
  )
}

function CompareButton({ comparing, finding, onCompare }: {
  comparing: boolean
  finding: Finding
  onCompare: (finding: Finding | undefined) => void
}) {
  const press = () => onCompare(finding)
  const release = () => onCompare(undefined)
  return (
    <button
      aria-label={`Hold to compare ${finding.px} with ${finding.px + 1} pixels`}
      aria-pressed={comparing}
      className="bp-compare"
      onBlur={release}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); press() } }}
      onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") release() }}
      onLostPointerCapture={release}
      onPointerDown={(event) => { if (event.button === 0) { event.currentTarget.setPointerCapture(event.pointerId); press() } }}
      type="button"
    >
      <i>Hold to compare</i><i data-short>Compare</i>
      <span data-on={!comparing || undefined}>{finding.px}</span>
      <span data-on={comparing || undefined}>{finding.px + 1}</span>
    </button>
  )
}

export default function BreakpointsPage({ hash = "" }: { hash?: string }) {
  const { settings } = useAppearanceSettings()
  const [copy, setCopy] = React.useState<Copy>(settings.direction === "rtl" ? "arabic" : "default")
  const example = breakpointExamples.find((item) => item.id === hash.split("/")[1]) ?? breakpointExamples[0]
  const nav = React.useRef<HTMLElement>(null)
  useDocumentMode(settings.theme, "ltr", settings.brandTheme, settings.radiusMode, settings.englishFont, settings.arabicFont)
  React.useLayoutEffect(() => {
    document.title = `${example.name} · Breakpoint ruler — Banhaten`
    window.scrollTo({ behavior: "instant", top: 0 })
    nav.current?.querySelector("[aria-current]")?.scrollIntoView?.({ block: "nearest", inline: "center" })
  }, [example])

  return (
    <div className="bp" dir="ltr" lang="en">
      <header className="bp-header">
        <div>
          <a aria-label="Back to Banhaten Showcase" href="#showcase-all"><img alt="" height="28" src="/favicon.svg" width="28" /></a>
          <h1>Breakpoint ruler</h1>
        </div>
        <nav aria-label="Examples" ref={nav}>
          {breakpointExamples.map((item) => (
            <a aria-current={item === example ? "page" : undefined} href={`#breakpoint-ruler/${item.id}`} key={item.id}>{item.name}</a>
          ))}
        </nav>
      </header>
      <Bench copy={copy} example={example} key={example.id} onCopy={setCopy} />
    </div>
  )
}
