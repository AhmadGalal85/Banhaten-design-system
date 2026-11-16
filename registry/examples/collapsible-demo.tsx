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
        Banha to Ramses on the 8:10 express, coach 3, seat 14. Arrives 8:55.
      </CollapsibleContent>
    </Collapsible>
  )
}
