import {
  Add as AddIcon,
  Inbox as InboxIcon,
  MenuBook as MenuBookIcon,
  Search as SearchIcon,
  WifiOff as WifiOffIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { EmptyState } from "@/banban-components/EmptyState"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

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

const captionClassName = "text-sm text-[var(--bh-content-subtle)]"

const baseCode = `import { EmptyState } from "@/components/ui/expanded/EmptyState"
import { Search as SearchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

export function EmptyStateBase() {
  return (
    <EmptyState
      description="Check the tracking number or try another one."
      icon={<SearchIcon />}
      title="No results for “NS-4821”"
    />
  )
}`

const sizesCode = `<div className="grid w-full gap-8">
  <div className="grid gap-3">
    <p className="text-sm text-[var(--bh-content-subtle)]">Default</p>
    <EmptyState
      description="Leave requests you send show up here."
      icon={<InboxIcon />}
      title="No requests yet"
    />
  </div>
  <div className="grid gap-3">
    <p className="text-sm text-[var(--bh-content-subtle)]">Compact</p>
    <EmptyState
      description="Leave requests you send show up here."
      icon={<InboxIcon />}
      size="compact"
      title="No requests yet"
    />
  </div>
</div>`

const alignmentCode = `<div className="grid w-full gap-8">
  <div className="grid gap-3">
    <p className="text-sm text-[var(--bh-content-subtle)]">Center</p>
    <EmptyState
      align="center"
      description="Leave requests you send show up here."
      icon={<InboxIcon />}
      title="No requests yet"
    />
  </div>
  <div className="grid gap-3">
    <p className="text-sm text-[var(--bh-content-subtle)]">Start</p>
    <EmptyState
      align="start"
      description="Leave requests you send show up here."
      icon={<InboxIcon />}
      title="No requests yet"
    />
  </div>
</div>`

const actionsCode = `<EmptyState
  actions={[{ label: "Clear search", variant: "secondary" }, { label: "Contact support" }]}
  description="Check the tracking number or try another one."
  icon={<SearchIcon />}
  title="No results for “NS-4821”"
/>`

const actionIconCode = `<EmptyState
  actions={[{ icon: <AddIcon data-icon="inline-start" />, label: "New request" }]}
  description="Leave requests you send show up here."
  icon={<InboxIcon />}
  title="No requests yet"
/>`

const linkActionCode = `<EmptyState
  actions={[{ href: "#empty-state", label: "Read the guide", variant: "secondary" }]}
  description="Reports you build show up here."
  icon={<MenuBookIcon />}
  title="No reports yet"
/>`

const disabledActionCode = `<EmptyState
  actions={[{ disabled: true, label: "Import orders" }]}
  description="Connect your online store to import orders."
  icon={<WifiOffIcon />}
  title="Nothing to import"
/>`

const illustrationCode = `function NoResultsIllustration() {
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

<EmptyState
  actions={[{ label: "Clear filters", variant: "secondary" }, { label: "New search" }]}
  description="No trains from Banha match these filters."
  illustration={<NoResultsIllustration />}
  title="No trains found"
/>`

const iconLabelCode = `<EmptyState
  description="Reconnect to load the latest train times."
  icon={<WifiOffIcon />}
  iconLabel="Offline"
  title="You are offline"
/>`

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
      description="Explains why there is nothing to show yet and what to do next."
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
    code: sizesCode,
    children: (
      <div className="grid w-full gap-8">
        <div className="grid gap-3">
          <p className={captionClassName}>Default</p>
          <EmptyState
            description="Leave requests you send show up here."
            icon={<InboxIcon />}
            title="No requests yet"
          />
        </div>
        <div className="grid gap-3">
          <p className={captionClassName}>Compact</p>
          <EmptyState
            description="Leave requests you send show up here."
            icon={<InboxIcon />}
            size="compact"
            title="No requests yet"
          />
        </div>
      </div>
    ),
  },
  {
    id: "alignment",
    title: "Alignment",
    code: alignmentCode,
    children: (
      <div className="grid w-full gap-8">
        <div className="grid gap-3">
          <p className={captionClassName}>Center</p>
          <EmptyState
            align="center"
            description="Leave requests you send show up here."
            icon={<InboxIcon />}
            title="No requests yet"
          />
        </div>
        <div className="grid gap-3">
          <p className={captionClassName}>Start</p>
          <EmptyState
            align="start"
            description="Leave requests you send show up here."
            icon={<InboxIcon />}
            title="No requests yet"
          />
        </div>
      </div>
    ),
  },
  {
    id: "actions",
    title: "With actions",
    code: actionsCode,
    children: (
      <EmptyState
        actions={[
          { label: "Clear search", variant: "secondary" },
          { label: "Contact support" },
        ]}
        description="Check the tracking number or try another one."
        icon={<SearchIcon />}
        title="No results for “NS-4821”"
      />
    ),
  },
  {
    id: "action-icon",
    title: "Action with icon",
    code: actionIconCode,
    children: (
      <EmptyState
        actions={[
          { icon: <AddIcon data-icon="inline-start" />, label: "New request" },
        ]}
        description="Leave requests you send show up here."
        icon={<InboxIcon />}
        title="No requests yet"
      />
    ),
  },
  {
    id: "link-action",
    title: "Link action",
    code: linkActionCode,
    children: (
      <EmptyState
        actions={[
          { href: "#empty-state", label: "Read the guide", variant: "secondary" },
        ]}
        description="Reports you build show up here."
        icon={<MenuBookIcon />}
        title="No reports yet"
      />
    ),
  },
  {
    id: "disabled-action",
    title: "Disabled action",
    code: disabledActionCode,
    children: (
      <EmptyState
        actions={[{ disabled: true, label: "Import orders" }]}
        description="Connect your online store to import orders."
        icon={<WifiOffIcon />}
        title="Nothing to import"
      />
    ),
  },
  {
    id: "illustration",
    title: "Illustration",
    code: illustrationCode,
    children: (
      <EmptyState
        actions={[
          { label: "Clear filters", variant: "secondary" },
          { label: "New search" },
        ]}
        description="No trains from Banha match these filters."
        illustration={<NoResultsIllustration />}
        title="No trains found"
      />
    ),
  },
  {
    id: "icons",
    title: "Icon label",
    code: iconLabelCode,
    children: (
      <EmptyState
        description="Reconnect to load the latest train times."
        icon={<WifiOffIcon />}
        iconLabel="Offline"
        title="You are offline"
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <EmptyState
        actions={[
          { label: "مسح البحث", variant: "secondary" },
          { label: "تواصل مع الدعم" },
        ]}
        description="تحقق من رقم التتبع أو جرّب رقمًا آخر."
        dir="rtl"
        icon={<SearchIcon />}
        title="لا توجد نتائج للرقم NS-4821"
      />
    ),
  },
]
