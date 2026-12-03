import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { NativeSelect } from "@/components/ui/native-select"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

// Form fields fill a block, grid or column container, so a sign-in card's fields line up with its
// full-width button. Where the container sizes to its content, inline-size containment makes the
// field count as its width token wide (320px, 256px for dates) instead of shrinking to its placeholder.
const cases = [
  ["Input", <Input aria-label="Email" key="input" />, "input-root", "--bh-input-width"],
  [
    "InputGroup",
    <InputGroup key="group">
      <InputGroupInput aria-label="Amount" />
    </InputGroup>,
    "input-group",
    "--bh-input-width",
  ],
  ["Textarea", <Textarea aria-label="Notes" key="textarea" />, "textarea-root", "--bh-textarea-width"],
  ["Select", <Select aria-label="Status" key="select" value="Paid" />, "select-root", "--bh-select-width"],
  ["NativeSelect", <NativeSelect aria-label="Country" key="native" />, "native-select-root", "--bh-select-width"],
  ["DatePicker", <DatePicker key="date" triggerProps={{ "aria-label": "Date" }} />, "date-picker", "--bh-date-picker-width"],
  ["DateRangePicker", <DateRangePicker key="range" triggerProps={{ "aria-label": "Dates" }} />, "date-range-picker", "--bh-date-picker-width"],
] as const

describe("form field width", () => {
  it.each(cases)("%s fills its container and keeps its token width where sized to content", (_name, element, slot, token) => {
    const { container } = render(element)
    const root = container.querySelector(`[data-slot="${slot}"]`)
    expect(root).not.toBeNull()
    const classes = root!.className.split(/\s+/)
    expect(classes.filter((name) => /^w-/.test(name))).toEqual([])
    expect(classes).toContain("min-w-0")
    expect(classes).toContain("[contain:inline-size]")
    expect(classes).toContain(`[contain-intrinsic-inline-size:var(${token})]`)
  })

  it("lets a width class fix a field", () => {
    const { container } = render(<Input aria-label="Search" className="w-44" />)
    expect(container.querySelector('[data-slot="input-root"]')!.className.split(/\s+/)).toContain("w-44")
  })
})
