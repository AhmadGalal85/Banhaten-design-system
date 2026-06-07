import {
  React,
  ActivityIcon,
  Badge,
  BadgeCheckIcon,
  Button,
  Checkbox,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  CreditCardIcon,
  DatabaseIcon,
  FilterIcon,
  Grid2X2Icon,
  HomeIcon,
  InfoIcon,
  Input,
  LinkIcon,
  ListIcon,
  PackageIcon,
  PanelLeftIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  UserIcon,
  UsersIcon,
  XIcon,
  ZapIcon,
  Avatar,
  AvatarFallback,
  cn,
  type AuditLogRow,
  type AuditLogSidebarSection,
} from "../shared"
import "./styles.css"

const auditLogTabs = [
  "Audit log",
  "Order #232224",
  "Order #232435",
  "Summer T-shirt",
]

const auditLogSidebarSections: AuditLogSidebarSection[] = [
  {
    title: "Sales Channels",
    items: [
      { icon: HomeIcon, label: "Online store" },
      { icon: CreditCardIcon, label: "Point of sale" },
      { icon: LinkIcon, label: "Social and integrations" },
    ],
  },
  {
    title: "Customers",
    items: [
      { icon: UsersIcon, label: "Customers" },
      { icon: CircleDotIcon, label: "Segments" },
    ],
  },
  {
    title: "Content",
    items: [
      { icon: DatabaseIcon, label: "Domains" },
      { icon: BadgeCheckIcon, label: "Brand" },
      { icon: InfoIcon, label: "Notifications" },
    ],
  },
  {
    title: "Operations",
    items: [
      { icon: PackageIcon, label: "Products" },
      { icon: DatabaseIcon, label: "Inventory" },
      { icon: ListIcon, label: "Orders" },
    ],
  },
  {
    title: "Automations",
    items: [
      { icon: ZapIcon, label: "Automations" },
      { icon: SparklesIcon, label: "AI tools" },
    ],
  },
  {
    title: "Apps",
    items: [
      { icon: Grid2X2Icon, label: "Apps" },
      { icon: LinkIcon, label: "Integrations" },
    ],
  },
  {
    title: "System",
    items: [{ active: true, icon: ActivityIcon, label: "Audit log" }],
  },
]

const auditLogRows: AuditLogRow[] = [
  {
    id: "order-1213",
    activity: "Order #1213 marked as",
    status: "Fulfilled",
    timestamp: "12/11/2025 09:12:44 AM",
  },
  {
    id: "product-essential",
    activity: 'Product "Essential Skincare Bundle" updated',
    timestamp: "12/11/2025 09:14:44 AM",
  },
  {
    id: "jack-bowlie",
    activity: 'User "Jack Bowlie" changed permissions',
    timestamp: "12/11/2025 09:20:32 AM",
  },
  {
    id: "order-1382",
    activity: "Order #1382 marked as",
    status: "Paid",
    timestamp: "12/11/2025 09:34:43 AM",
  },
  {
    id: "dimas-putra",
    activity: 'User "Dimas Putra" exported products',
    timestamp: "12/11/2025 09:40:44 AM",
  },
  {
    id: "customer-summer",
    activity: 'Customer "Summer Taylor" created',
    timestamp: "12/11/2025 09:42:23 AM",
  },
  {
    id: "michael",
    activity: 'Customer "Michael Brown" updated',
    timestamp: "12/11/2025 10:02:44 AM",
  },
  {
    id: "support-role",
    activity: 'Role preset "Support staff" edited',
    timestamp: "12/11/2025 10:04:42 AM",
  },
  {
    id: "klaviyo",
    activity: 'App "Klaviyo" marked as',
    status: "Active",
    timestamp: "12/11/2025 11:12:10 AM",
  },
  {
    id: "aruna",
    activity: 'Customer "Aruna Devi" updated',
    timestamp: "12/11/2025 12:12:44 PM",
  },
  {
    id: "spring",
    activity: 'Theme "Spring Collection" published',
    timestamp: "12/11/2025 01:12:21 PM",
  },
  {
    id: "stripe",
    activity: 'App "Stripe Payments" connected',
    timestamp: "12/11/2025 01:12:33 PM",
  },
  {
    id: "order-1048",
    activity: "Order #1048 moved to",
    status: "Fulfilled",
    timestamp: "12/11/2025 02:12:44 PM",
  },
  {
    author: { initials: "AS", name: "Amelia Smith", tone: "rose" },
    id: "mei",
    activity: 'Customer "Mei Zhao" deleted',
    timestamp: "12/11/2025 02:42:09 PM",
  },
  {
    author: { initials: "AS", name: "Amelia Smith", tone: "rose" },
    id: "summer20",
    activity: 'Discount "SUMMER20" marked as',
    status: "Active",
    timestamp: "12/11/2025 02:12:44 PM",
  },
]

export function AuditLogBackground() {
  return (
    <div aria-label="Audit Log Background" className="audit-log-canvas" role="group">
      <div
        className="audit-log-window audit-log-gap"
        data-gap="layout/composition pattern"
        data-gap-id="audit-browser-workspace-shell"
      >
        <AuditLogBrowserChrome />
        <div className="audit-log-app">
          <AuditLogSidebar />
          <main className="audit-log-main" aria-label="Audit log content">
            <AuditLogHeader />
            <AuditLogToolbar />
            <AuditLogTable />
            <AuditLogFooter />
          </main>
        </div>
        <div
          aria-hidden="true"
          className="audit-log-backdrop audit-log-gap"
          data-gap="token"
          data-gap-id="audit-blur-and-elevation"
        />
        <AuditLogDetailsModal />
      </div>
    </div>
  )
}

function AuditLogBrowserChrome() {
  return (
    <div className="audit-log-browser-chrome">
      <div className="audit-log-window-controls audit-log-gap" data-gap="token">
        <span className="audit-log-window-dot audit-log-window-dot--red" />
        <span className="audit-log-window-dot audit-log-window-dot--amber" />
        <span className="audit-log-window-dot audit-log-window-dot--green" />
      </div>
      <PanelLeftIcon className="audit-log-chrome-icon audit-log-gap" aria-hidden="true" />
      <SearchIcon className="audit-log-chrome-icon audit-log-gap" aria-hidden="true" />
      <ChevronLeftIcon className="audit-log-chrome-icon" aria-hidden="true" />
      <ChevronRightIcon className="audit-log-chrome-icon is-muted" aria-hidden="true" />
      <div
        className="audit-log-tab-strip audit-log-gap"
        data-gap="icon asset"
        data-gap-id="audit-chrome-and-sidebar-glyphs"
      >
        {auditLogTabs.map((tab, index) => (
          <span
            className={cn("audit-log-tab", index === 0 && "is-active")}
            key={tab}
          >
            <ActivityIcon aria-hidden="true" />
            {tab}
          </span>
        ))}
        <PlusIcon className="audit-log-chrome-plus" aria-hidden="true" />
      </div>
    </div>
  )
}

function AuditLogSidebar() {
  return (
    <aside
      aria-label="Audit log navigation"
      className="audit-log-sidebar audit-log-gap"
      data-gap="component"
      data-gap-id="audit-sidebar-navigation"
    >
      <a className="audit-log-back-link" href="#background-audit-log">
        <ChevronLeftIcon aria-hidden="true" />
        <span>Back to app</span>
      </a>

      <div className="audit-log-sidebar-sections">
        {auditLogSidebarSections.map((section) => (
          <section className="audit-log-sidebar-section" key={section.title}>
            <h4>{section.title}</h4>
            <div className="audit-log-sidebar-list">
              {section.items.map(({ active, icon: Icon, label }) => (
                <a
                  aria-current={active ? "page" : undefined}
                  className={cn("audit-log-sidebar-row", active && "is-active")}
                  href="#background-audit-log"
                  key={`${section.title}-${label}`}
                >
                  <span className="audit-log-sidebar-icon audit-log-gap">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </aside>
  )
}

function AuditLogHeader() {
  return (
    <header className="audit-log-header">
      <div>
        <h3>Audit log</h3>
        <p>A timeline of all your store activities.</p>
      </div>
      <Button className="audit-log-export-button" size="sm" variant="outline">
        <DatabaseIcon data-icon="inline-start" />
        Export as CSV
      </Button>
    </header>
  )
}

function AuditLogToolbar() {
  return (
    <div className="audit-log-toolbar audit-log-gap" data-gap="component">
      <Button className="audit-log-filter-button" size="sm" variant="outline">
        <FilterIcon data-icon="inline-start" />
        Any activities
        <ChevronDownIcon data-icon="inline-end" />
      </Button>
      <Button aria-label="Author filter" size="icon-sm" variant="outline">
        <UserIcon />
      </Button>
      <Input
        className="audit-log-search [--bh-input-width:100%]"
        controlClassName="audit-log-search-control"
        hasHelperText={false}
        hasLabel={false}
        leadingIcon={<SearchIcon />}
        placeholder="Search by activity name, author..."
        readOnly
        size="md"
      />
    </div>
  )
}

function AuditLogTable() {
  return (
    <div
      aria-label="Audit activities"
      className="audit-log-table-shell audit-log-gap"
      data-gap="component"
      data-gap-id="audit-activity-table"
      role="region"
    >
      <table className="audit-log-table">
        <thead>
          <tr>
            <th className="audit-log-table__check" scope="col">
              <Checkbox aria-label="Select all audit log rows" defaultChecked={false} />
            </th>
            <th scope="col">Activity</th>
            <th scope="col">Author</th>
            <th scope="col">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {auditLogRows.map((row) => (
            <tr key={row.id}>
              <td className="audit-log-table__check">
                <Checkbox aria-label={`Select ${row.id}`} defaultChecked={false} />
              </td>
              <td>
                <span className="audit-log-activity-text">
                  {row.activity}
                  {row.status ? <AuditLogStatusBadge status={row.status} /> : null}
                </span>
              </td>
              <td>
                {row.author ? (
                  <AuditLogAuthor author={row.author} />
                ) : (
                  <span className="audit-log-muted-author">-</span>
                )}
              </td>
              <td className="audit-log-timestamp">{row.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function AuditLogStatusBadge({ status }: { status: string }) {
  const color =
    status === "Active" ? "green" : status === "Paid" ? "amber" : "neutral"

  return (
    <Badge badgeStyle="light" color={color} size="xs">
      {status}
    </Badge>
  )
}

function AuditLogAuthor({
  author,
}: {
  author: NonNullable<AuditLogRow["author"]>
}) {
  return (
    <span
      className="audit-log-author audit-log-gap"
      data-gap="image asset"
      data-gap-id="audit-author-avatars"
    >
      <Avatar className={cn("audit-log-author-avatar", `is-${author.tone}`)} size="sm">
        <AvatarFallback size="sm">{author.initials}</AvatarFallback>
      </Avatar>
      <span>{author.name}</span>
    </span>
  )
}

function AuditLogFooter() {
  return (
    <footer className="audit-log-footer">
      <span>Viewing 1 to 15 of 145 activities</span>
      <div className="audit-log-pagination audit-log-gap" data-gap="component">
        <Button aria-label="Previous page" disabled size="icon-sm" variant="ghost">
          <ChevronLeftIcon />
        </Button>
        {["1", "2", "3", "4", "5"].map((page) => (
          <Button
            aria-current={page === "1" ? "page" : undefined}
            className={cn(page === "1" && "is-active")}
            key={page}
            size="icon-sm"
            variant={page === "1" ? "outline" : "ghost"}
          >
            {page}
          </Button>
        ))}
        <Button aria-label="Next page" size="icon-sm" variant="ghost">
          <ChevronRightIcon />
        </Button>
      </div>
      <div className="audit-log-page-size">
        <span>Items per page</span>
        <Button size="sm" variant="ghost">
          15
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
      </div>
    </footer>
  )
}

function AuditLogDetailsModal() {
  return (
    <section
      aria-label="Log details"
      className="audit-log-modal audit-log-gap"
      data-gap="component"
      data-gap-id="log-details-modal"
    >
      <header className="audit-log-modal-header">
        <div>
          <h3>Log details</h3>
          <p>View complete information about this activity.</p>
        </div>
        <Button aria-label="Close log details" size="icon-sm" variant="ghost">
          <XIcon />
        </Button>
      </header>

      <div className="audit-log-modal-body">
        <section className="audit-log-modal-section">
          <h4>Activity name</h4>
          <p className="audit-log-modal-activity">
            Order #1242 marked as <AuditLogStatusBadge status="Fulfilled" />
          </p>
        </section>

        <section className="audit-log-modal-section">
          <h4>Metadata</h4>
          <AuditLogDefinitionRow label="Author">
            <AuditLogAuthor
              author={{ initials: "JS", name: "Jason Statham", tone: "green" }}
            />
          </AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Role">Support staff</AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Timestamp">
            12/11/2025 09:14:44 AM
          </AuditLogDefinitionRow>
        </section>

        <section className="audit-log-modal-section">
          <h4>Affected resource</h4>
          <AuditLogDefinitionRow label="Type">Order</AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Name">Order #1242</AuditLogDefinitionRow>
          <AuditLogDefinitionRow label="Resource ID">ORD-1242</AuditLogDefinitionRow>
        </section>

        <section className="audit-log-modal-section audit-log-change-section">
          <h4>Change details</h4>
          <p>this section shows the data values that were changed by the action.</p>
          <div
            className="audit-log-change-table audit-log-gap"
            data-gap="component"
          >
            <div className="audit-log-change-table__header">
              <span>Field</span>
              <span>Prev value</span>
              <span>New value</span>
            </div>
            <div className="audit-log-change-table__row">
              <span>Fulfillment status</span>
              <span>Unfulfilled</span>
              <span>Fulfilled</span>
            </div>
          </div>
        </section>
      </div>

      <footer className="audit-log-modal-footer">
        <Button size="sm" variant="outline">
          Done
        </Button>
      </footer>
    </section>
  )
}

function AuditLogDefinitionRow({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <div className="audit-log-definition-row">
      <span>{label}</span>
      <strong>{children}</strong>
    </div>
  )
}
