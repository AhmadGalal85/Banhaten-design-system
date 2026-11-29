import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { KbdShortcut } from "@/components/ui/kbd"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { Tag } from "@/components/ui/tag"
import { Toggle } from "@/components/ui/toggle"
import { castPortrait } from "../lib/portraits"
import { after, Chapter, Control, Scene, useAutoplay } from "./kit"

export const zoomLevels = [1, 3, 6] as const
type Zoom = (typeof zoomLevels)[number]

type Detail = {
  id: string
  title: string
  note: string
  /** The point of the component that stays in the middle of the lens, as CSS lengths of its own box. */
  x: string
  y: string
  render: () => React.ReactNode
}

// Each subject is the library component itself, enlarged in place, not a drawing of it.
const details: Detail[] = [
  {
    id: "focus", title: "Focus ring", note: "Press Tab to reach it: a 1px line and a soft halo.", x: "0%", y: "0%",
    render: () => <Button variant="secondary">Save</Button>,
  },
  {
    id: "radio", title: "Radio dot", note: "The dot is an inset ring, so it stays centred at any screen scale.", x: "10px", y: "50%",
    render: () => (
      <RadioGroup aria-label="Delivery" defaultValue="standard">
        <RadioGroupItem value="standard" label="Standard" />
      </RadioGroup>
    ),
  },
  {
    id: "checkbox", title: "Checkbox tick", note: "The tick and its box, enlarged.", x: "10px", y: "50%",
    render: () => <CheckboxField defaultChecked label="Order updates" />,
  },
  {
    id: "toggle", title: "Toggle handle", note: "The handle and the shadow under it.", x: "70%", y: "50%",
    render: () => <Toggle defaultChecked aria-label="Wi-Fi" />,
  },
  {
    id: "status", title: "Avatar status", note: "The dot sits on the avatar's edge, with a ring around it.", x: "86%", y: "86%",
    render: () => (
      <Avatar size="lg">
        <AvatarImage src={castPortrait("Menna Hassan")} alt="Menna Hassan" />
        <AvatarFallback>M</AvatarFallback>
        <AvatarStatus status="available" />
      </Avatar>
    ),
  },
  {
    id: "kbd", title: "Keyboard keys", note: "One 20px key, with a command glyph drawn for it.", x: "50%", y: "50%",
    render: () => <KbdShortcut keys={["Mod", "K"]} platform="mac" />,
  },
  {
    id: "slider", title: "Slider thumb", note: "The thumb sits on elevation 03.", x: "50%", y: "50%",
    render: () => <Slider aria-label="Volume" defaultValue={[50]} className="w-[var(--bh-space-13xl-160)]" />,
  },
  {
    id: "badge", title: "Badge dot", note: "The status dot next to its label.", x: "12px", y: "50%",
    render: () => <Badge color="green" type="dot">Online</Badge>,
  },
  {
    id: "tag", title: "Tag close button", note: "The close button inside a tag.", x: "calc(100% - 12px)", y: "50%",
    render: () => <Tag showCloseButton closeLabel="Remove Design">Design</Tag>,
  },
]

function Lens({ detail, zoom }: { detail: Detail; zoom: Zoom }) {
  return (
    <li className="grid min-w-0 gap-[var(--bh-space-xl-12)]">
      <div
        data-slot="craft-lens"
        data-zoom={zoom}
        className="relative h-[var(--bh-space-15xl-224)] overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-raised)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)]"
      >
        <div className="absolute left-1/2 top-1/2 size-0">
          <div
            className="bh-craft-lens__subject w-max"
            style={{ transformOrigin: `${detail.x} ${detail.y}`, transform: `translate(calc(${detail.x} * -1), calc(${detail.y} * -1)) scale(${zoom})` }}
          >
            {detail.render()}
          </div>
        </div>
      </div>
      <div className="grid gap-[var(--bh-space-xxs-2)]">
        <h3 className="bh-text-body-md-semibold text-[var(--bh-content-default)]">{detail.title}</h3>
        <p className="bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">{detail.note}</p>
      </div>
    </li>
  )
}

export function DetailsChapter() {
  const [zoom, setZoom] = React.useState<Zoom>(6)
  const autoplay = useAutoplay(() => setZoom(after(zoomLevels, zoom)))

  return (
    <Chapter
      id="details"
      number="06"
      title="Details that hold at 600%"
      claim="Nine small parts, enlarged in place. They are the live components, so you can click, tab and toggle them while they are zoomed."
      autoplay={autoplay}
      controls={
        <Control label="Zoom">
          <SegmentedControl aria-label="Zoom" density="compact" value={String(zoom)} onValueChange={(value) => { const next = zoomLevels.find((item) => String(item) === value); if (next) setZoom(next) }}>
            {zoomLevels.map((item) => <SegmentedControlItem key={item} value={String(item)} className="tabular-nums">{`${item * 100}%`}</SegmentedControlItem>)}
          </SegmentedControl>
        </Control>
      }
    >
      <Scene>
        <ul aria-label="Details" className="grid gap-x-[var(--bh-space-5xl-24)] gap-y-[var(--bh-space-6xl-32)] sm:grid-cols-2 lg:grid-cols-3">
          {details.map((detail) => <Lens key={detail.id} detail={detail} zoom={zoom} />)}
        </ul>
      </Scene>
    </Chapter>
  )
}
