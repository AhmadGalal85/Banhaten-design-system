import { FileSearchIcon, InboxIcon, PlusIcon, SearchIcon } from "lucide-react"

import {
  EmptyState,
  type EmptyStateAction,
} from "@/banban-components/EmptyState"
import { SectionHeader } from "../../playground/shared"
import { DemoCard } from "./shared"

const searchActions: EmptyStateAction[] = [
  { label: "Button", variant: "secondary" },
  { label: "Button" },
]

const createActions: EmptyStateAction[] = [
  {
    icon: <PlusIcon data-icon="inline-start" />,
    label: "Create item",
  },
]

const rtlActions: EmptyStateAction[] = [
  { label: "\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0636\u0628\u0637", variant: "secondary" },
  { label: "\u0625\u0636\u0627\u0641\u0629" },
]
const rtlDescription =
  "\u062c\u0631\u0628 \u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u0628\u062d\u062b \u0623\u0648 \u0627\u0644\u0641\u0644\u0627\u062a\u0631"
const rtlTitle =
  "\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c"

export default function EmptyStatePage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <section>
        <SectionHeader
          title="Empty State Matrix"
          description="Reusable empty/result states with tokenized icon halos, 17px semibold titles, 15px regular descriptions, Button actions, and RTL-safe copy."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <DemoCard title="Default with actions">
            <div className="grid min-h-[var(--bh-space-18xl-320)] place-items-center">
              <EmptyState
                actions={searchActions}
                description="Try adjusting your search or filters"
                icon={<SearchIcon />}
                title="No results found"
              />
            </div>
          </DemoCard>

          <DemoCard title="No actions">
            <div className="grid min-h-[var(--bh-space-18xl-320)] place-items-center">
              <EmptyState
                description="Saved reports will appear here once they are ready."
                icon={<FileSearchIcon />}
                title="No reports yet"
              />
            </div>
          </DemoCard>

          <DemoCard title="Start aligned compact">
            <div className="grid min-h-[var(--bh-space-16xl-256)] content-center">
              <EmptyState
                actions={createActions}
                align="start"
                description="Create a record to start tracking this workflow."
                icon={<InboxIcon />}
                size="compact"
                title="Nothing here yet"
              />
            </div>
          </DemoCard>

          <DemoCard title="RTL">
            <div className="grid min-h-[var(--bh-space-18xl-320)] place-items-center">
              <EmptyState
                actions={rtlActions}
                description={rtlDescription}
                dir="rtl"
                icon={<SearchIcon />}
                title={rtlTitle}
              />
            </div>
          </DemoCard>
        </div>
      </section>
    </div>
  )
}
