import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { DatePicker } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { Select } from "@/components/ui/select"
import { ToolbarSearch } from "@/components/ui/toolbar"

const densities = ["compact", "default", "comfortable"] as const

export function ControlDensityContractDemo() {
  return (
    <div
      id="control-density-contract"
      className="grid w-full min-w-0 gap-[var(--bh-space-3xl-16)]"
    >
      {densities.map((density) => (
        <CardSurface
          key={density}
          data-control-density-row={density}
          size="comfortable"
          className="w-full gap-[var(--bh-space-md-8)] p-[var(--bh-space-xl-12)]"
        >
          <p className="font-mono text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] uppercase text-[var(--bh-content-subtle)]">
            {density}
          </p>
          <div className="flex min-w-0 flex-wrap items-center gap-[var(--bh-space-xl-12)]">
            <Input
              className="w-[var(--bh-space-18xl-320)]"
              density={density}
              hasHelperText={false}
              hasLabel={false}
              placeholder="Input"
            />
            <Select
              aria-label={`${density} density select`}
              className="w-[var(--bh-space-18xl-320)]"
              density={density}
              value="Select"
            />
            <DatePicker
              className="w-[var(--bh-width-3xs-256)]"
              density={density}
              placeholder="Date"
              triggerProps={{ "aria-label": `${density} date` }}
            />
            <Button density={density}>Button</Button>
            <SegmentedControl
              aria-label={`${density} view`}
              defaultValue="grid"
              density={density}
            >
              <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
              <SegmentedControlItem value="list">List</SegmentedControlItem>
            </SegmentedControl>
            <ToolbarSearch
              aria-label={`${density} search`}
              density={density}
              placeholder="Search"
              width="compact"
            />
          </div>
        </CardSurface>
      ))}
    </div>
  )
}
