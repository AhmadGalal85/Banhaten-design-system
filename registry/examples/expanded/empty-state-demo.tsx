import {
  Add as AddIcon,
  Inbox as InboxIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  EmptyState,
  type EmptyStateAction,
} from "@/components/ui/expanded/EmptyState"

const searchActions: EmptyStateAction[] = [
  { label: "Clear search", variant: "secondary" },
  { label: "Contact support" },
]

const inboxActions: EmptyStateAction[] = [
  {
    icon: <AddIcon data-icon="inline-start" />,
    label: "New request",
  },
]

export function EmptyStateDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <EmptyState
        actions={searchActions}
        description="Check the tracking number or try another one."
        icon={<SearchIcon />}
        title="No results for “NS-4821”"
      />
      <EmptyState
        actions={inboxActions}
        align="start"
        description="Leave requests you send to Laila show up here."
        icon={<InboxIcon />}
        size="compact"
        title="No requests yet"
      />
    </div>
  )
}
