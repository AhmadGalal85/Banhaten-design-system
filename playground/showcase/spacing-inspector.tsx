import * as React from "react"
import {
  ArrowDownwardIcon,
  ArrowForwardIcon,
  LayersIcon,
  RestartAltIcon,
} from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Select, SelectMenuItem } from "@/components/ui/select"

import { measureSpacing, type XrayMark } from "@/craft/xray"
import { values } from "../../tokens/source/foundations/numbers.json"

const steps = Object.entries(values)
  .filter(([name, token]) => name.startsWith("space/") && token.value <= 24)
  .map(([name, token]) => ({ name: name.slice(6), size: token.value }))

type GroupSpacing = { x: number; y: number; gap: number }

function group(name: string, direction: "row" | "column", x: number, y: number, gap: number) {
  return { name, direction, x, y, gap }
}

// One rule per layout group. Repeated rows always share their spacing.
const defaults = {
  stack: group("Search stack", "column", 0, 0, 12),
  recent: group("Recent searches", "column", 16, 16, 8),
  heading: group("Heading", "row", 8, 0, 8),
  list: group("History list", "column", 0, 0, 4),
  row: group("Search row", "row", 8, 4, 12),
  label: group("Row label", "row", 0, 0, 10),
  bar: group("Search bar", "row", 12, 8, 8),
  field: group("Search field", "row", 0, 0, 8),
  tag: group("Search tag", "row", 10, 4, 6),
  tools: group("Filters", "row", 0, 0, 4),
  palette: group("Color filters", "row", 16, 12, 8),
}

type Group = keyof typeof defaults
type Spacing = Record<Group, GroupSpacing>

function space(size: number) {
  const step = steps.find(item => item.size === size)!
  return "var(--bh-space-" + step.name + ")"
}

function groupOf(element: Element) {
  return element.getAttribute("data-space-group") as Group | null
}

export function nearestGroup(element: Element) {
  const parent = element.closest("[data-space-group]")
  return parent && groupOf(parent)
}

type Frame = {
  id: Group
  parent: Group | null
  depth: number
  members: string[]
  boxes: DOMRect[]
  marks: XrayMark[][]
}

// Use the mounted hierarchy. Closing the panel, removing a tag or clearing
// history changes both the inspector and the measurement targets together.
function readFrames(root: HTMLElement) {
  const origin = root.getBoundingClientRect()
  const frames = new Map<Group, Frame>()
  for (const node of root.querySelectorAll<HTMLElement>("[data-space-group]")) {
    const id = groupOf(node)!
    const box = node.getBoundingClientRect()
    const parent = groupOf(node.parentElement!)
    if (!frames.has(id)) {
      const members = Array.from(node.children, child => {
        const childId = groupOf(child)
        return childId ? defaults[childId].name : child.getAttribute("data-part")!
      })
      frames.set(id, {
        id, parent, depth: parent ? frames.get(parent)!.depth + 1 : 0,
        members, boxes: [], marks: [],
      })
    }
    const frame = frames.get(id)!
    frame.boxes.push(new DOMRect(box.left - origin.left, box.top - origin.top, box.width, box.height))
    frame.marks.push(measureSpacing(root, [node]))
  }
  return Array.from(frames.values())
}

export function useSpacing(guides: boolean) {
  const root = React.useRef<HTMLDivElement>(null)
  const [spacing, setSpacing] = React.useState<Spacing>(defaults)
  const [selected, select] = React.useState<Group>("recent")
  const [hovered, hover] = React.useState<Group | null>(null)
  const [frames, setFrames] = React.useState<Frame[]>([])

  React.useLayoutEffect(() => {
    const node = root.current
    if (!node || !guides) return
    const measure = () => setFrames(readFrames(node))
    const resize = new ResizeObserver(measure)
    const track = () => {
      resize.disconnect()
      for (const part of node.querySelectorAll("[data-space-group], [data-part]")) resize.observe(part)
      measure()
    }
    const observer = new MutationObserver(track)
    observer.observe(node, { subtree: true, childList: true, attributes: true, attributeFilter: ["style", "dir"] })
    track()
    return () => { observer.disconnect(); resize.disconnect() }
  }, [guides])

  const active = frames.find(frame => frame.id === selected) ?? frames.find(frame => frame.id === "bar")
  function layout(id: Group) {
    const { x, y, gap } = spacing[id]
    return {
      "data-space-group": id,
      "data-selected": guides && active?.id === id ? "" : undefined,
      style: {
        display: "flex", flexDirection: defaults[id].direction,
        paddingInline: space(x), paddingBlock: space(y), gap: space(gap),
      } satisfies React.CSSProperties,
    }
  }

  return { root, layout, spacing, setSpacing, select, hover, hovered, active, frames }
}

type Inspector = ReturnType<typeof useSpacing>

function Band({ mark, label }: { mark: XrayMark; label: boolean }) {
  const { kind, left, top, width, height, value } = mark
  return (
    <span aria-hidden className="ss-band" data-kind={kind} style={{ left, top, width, height }}>
      {label && Math.max(width, height) >= 28 && <b>{value}</b>}
    </span>
  )
}

export function Guides({ inspector: { frames, active, hovered, select } }: { inspector: Inspector }) {
  const parent = hovered && hovered === active?.parent && frames.find(frame => frame.id === hovered)
  return (
    <div className="ss-guides" dir="ltr">
      {frames.filter(({ id }) => id === "recent" || id === "bar" || id === "palette").map(({ id, boxes: [box] }) => (
        <Button key={id} variant="link" inline linkStyle="neutral" className="ss-size" data-panel={id}
          aria-pressed={active?.id === id} onClick={() => select(id)}
          style={{ top: box.top + box.height / 2 }}>
          {defaults[id].name}
          <span>{Math.round(box.width)} × {Math.round(box.height)}</span>
        </Button>
      ))}
      {/* Label the shared rule once so adjacent row labels never collide. */}
      {active?.marks.map((marks, row) => marks.map((mark, i) => (
        <Band key={row + "-" + i} mark={mark} label={row === 0 && !parent} />
      )))}
      {parent && parent.marks.map((marks, row) => marks.map((mark, i) => mark.kind === "gap" && (
        <Band key={"outer" + row + "-" + i} mark={mark} label={row === 0} />
      )))}
      {frames.filter(({ id }) => id === active?.id || id === hovered).map(({ id, boxes }) =>
        boxes.map(({ left, top, width, height }, i) => (
          <div key={id + i} aria-hidden className="ss-box" data-active={id === active?.id}
            style={{ left, top, width, height }} />
        ))
      )}
    </div>
  )
}

function Flow({ id }: { id: Group }) {
  return defaults[id].direction === "column" ? <ArrowDownwardIcon aria-hidden /> : <ArrowForwardIcon aria-hidden />
}

const fields = [
  ["x", "Padding X"], ["y", "Padding Y"], ["gap", "Gap"],
] as const

export function InspectorPanel({ inspector, rtl }: { inspector: Inspector; rtl: boolean }) {
  const { active, frames, hovered, hover, select, spacing, setSpacing } = inspector
  if (!active) return null
  const { id, members, boxes } = active
  const parent = frames.find(frame => frame.id === active.parent)
  const column = defaults[id].direction === "column"
  const repeated = members.length > 1 && new Set(members).size === 1
  return (
    <aside className="ss-inspector" aria-label="Spacing inspector">
      <section>
        <div className="ss-section-title">
          <LayersIcon aria-hidden /><h2>Groups</h2>
          <div className="ss-picker">
            <Select aria-label="Inspect group" size="sm" hasLabel={false} hasHelperText={false} selectValue={id}
              onValueChange={next => select(next as Group)}>
              {frames.map(frame => (
                <SelectMenuItem key={frame.id} value={frame.id}
                  label={"– ".repeat(frame.depth) + defaults[frame.id].name + (frame.boxes.length > 1 ? " ×" + frame.boxes.length : "")} />
              ))}
            </Select>
          </div>
          <Button variant="ghost" size="icon-xs" className="ss-reset" title="Reset all spacing" aria-label="Reset all spacing"
            onClick={() => setSpacing(defaults)} disabled={spacing === defaults}>
            <RestartAltIcon aria-hidden />
          </Button>
        </div>
        <div className="ss-tree" onPointerLeave={() => hover(null)}>
          {frames.map(frame => (
            <Button variant="ghost" size="sm" key={frame.id} aria-pressed={frame === active}
              data-hover={hovered === frame.id} onPointerEnter={() => hover(frame.id)}
              onClick={() => select(frame.id)} style={{ paddingLeft: 10 + frame.depth * 17 }}>
              {frame.depth > 0 && <span className="ss-branch" aria-hidden />}
              <Flow id={frame.id} />{defaults[frame.id].name}
              {frame.boxes.length > 1 && <small>×{frame.boxes.length}</small>}
            </Button>
          ))}
        </div>
      </section>
      <section className="ss-layout">
        <div className="ss-section-title">
          <h2>{defaults[id].name}</h2>
          <small>{Math.round(boxes[0].width)} × {Math.round(boxes[0].height)}</small>
        </div>
        <div className="ss-members" dir={rtl && !column ? "rtl" : "ltr"}>
          {repeated ? <span>{members[0]} ×{members.length}</span> : members.map((member, i) => (
            <React.Fragment key={i}>
              {i > 0 && <Flow id={id} />}
              <span>{member}</span>
            </React.Fragment>
          ))}
        </div>
        <div className="ss-fields">
          {fields.map(([key, title]) => {
            const size = spacing[id][key]
            const single = key === "gap" && members.length < 2
            // Inner controls use the smaller steps on the spacing scale.
            const max = ["tools", "tag", "field", "row", "heading", "label", "list"].includes(id) ? 12 : 24
            return (
              <div key={key} className="ss-field" data-kind={key === "gap" ? "gap" : "padding"}>
                <i aria-hidden />{title}
                <div className="ss-value">
                  <Select aria-label={title} size="sm" hasLabel={false} hasHelperText={false} placeholder="No gap"
                    triggerProps={{ disabled: single }} selectValue={single ? "" : String(size)}
                    onValueChange={next => setSpacing({ ...spacing, [id]: { ...spacing[id], [key]: Number(next) } })}>
                    {steps.filter(step => step.size <= max).map(step =>
                      <SelectMenuItem key={step.name} value={String(step.size)} label={step.size + " px · " + step.name.split("-")[0]} />
                    )}
                  </Select>
                </div>
              </div>
            )
          })}
        </div>
        {members.length < 2 && <p>A gap needs at least two items.</p>}
        {boxes.length > 1 && <p>Changes apply to all {boxes.length} rows.</p>}
        {parent && parent.members.length > 1 && (
          <div className="ss-parent"><Button variant="ghost" size="sm" onClick={() => select(parent.id)}
            onPointerEnter={() => hover(parent.id)} onPointerLeave={() => hover(null)}
            onFocus={() => hover(parent.id)} onBlur={() => hover(null)}>
            <span>Parent gap</span><span>{defaults[parent.id].name} · {spacing[parent.id].gap} px</span>
            <ArrowForwardIcon aria-hidden />
          </Button></div>
        )}
      </section>
    </aside>
  )
}
