import * as React from "react"

import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DeliveryCard, LeaveRequestCard, TicketCard, TripCard } from "../landing/ShowcaseCards"
import { after, Chapter, Control, Scene, stageClass, useAutoplay } from "./kit"

const subjects = [
  { id: "leave", label: "Leave request", Card: LeaveRequestCard },
  { id: "ticket", label: "Ticket", Card: TicketCard },
  { id: "trip", label: "Team day", Card: TripCard },
  { id: "delivery", label: "Delivery", Card: DeliveryCard },
] as const
type Subject = (typeof subjects)[number]["id"]
const subjectIds = subjects.map((item) => item.id)

export function MirrorChapter() {
  const [subject, setSubject] = React.useState<Subject>("leave")
  const autoplay = useAutoplay(() => setSubject(after(subjectIds, subject)))
  const { Card } = subjects.find((item) => item.id === subject)!

  return (
    <Chapter
      id="mirror"
      number="05"
      title="Arabic is not an afterthought"
      claim="The same card, rendered twice from one component: English left to right, Arabic right to left. Layout, alignment and type follow the reading direction."
      autoplay={autoplay}
      controls={
        <Control label="Card">
          <SegmentedControl aria-label="Card to mirror" density="compact" value={subject} onValueChange={(value) => { const next = subjects.find((item) => item.id === value); if (next) setSubject(next.id) }}>
            {subjects.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
          </SegmentedControl>
        </Control>
      }
    >
      <div data-slot="craft-mirror-stage" className={`${stageClass} bh-craft-mirror grid items-start gap-[var(--bh-space-6xl-32)] md:grid-cols-2`}>
        <Scene direction="ltr" data-slot="craft-mirror-side" className="grid justify-items-center gap-[var(--bh-space-xl-12)]">
          <span dir="ltr" className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">English · left to right</span>
          <div className="w-full max-w-[400px]"><Card key={`${subject}-en`} /></div>
        </Scene>
        <Scene direction="rtl" data-slot="craft-mirror-side" className="grid justify-items-center gap-[var(--bh-space-xl-12)]">
          <span dir="ltr" lang="en" className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Arabic · right to left</span>
          <div className="w-full max-w-[400px]"><Card key={`${subject}-ar`} /></div>
        </Scene>
      </div>
    </Chapter>
  )
}
