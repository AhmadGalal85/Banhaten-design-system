import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <CollapsibleTrigger>Trip details</CollapsibleTrigger>
      <CollapsibleContent>
        Train to Cairo at 8:10 AM, coach 3, seat 14. Arrives 8:55.
      </CollapsibleContent>
    </Collapsible>
  )
}
