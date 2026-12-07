import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Radio } from "@/components/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Scrubber, Slider, SteppedSlider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"

export type MemberValue = boolean | number | string

export type Member = {
  /** The component's name in the library. */
  component: string
  /** The values the control plays through before it changes shape. */
  frames: MemberValue[]
  id: string
  /** The moving part: a thumb or the selected item. Controls without one fold it into the shell. */
  key?: string
  keyLabel?: string
  name: string
  render: (value: MemberValue, onChange: (value: MemberValue) => void) => React.ReactNode
  /** The surface the control sits on: a track, a box or a field. */
  shell: string
  shellLabel: string
  /** The value shown in the family line. */
  still: MemberValue
  /** Fixed width for controls that fill their container. */
  width?: number
}

const ranges = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
]

/** Eight controls, in the order they turn into each other. Every one is the library component. */
export const family: Member[] = [
  {
    component: "Checkbox",
    frames: [false, true],
    id: "checkbox",
    name: "Checkbox",
    render: (value, onChange) => (
      <Checkbox aria-label="Selected" checked={value === true} onCheckedChange={(checked) => onChange(checked === true)} />
    ),
    shell: "[data-slot='checkbox-control']",
    shellLabel: "Box",
    still: true,
  },
  {
    component: "Toggle",
    frames: [true, false],
    id: "toggle",
    key: "[data-slot='toggle-thumb']",
    keyLabel: "Handle",
    name: "Toggle",
    render: (value, onChange) => (
      <Toggle aria-label="Enabled" checked={value === true} onCheckedChange={(checked) => onChange(checked)} />
    ),
    shell: "[data-slot='toggle']",
    shellLabel: "Track",
    still: true,
  },
  {
    component: "Input",
    frames: [2, 3, 4],
    id: "quantity",
    key: "[data-slot='input-stepper-button']:last-of-type",
    keyLabel: "Stepper",
    name: "Quantity",
    render: (value, onChange) => (
      <Input
        aria-label="Quantity"
        kind="quantity"
        max={9}
        min={0}
        onChange={(event) => onChange(Number(event.currentTarget.value) || 0)}
        quantityLabel="Quantity"
        step={1}
        value={String(value)}
      />
    ),
    shell: "[data-slot='input-surface']",
    shellLabel: "Field",
    still: 2,
    width: 136,
  },
  {
    component: "SegmentedControl",
    frames: ["day", "week", "month"],
    id: "segmented",
    key: "[aria-pressed='true']",
    keyLabel: "Selected",
    name: "Segmented control",
    render: (value, onChange) => (
      <SegmentedControl
        aria-label="Range"
        onValueChange={(next) => { if (typeof next === "string" && next) onChange(next) }}
        value={String(value)}
      >
        {ranges.map((range) => <SegmentedControlItem key={range.value} value={range.value}>{range.label}</SegmentedControlItem>)}
      </SegmentedControl>
    ),
    shell: "[data-slot='segmented-control'], [data-slot='toggle-group']",
    shellLabel: "Track",
    still: "week",
  },
  {
    component: "SteppedSlider",
    frames: [2, 3, 4],
    id: "stepped",
    key: "[data-slot='stepped-slider-thumb']",
    keyLabel: "Thumb",
    name: "Stepped slider",
    render: (value, onChange) => (
      <SteppedSlider
        aria-label="Effort"
        endLabel="High"
        onValueChange={(step) => onChange(step)}
        showGrip
        startLabel="Low"
        steps={5}
        value={Number(value)}
      />
    ),
    shell: "[data-slot='stepped-slider-track']",
    shellLabel: "Track",
    still: 3,
    width: 256,
  },
  {
    component: "Scrubber",
    frames: [30, 55, 80],
    id: "scrubber",
    key: "[data-slot='scrubber-indicator']",
    keyLabel: "Fill",
    name: "Scrubber",
    render: (value, onChange) => (
      <Scrubber aria-label="Volume" label="Volume" onValueChange={(next) => onChange(next)} tone="brand" value={Number(value)} />
    ),
    shell: "[data-slot='scrubber-track']",
    shellLabel: "Track",
    still: 55,
    width: 256,
  },
  {
    component: "Slider",
    frames: [80, 50, 20],
    id: "slider",
    key: "[data-slot='slider-thumb']",
    keyLabel: "Thumb",
    name: "Slider",
    render: (value, onChange) => (
      <Slider aria-label="Amount" onValueChange={([next]) => onChange(next)} value={[Number(value)]} />
    ),
    shell: "[data-slot='slider-track']",
    shellLabel: "Track",
    still: 50,
    width: 256,
  },
  {
    component: "Radio",
    frames: [false, true],
    id: "radio",
    name: "Radio",
    render: (value, onChange) => (
      <Radio aria-label="Chosen" checked={value === true} onChange={() => onChange(true)} />
    ),
    shell: "[data-slot='radio-control']",
    shellLabel: "Ring",
    still: true,
  },
]

export const firstValues = () => Object.fromEntries(family.map((member) => [member.id, member.frames[0]])) as Record<string, MemberValue>
