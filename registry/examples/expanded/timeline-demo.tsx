import { Timeline, type TimelineStep } from "@/components/ui/expanded/Timeline"

// An online order, from checkout to the front door.
const orderSteps = [
  { caption: "Paid EGP 450", date: "14 Nov 2026", label: "Order placed" },
  { caption: "Ready at 16:00", date: "14 Nov 2026", label: "Packed" },
  { caption: "Left the Banha warehouse", date: "15 Nov 2026", label: "Shipped" },
  { caption: "Arrived in your city", date: "16 Nov 2026", label: "At local hub" },
  { caption: "With the driver", date: "16 Nov 2026", label: "Out for delivery" },
  { caption: "Left at the door", date: "16 Nov 2026", label: "Delivered" },
]

const timelineSteps: TimelineStep[] = orderSteps.map((step, index) => ({
  ...step,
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
