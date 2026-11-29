import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { ToggleField } from "@/components/ui/toggle"
import { Demo as BookingDemo } from "../app/demos/entries/booking"
import { meta as bookingMeta } from "../app/demos/entries/booking.meta"
import { Demo as PreferencesDemo } from "../app/demos/entries/preferences"
import { meta as preferencesMeta } from "../app/demos/entries/preferences.meta"
import { Demo as SupportChatDemo } from "../app/demos/entries/support-chat"
import { meta as supportChatMeta } from "../app/demos/entries/support-chat.meta"
import { Demo as TableDemo } from "../app/demos/entries/table"
import { meta as tableMeta } from "../app/demos/entries/table.meta"
import { after, Chapter, Control, Readout, Scene, stageClass, useAutoplay } from "./kit"

const screens = [
  { id: "booking", label: "Booking form", Demo: BookingDemo, meta: bookingMeta },
  { id: "table", label: "Team table", Demo: TableDemo, meta: tableMeta },
  { id: "preferences", label: "Preferences", Demo: PreferencesDemo, meta: preferencesMeta },
  { id: "chat", label: "Support chat", Demo: SupportChatDemo, meta: supportChatMeta },
] as const
type ScreenId = (typeof screens)[number]["id"]
const screenIds = screens.map((item) => item.id)

/** Library component ids, longest first, so "segmented-control-item" finds "segmented-control" before "segmented". */
const componentIds = Object.keys(import.meta.glob("../../../registry/components/*.tsx"))
  .map((path) => path.split("/").pop()!.replace(".tsx", ""))
  .sort((a, b) => b.length - a.length)

// Slots whose name does not start with their component's file name.
const slotOwners: Record<string, string> = {
  field: "field", fieldset: "field", legend: "field",
  "radio-field": "radio-group", "radio-control": "radio-group",
  "table-cell": "table-elements", "table-header-cell": "table-elements", table: "table-elements",
}

/** The library component a `data-slot` belongs to, or null when it is not a library part. */
export function componentOf(slot: string, ids: string[] = componentIds) {
  if (slot.startsWith("craft-")) return null
  const owned = Object.keys(slotOwners).find((prefix) => slot === prefix || slot.startsWith(`${prefix}-`))
  if (owned && ids.includes(slotOwners[owned])) return slotOwners[owned]
  return ids.find((id) => slot === id || slot.startsWith(`${id}-`)) ?? null
}

/** "segmented-control" reads as "Segmented control". */
export function componentName(id: string) {
  const words = id.replace(/-elements$/, "").replaceAll("-", " ")
  return words.charAt(0).toUpperCase() + words.slice(1)
}

type Hovered = { slot: string; component: string | null; left: number; top: number; width: number; height: number }

export function PartsChapter() {
  const [screen, setScreen] = React.useState<ScreenId>("booking")
  const [outline, setOutline] = React.useState(false)
  const [hovered, setHovered] = React.useState<Hovered | null>(null)
  const [parts, setParts] = React.useState(0)
  const frame = React.useRef<HTMLDivElement>(null)

  const autoplay = useAutoplay(() => {
    if (outline) setScreen(after(screenIds, screen))
    setOutline(!outline)
  })

  // Count the named library parts the screen actually rendered.
  React.useLayoutEffect(() => {
    const root = frame.current
    if (!root) return
    const count = () => setParts(
      Array.from(root.querySelectorAll<HTMLElement>("[data-slot]")).filter((element) => componentOf(element.dataset.slot ?? "")).length
    )
    count()
    const observer = new MutationObserver(count)
    observer.observe(root, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [screen])

  function point(target: EventTarget | null) {
    const root = frame.current
    // The nearest named library part; the frame itself and layout wrappers are not parts.
    let part = target instanceof Element ? target.closest<HTMLElement>("[data-slot]") : null
    while (part && root?.contains(part) && part !== root && !componentOf(part.dataset.slot ?? "")) {
      part = part.parentElement?.closest<HTMLElement>("[data-slot]") ?? null
    }
    if (!root || !part || part === root || !root.contains(part) || part.closest("[data-craft-ignore]")) return setHovered(null)
    const origin = root.getBoundingClientRect()
    const rect = part.getBoundingClientRect()
    const slot = part.dataset.slot ?? ""
    setHovered({ slot, component: componentOf(slot), left: rect.left - origin.left, top: rect.top - origin.top, width: rect.width, height: rect.height })
  }

  const { Demo, meta } = screens.find((item) => item.id === screen)!

  return (
    <Chapter
      id="parts"
      number="07"
      title="Real screens, only library parts"
      claim="Each screen below is assembled from library components. Point at anything to see which part it is, or outline every named part at once."
      autoplay={autoplay}
      controls={
        <>
          <Control label="Screen">
            <SegmentedControl aria-label="Screen" density="compact" value={screen} onValueChange={(value) => { const next = screens.find((item) => item.id === value); if (next) { setScreen(next.id); setHovered(null) } }}>
              {screens.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <ToggleField size="sm" checked={outline} onCheckedChange={setOutline} label="Outline every part" />
        </>
      }
    >
      <Scene className={stageClass}>
        <div
          ref={frame}
          data-slot="craft-parts-frame"
          data-outline={outline ? "" : undefined}
          className="bh-craft-parts relative flex min-h-[var(--bh-space-19xl-384)] items-center justify-center"
          onPointerMove={(event) => point(event.target)}
          onPointerLeave={() => setHovered(null)}
          onFocus={(event) => point(event.target)}
          onBlur={() => setHovered(null)}
        >
          <Demo key={screen} direction="ltr" />
          {hovered ? (
            <div data-craft-ignore="" aria-hidden="true" className="bh-craft-parts__box" style={{ left: hovered.left, top: hovered.top, width: hovered.width, height: hovered.height }}>
              <span>{hovered.component ? `${componentName(hovered.component)} · ` : ""}{hovered.slot}</span>
            </div>
          ) : null}
        </div>
      </Scene>
      <Readout>
        <span>{meta.title} · {meta.components.length} components, {parts} named parts on screen:</span>
        <ul aria-label="Components in this screen" className="flex flex-wrap gap-[var(--bh-space-sm-6)]">
          {meta.components.map((name) => (
            <li key={name}><Badge color="neutral" badgeStyle="outline">{name}</Badge></li>
          ))}
        </ul>
      </Readout>
    </Chapter>
  )
}
