import { Tabs } from "@/components/ui/tabs"

const tabItems = ["Departures", "Arrivals", "Tickets", "Delays", "Saved"]

export function TabsDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <Tabs ariaLabel="Tabs" items={tabItems} />
      <Tabs ariaLabel="Tabs" items={tabItems} variant="segment" />
      <Tabs ariaLabel="Tabs" items={tabItems} variant="rounded" />
    </div>
  )
}
