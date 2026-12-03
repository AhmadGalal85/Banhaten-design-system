import * as React from "react"
import {
  Add as AddIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { ToggleField } from "@/components/ui/toggle"
import { after, Chapter, Control, Readout, Scene, stageClass, useAutoplay } from "./kit"

export const controlSizes = ["sm", "md", "lg"] as const
type ControlSize = (typeof controlSizes)[number]

const cities = [
  { value: "banha", label: "Banha" },
  { value: "cairo", label: "Cairo" },
  { value: "tanta", label: "Tanta" },
]

/** Segmented Control names the same three heights by density; its size prop is ignored while density is set. */
const densityOf = { sm: "compact", md: "default", lg: "comfortable" } as const

type Measured = { name: string; height: number }

/** True when every control in the row rendered at the same height. */
export function sameHeight(measured: Measured[]) {
  return measured.length > 0 && measured.every((item) => Math.abs(item.height - measured[0].height) < 0.5)
}

export function ControlsChapter() {
  const [size, setSize] = React.useState<ControlSize>("md")
  const [guides, setGuides] = React.useState(true)
  const [city, setCity] = React.useState("banha")
  const [view, setView] = React.useState("week")
  const [measured, setMeasured] = React.useState<Measured[]>([])
  const row = React.useRef<HTMLDivElement>(null)

  const autoplay = useAutoplay(() => setSize(after(controlSizes, size)))

  // Heights come from the rendered controls, not from the size name.
  React.useLayoutEffect(() => {
    const root = row.current
    if (!root) return
    const measure = () => setMeasured(
      Array.from(root.querySelectorAll<HTMLElement>("[data-craft-control]")).map((element) => ({
        name: element.dataset.craftControl ?? "",
        height: Math.round(element.getBoundingClientRect().height * 10) / 10,
      }))
    )
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [size])

  const aligned = sameHeight(measured)

  return (
    <Chapter
      id="controls"
      number="03"
      title="One row, every control"
      claim="Buttons, inputs, selects and segmented controls share one size scale. Change the size once and the whole row moves together, on the same two lines."
      autoplay={autoplay}
      controls={
        <>
          <Control label="Size">
            <SegmentedControl aria-label="Control size" density="compact" value={size} onValueChange={(value) => { const next = controlSizes.find((item) => item === value); if (next) setSize(next) }}>
              {controlSizes.map((item) => <SegmentedControlItem key={item} value={item}>{item}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <ToggleField size="sm" checked={guides} onCheckedChange={setGuides} label="Guides" />
        </>
      }
    >
      <Scene className={stageClass}>
        <div
          ref={row}
          data-slot="craft-controls-row"
          data-guides={guides ? "" : undefined}
          className="bh-craft-row relative flex flex-wrap items-center justify-center gap-[var(--bh-space-xl-12)] py-[var(--bh-space-6xl-32)]"
          style={{ ["--bh-craft-row-height" as string]: `var(--bh-button-${size}-height)` }}
        >
          <div data-craft-control="Button" className="flex">
            <Button size={size}>Save changes</Button>
          </div>
          <div data-craft-control="Button with icon" className="flex">
            <Button size={size} variant="secondary"><AddIcon aria-hidden="true" data-icon="inline-start" />Invite</Button>
          </div>
          <div data-craft-control="Icon button" className="flex">
            <Button size={`icon-${size}`} variant="outline" aria-label="Filters"><TuneIcon aria-hidden="true" /></Button>
          </div>
          <div data-craft-control="Input" className="flex">
            <Input aria-label="Email" placeholder="name@banhalabs.com" size={size} className="[--bh-input-width:var(--bh-space-15xl-224)]" />
          </div>
          <div data-craft-control="Select" className="flex">
            <Select
              aria-label="City"
              className="w-[var(--bh-space-13xl-160)]"
              size={size}
              selectValue={city}
              value={cities.find((item) => item.value === city)?.label}
              onValueChange={setCity}
            >
              {cities.map((item) => <SelectMenuItem key={item.value} label={item.label} value={item.value} />)}
            </Select>
          </div>
          <div data-craft-control="Segmented control" className="flex">
            <SegmentedControl aria-label="Calendar view" density={densityOf[size]} value={view} onValueChange={(value) => { if (typeof value === "string" && value) setView(value) }}>
              <SegmentedControlItem value="day">Day</SegmentedControlItem>
              <SegmentedControlItem value="week">Week</SegmentedControlItem>
              <SegmentedControlItem value="month">Month</SegmentedControlItem>
            </SegmentedControl>
          </div>
        </div>
      </Scene>
      <Readout>
        <Badge color={aligned ? "green" : "amber"} type="dot">
          {aligned ? `All ${measured.length} controls are ${measured[0].height}px tall` : "Heights differ"}
        </Badge>
        <ul aria-label="Measured heights" className="flex flex-wrap gap-x-[var(--bh-space-3xl-16)] gap-y-[var(--bh-space-xs-4)]">
          {measured.map((item) => (
            <li key={item.name} className="tabular-nums">{item.name} <span className="text-[var(--bh-content-default)]">{item.height}</span></li>
          ))}
        </ul>
      </Readout>
    </Chapter>
  )
}
