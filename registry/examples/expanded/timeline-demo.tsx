import { Timeline, type TimelineStep } from "@/components/ui/expanded/Timeline"

// A morning train from Banha to Ramses station in Cairo.
const tripStops = [
  { caption: "Coach 3, seat 42", date: "15 Nov 2026", label: "Ticket booked" },
  { caption: "Left at 07:40", date: "16 Nov 2026", label: "Banha" },
  { caption: "07:55, on time", date: "16 Nov 2026", label: "Toukh" },
  { caption: "08:14, 2 min late", date: "16 Nov 2026", label: "Qalyub" },
  { caption: "08:26, 2 min late", date: "16 Nov 2026", label: "Shubra El-Kheima" },
  { caption: "Arrived at 08:37", date: "16 Nov 2026", label: "Ramses" },
]

const timelineSteps: TimelineStep[] = tripStops.map((stop, index) => ({
  ...stop,
  id: `timeline-demo-${index}`,
  state: "finished",
}))

export function TimelineDemo() {
  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      <Timeline ariaLabel="Timeline" steps={timelineSteps} />
      <Timeline ariaLabel="Timeline" orientation="horizontal" steps={timelineSteps} />
    </div>
  )
}
