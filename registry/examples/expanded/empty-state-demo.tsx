import { InboxIcon, PlusIcon, SearchIcon } from "lucide-react"

import {
  EmptyState,
  type EmptyStateAction,
} from "@/components/ui/expanded/EmptyState"

const searchActions: EmptyStateAction[] = [
  { label: "Reset filters", variant: "secondary" },
  { label: "Create item" },
]

const inboxActions: EmptyStateAction[] = [
  {
    icon: <PlusIcon data-icon="inline-start" />,
    label: "Add record",
  },
]

export function EmptyStateDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <EmptyState
        actions={searchActions}
        description="Try adjusting your search or filters"
        icon={<SearchIcon />}
        title="No results found"
      />
      <EmptyState
        actions={inboxActions}
        align="start"
        description="Create a record to start tracking this workflow."
        icon={<InboxIcon />}
        size="compact"
        title="Nothing here yet"
      />
    </div>
  )
}
