import { Tabs } from "@/components/ui/expanded/Tabs"

export function TabsDemo() {
  return (
    <div className="grid gap-6">
      <Tabs />
      <Tabs variant="segment" />
      <Tabs variant="rounded" />
    </div>
  )
}
