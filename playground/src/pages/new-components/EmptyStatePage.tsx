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

const illustrationCode = `<EmptyState
  actions={[{ label: "Clear filters", variant: "secondary" }, { label: "New search" }]}
  description="No trains from Banha match these filters."
  illustration={<img alt="" src="/illustrations/no-results.svg" />}
  title="No trains found"
/>`

function NoResultsIllustration() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 128 128">
      <circle cx="64" cy="64" fill="var(--bh-bg-neutral-subtle)" r="60" />
      <rect fill="var(--bh-bg-raised)" height="64" rx="8" stroke="var(--bh-border-subtle)" width="56" x="30" y="30" />
      <path d="M40 46h36M40 58h28M40 70h20" stroke="var(--bh-border-default)" strokeLinecap="round" strokeWidth="4" />
      <circle cx="82" cy="80" fill="var(--bh-bg-raised)" r="16" stroke="var(--bh-content-muted)" strokeWidth="4" />
      <path d="M94 92l10 10" stroke="var(--bh-content-muted)" strokeLinecap="round" strokeWidth="5" />
    </svg>
  )
}

const searchActions: EmptyStateAction[] = [
  { label: "Clear search", variant: "secondary" },
  { label: "Contact support" },
]

const createActions: EmptyStateAction[] = [
  {
    icon: <PlusIcon data-icon="inline-start" />,
    label: "New request",
  },
]

const linkActions: EmptyStateAction[] = [
  { href: "#empty-state", label: "Read the guide", variant: "secondary" },
  { disabled: true, label: "Import (unavailable)" },
]

const rtlActions: EmptyStateAction[] = [
  { label: "مسح البحث", variant: "secondary" },
  { label: "تواصل مع الدعم" },
]
const rtlDescription = "تحقق من رقم التتبع أو جرّب رقمًا آخر."
const rtlTitle = "لا توجد نتائج للرقم NS-4821"

const baseCode = `import { EmptyState } from "@/components/ui/expanded/EmptyState"
import { SearchIcon } from "lucide-react"

export function EmptyStateBase() {
  return (
    <EmptyState
      description="Check the tracking number or try another one."
      icon={<SearchIcon />}
      title="No results for “NS-4821”"
    />
  )
}`

const sizesCode = `<div className="grid gap-5">
  <EmptyState
    actions={[{ label: "Clear search", variant: "secondary" }, { label: "Contact support" }]}
    description="Check the tracking number or try another one."
    icon={<SearchIcon />}
    size="default"
    title="No results for “NS-4821”"
  />
  <EmptyState
    actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "New request" }]}
    description="Leave requests you send to Laila Mansour show up here."
    icon={<InboxIcon />}
    size="compact"
    title="No requests yet"
  />
</div>`

const alignmentCode = `<div className="grid gap-5">
  <EmptyState
    actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "New request" }]}
    align="center"
    description="Leave requests you send to Laila Mansour show up here."
    icon={<InboxIcon />}
    title="No requests yet"
  />
  <EmptyState
    actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "New request" }]}
    align="start"
    description="Leave requests you send to Laila Mansour show up here."
    icon={<InboxIcon />}
    size="compact"
    title="No requests yet"
  />
</div>`

const actionsCode = `{/* Two actions: the first falls back to the secondary variant. */}
<EmptyState
  actions={[{ label: "Clear search", variant: "secondary" }, { label: "Contact support" }]}
  description="Check the tracking number or try another one."
  icon={<SearchIcon />}
  title="No results for “NS-4821”"
/>

{/* One action with a leading icon. */}
<EmptyState
  actions={[{ icon: <PlusIcon data-icon="inline-start" />, label: "New request" }]}
  description="Leave requests you send to Laila Mansour show up here."
  icon={<FolderPlusIcon />}
  title="No requests yet"
/>

{/* Link action plus a disabled action. */}
<EmptyState
  actions={[
    { href: "#empty-state", label: "Read the guide", variant: "secondary" },
    { disabled: true, label: "Import (unavailable)" },
  ]}
  description="Connect Qalyubia Fresh to import your first orders."
  icon={<WifiOffIcon />}
  title="Nothing to import"
/>`

const noActionsCode = `<EmptyState
  description="Salma’s payroll reports appear here once they are ready."
  icon={<FileSearchIcon />}
  title="No reports yet"
/>`

const iconsCode = `<div className="grid gap-5">
  <EmptyState
    icon={<InboxIcon />}
    iconLabel="Empty inbox"
    title="No messages"
    description="Messages from the Atrib Labs team appear here."
  />
  <EmptyState
    icon={<WifiOffIcon />}
    iconLabel="Offline"
    title="You are offline"
    description="Reconnect to load the latest train times."
    size="compact"
  />
</div>`

const rtlCode = `<EmptyState
  actions={[
    { label: "مسح البحث", variant: "secondary" },
    { label: "تواصل مع الدعم" },
  ]}
  description="تحقق من رقم التتبع أو جرّب رقمًا آخر."
  dir="rtl"
  icon={<SearchIcon />}
  title="لا توجد نتائج للرقم NS-4821"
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
              description="Check the tracking number or try another one."
              icon={<SearchIcon />}
              title="No results for “NS-4821”"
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
            description="Check the tracking number or try another one."
            icon={<SearchIcon />}
            title="No results for “NS-4821”"
          />
        </EmptyStateFrame>
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Compact">
          <EmptyState
            actions={createActions}
            description="Leave requests you send to Laila Mansour show up here."
            icon={<InboxIcon />}
            size="compact"
            title="No requests yet"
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
            description="Leave requests you send to Laila Mansour show up here."
            icon={<InboxIcon />}
            title="No requests yet"
          />
        </EmptyStateFrame>
        <EmptyStateFrame
          minHeight="var(--bh-space-16xl-256)"
          title="Start aligned compact"
        >
          <EmptyState
            actions={createActions}
            align="start"
            description="Leave requests you send to Laila Mansour show up here."
            icon={<InboxIcon />}
            size="compact"
            title="No requests yet"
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
            description="Check the tracking number or try another one."
            icon={<SearchIcon />}
            title="No results for “NS-4821”"
          />
        </EmptyStateFrame>
        <EmptyStateFrame minHeight="var(--bh-space-18xl-320)" title="Icon action">
          <EmptyState
            actions={createActions}
            description="Leave requests you send to Laila Mansour show up here."
            icon={<FolderPlusIcon />}
            title="No requests yet"
          />
        </EmptyStateFrame>
        <EmptyStateFrame
          minHeight="var(--bh-space-18xl-320)"
          title="Link and disabled"
        >
          <EmptyState
            actions={linkActions}
            description="Connect Qalyubia Fresh to import your first orders."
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
          description="Salma’s payroll reports appear here once they are ready."
          icon={<FileSearchIcon />}
          title="No reports yet"
        />
      </div>
    ),
  },
  {
    id: "illustration",
    title: "Illustration type",
    description:
      "`illustration` replaces the icon halo with an image: 128px, or 90px at the compact size, sitting 4 above the copy as in the Figma Illustration type. Compact descriptions use body-sm.",
    code: illustrationCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Lg">
          <EmptyState
            actions={[{ label: "Clear filters", variant: "secondary" }, { label: "New search" }]}
            description="No trains from Banha match these filters."
            illustration={<NoResultsIllustration />}
            title="No trains found"
          />
        </EmptyStateFrame>
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Sm">
          <EmptyState
            description="No trains from Banha match these filters."
            illustration={<NoResultsIllustration />}
            size="compact"
            title="No trains found"
          />
        </EmptyStateFrame>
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
            description="Messages from the Atrib Labs team appear here."
            icon={<InboxIcon />}
            iconLabel="Empty inbox"
            title="No messages"
          />
        </EmptyStateFrame>
        <EmptyStateFrame minHeight="var(--bh-space-16xl-256)" title="Offline">
          <EmptyState
            description="Reconnect to load the latest train times."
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
