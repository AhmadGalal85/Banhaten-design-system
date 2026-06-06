import { CommandBar } from "@/components/ui/expanded/CommandBar"

export function CommandBarDemo() {
  return (
    <div className="grid gap-6">
      <CommandBar />
      <CommandBar type="results" />
    </div>
  )
}
