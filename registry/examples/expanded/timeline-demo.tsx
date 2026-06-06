import { Timeline } from "@/components/ui/expanded/Timeline"

export function TimelineDemo() {
  return (
    <div className="grid gap-8">
      <Timeline />
      <Timeline orientation="horizontal" />
    </div>
  )
}
