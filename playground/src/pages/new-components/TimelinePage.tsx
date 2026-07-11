import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Timeline,
  type TimelineItemState,
  type TimelineOrientation,
  type TimelineVariant,
} from "@/banban-components/Timeline"
import { TimelineShowcase } from "@/banban-components/TimelineShowcase"
import {
  PropertySection,
  SectionHeader,
} from "../../playground/shared"
import { MatrixFrame } from "./shared"

const timelineOrientations: TimelineOrientation[] = ["vertical", "horizontal"]
const timelineVariants: TimelineVariant[] = ["default", "icon"]
const timelineStates: TimelineItemState[] = ["finished", "active", "inactive"]

export default function TimelinePage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
      <section>
        <SectionHeader
          title="Timeline Matrix"
          description="Vertical and horizontal timeline matrices with dates, captions, active states, finished states, and item variants."
        />
        <div className="mt-5">
          <MatrixFrame label="Timeline matrix">
            <TimelineShowcase />
          </MatrixFrame>
        </div>
      </section>
    </div>
  )
}
