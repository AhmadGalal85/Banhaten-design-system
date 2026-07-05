import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="w-full max-w-md rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <CollapsibleTrigger>Workspace details</CollapsibleTrigger>
      <CollapsibleContent>
        Billing, members, and audit controls are grouped in this section.
      </CollapsibleContent>
    </Collapsible>
  )
}
