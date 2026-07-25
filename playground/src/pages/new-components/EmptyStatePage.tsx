import type { ReactNode } from "react"
import {
  FileSearchIcon,
  FolderPlusIcon,
  InboxIcon,
  PlusIcon,
  SearchIcon,
  WifiOffIcon,
} from "lucide-react"

import {
  EmptyState,
  type EmptyStateAction,
} from "@/banban-components/EmptyState"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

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

const linkActions: EmptyStateAction[] = [
  { href: "#empty-state", label: "Read the guide", variant: "secondary" },
  { disabled: true, label: "Import (unavailable)" },
]

const rtlActions: EmptyStateAction[] = [
  { label: "إعادة الضبط", variant: "secondary" },
  { label: "إضافة" },
]
const rtlDescription = "جرب تغيير البحث أو الفلاتر"
const rtlTitle = "لا توجد نتائج"

const baseCode = `import { EmptyState } from "@/components/ui/expanded/EmptyState"
import { SearchIcon } from "lucide-react"

export function EmptyStateBase() {
  return (
    <EmptyState
      description="Try adjusting your search or filters"
      icon={<SearchIcon />}
      title="No results found"
    />
  )
}`

const sizesCode = `<div className="grid gap-5">
  <EmptyState
    actions={[{ label: "Button", variant: "secondary" }, { label: "Button" }]}
    description="Try adjusting your search or filters"
    icon={<SearchIcon />}
    size="default"
    title="No results found"
  />
  <EmptyState
    actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "Create item" }]}
    description="Create a record to start tracking this workflow."
    icon={<InboxIcon />}
    size="compact"
    title="Nothing here yet"
  />
</div>`

const alignmentCode = `<div className="grid gap-5">
  <EmptyState
    actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "Create item" }]}
    align="center"
    description="Create a record to start tracking this workflow."
    icon={<InboxIcon />}
    title="Nothing here yet"
  />
  <EmptyState
    actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "Create item" }]}
    align="start"
    description="Create a record to start tracking this workflow."
    icon={<InboxIcon />}
    size="compact"
    title="Nothing here yet"
  />
</div>`

const actionsCode = `{/* Two actions: the first falls back to the secondary variant. */}
<EmptyState
  actions={[{ label: "Button", variant: "secondary" }, { label: "Button" }]}
  description="Try adjusting your search or filters"
  icon={<SearchIcon />}
  title="No results found"
/>

{/* One action with a leading icon. */}
<EmptyState
  actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "Create item" }]}
  description="Create a record to start tracking this workflow."
  icon={<FolderPlusIcon />}
  title="Nothing here yet"
/>

{/* Link action plus a disabled action. */}
<EmptyState
  actions={[
    { href: "#empty-state", label: "Read the guide", variant: "secondary" },
    { disabled: true, label: "Import (unavailable)" },
  ]}
  description="Connect a source to import your first records."
  icon={<WifiOffIcon />}
  title="Nothing to import"
/>`

const noActionsCode = `<EmptyState
  description="Saved reports will appear here once they are ready."
  icon={<FileSearchIcon />}
  title="No reports yet"
/>`

const iconsCode = `<div className="grid gap-5">
  <EmptyState
    icon={<InboxIcon />}
    iconLabel="Empty inbox"
    title="Inbox zero"
    description="Every message has been handled."
  />
  <EmptyState
    icon={<WifiOffIcon />}
    iconLabel="Offline"
    title="You are offline"
    description="Reconnect to load the latest activity."
    size="compact"
  />
</div>`

const rtlCode = `<EmptyState
  actions={[
    { label: "إعادة الضبط", variant: "secondary" },
    { label: "إضافة" },
  ]}
  description="جرب تغيير البحث أو الفلاتر"
  dir="rtl"
  icon={<SearchIcon />}
  title="لا توجد نتائج"
/>`

export default function EmptyStatePage() {
  return (
    <ComponentDocPage
      componentId="empty-state"
      title="Empty State"
      description="Reusable empty and result states with tokenized icon halos, 17px semibold titles, 15px regular descriptions, Button actions, center and start alignment, compact density, and RTL-safe copy."
      base={{
        children: (
          <div className="grid w-full min-h-[var(--bh-space-18xl-320)] place-items-center">
            <EmptyState
              description="Try adjusting your search or filters"
              icon={<SearchIcon />}
              title="No results found"
            />
          </div>
        ),
        code: baseCode,
        description:
          "A centered, default-density empty state with an icon, title, and description. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        measureSelector: ".ds-empty-state",
        options: [
          {
            id: "size",
            label: "Size",
            values: [
              { id: "default", label: "default" },
              { id: "compact", label: "compact" },
            ],
          },
          {
            id: "align",
            label: "Align",
            values: [
              { id: "center", label: "center" },
              { id: "start", label: "start" },
            ],
          },
        ],
        render: (selection) => (
          <div className="w-[calc(var(--bh-space-19xl-384)+var(--bh-space-9xl-64))]">
            <EmptyState
              align={selection.align as "center" | "start"}
              description="Try adjusting your search or filters"
              icon={<SearchIcon data-anatomy-label="icon" />}
              size={selection.size as "default" | "compact"}
              title="No results found"
            />
          </div>
        ),
      }}
      alternatives={emptyStateAlternatives}
    />
  )
}

const emptyStateAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Default and compact. Compact shrinks the halo, the minimum height, the gap, and the padding while keeping the same type ramp.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <EmptyStateFrame minHeight="var(--bh-space-18xl-320)" title="Default">
          <EmptyState
            actions={searchActions}
            description="Try adjusting your search or filters"
            icon={<SearchIcon />}
            title="No results found"
          />
        </EmptyStateFrame>
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Compact">
          <EmptyState
            actions={createActions}
            description="Create a record to start tracking this workflow."
            icon={<InboxIcon />}
            size="compact"
            title="Nothing here yet"
          />
        </EmptyStateFrame>
      </div>
    ),
  },
  {
    id: "alignment",
    title: "Alignment",
    description:
      "Centered is the default; start alignment drops the auto inline margin and aligns copy and actions to the logical start edge.",
    code: alignmentCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Center">
          <EmptyState
            actions={createActions}
            align="center"
            description="Create a record to start tracking this workflow."
            icon={<InboxIcon />}
            title="Nothing here yet"
          />
        </EmptyStateFrame>
        <EmptyStateFrame
          minHeight="var(--bh-space-16xl-256)"
          title="Start aligned compact"
        >
          <EmptyState
            actions={createActions}
            align="start"
            description="Create a record to start tracking this workflow."
            icon={<InboxIcon />}
            size="compact"
            title="Nothing here yet"
          />
        </EmptyStateFrame>
      </div>
    ),
  },
  {
    id: "actions",
    title: "Actions",
    description:
      "Zero, one, or two actions. With two actions the first falls back to the secondary variant; actions also support icons, links, and a disabled state.",
    code: actionsCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-3">
        <EmptyStateFrame minHeight="var(--bh-space-18xl-320)" title="Two actions">
          <EmptyState
            actions={searchActions}
            description="Try adjusting your search or filters"
            icon={<SearchIcon />}
            title="No results found"
          />
        </EmptyStateFrame>
        <EmptyStateFrame minHeight="var(--bh-space-18xl-320)" title="Icon action">
          <EmptyState
            actions={createActions}
            description="Create a record to start tracking this workflow."
            icon={<FolderPlusIcon />}
            title="Nothing here yet"
          />
        </EmptyStateFrame>
        <EmptyStateFrame
          minHeight="var(--bh-space-18xl-320)"
          title="Link and disabled"
        >
          <EmptyState
            actions={linkActions}
            description="Connect a source to import your first records."
            icon={<WifiOffIcon />}
            title="Nothing to import"
          />
        </EmptyStateFrame>
      </div>
    ),
  },
  {
    id: "no-actions",
    title: "No actions",
    description:
      "Copy-only state for surfaces where nothing is actionable yet; the action row is removed entirely rather than left empty.",
    code: noActionsCode,
    children: (
      <div className="grid w-full min-h-[var(--bh-space-18xl-320)] place-items-center">
        <EmptyState
          description="Saved reports will appear here once they are ready."
          icon={<FileSearchIcon />}
          title="No reports yet"
        />
      </div>
    ),
  },
  {
    id: "icons",
    title: "Custom icons",
    description:
      "Any icon can fill the neutral halo. Pass `iconLabel` to expose the halo as an image with an accessible name instead of hiding it.",
    code: iconsCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Inbox">
          <EmptyState
            description="Every message has been handled."
            icon={<InboxIcon />}
            iconLabel="Empty inbox"
            title="Inbox zero"
          />
        </EmptyStateFrame>
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Offline">
          <EmptyState
            description="Reconnect to load the latest activity."
            icon={<WifiOffIcon />}
            iconLabel="Offline"
            size="compact"
            title="You are offline"
          />
        </EmptyStateFrame>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic copy mirrors action order and logical alignment while the title and description keep `dir=\"auto\"`.",
    code: rtlCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <EmptyStateFrame minHeight="var(--bh-space-18xl-320)" title="RTL centered">
          <EmptyState
            actions={rtlActions}
            description={rtlDescription}
            dir="rtl"
            icon={<SearchIcon />}
            title={rtlTitle}
          />
        </EmptyStateFrame>
        <EmptyStateFrame
          minHeight="var(--bh-space-18xl-320)"
          title="RTL start aligned"
        >
          <EmptyState
            actions={rtlActions}
            align="start"
            description={rtlDescription}
            dir="rtl"
            icon={<SearchIcon />}
            size="compact"
            title={rtlTitle}
          />
        </EmptyStateFrame>
      </div>
    ),
  },
]

function EmptyStateFrame({
  children,
  minHeight,
  title,
}: {
  children: ReactNode
  minHeight: string
  title: string
}) {
  return (
    <article className="min-w-0 rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="mt-4 grid min-w-0 content-center" style={{ minHeight }}>
        {children}
      </div>
    </article>
  )
}
