import {
  BellIcon,
  CircleHelpIcon,
  SettingsIcon,
  XIcon,
} from "lucide-react"

import { Tabs } from "@/banban-components/Tabs"

import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  ChevronDownIcon,
  ChevronLeftIcon,
  MoreHorizontalIcon,
  PlusIcon,
  React,
  SearchIcon,
  Input,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type HoochCopy = {
  admin: string
  awaiting: string
  created: string
  createdAgo: string
  credits: string
  dashboard: string
  deploy: string
  inProgress: string
  live: string
  newSession: string
  open: string
  openAdmin: string
  org: string
  overview: string
  productPricing: string
  productReviews: string
  production: string
  project: string
  review: string
  search: string
  sessions: string
  settings: string
  shippingBanner: string
  signUp: string
  status: string
  storefront: string
  storefrontUrl: string
  structure: string
  upgrade: string
  viewStorefront: string
}

type SessionItem = {
  author: string
  delay: string
  title: keyof Pick<
    HoochCopy,
    | "productPricing"
    | "productReviews"
    | "shippingBanner"
    | "signUp"
    | "structure"
  >
}

const ltrCopy: HoochCopy = {
  admin: "Admin dashboard",
  awaiting: "Awaiting approval",
  created: "Created",
  createdAgo: "11d ago",
  credits: "20 credits left",
  dashboard: "hooch.medusajs.app",
  deploy: "Deploy",
  inProgress: "In Progress",
  live: "Live",
  newSession: "New session",
  open: "Open",
  openAdmin: "Open Admin",
  org: "Acme, Inc.",
  overview: "Overview",
  productPricing: "Product pricing update",
  productReviews: "Product reviews",
  production: "Production",
  project: "Hooch",
  review: "Review",
  search: "Search sessions",
  sessions: "Sessions",
  settings: "Settings",
  shippingBanner: "Shipping banner",
  signUp: "Newsletter sign up",
  status: "Status",
  storefront: "Storefront",
  storefrontUrl: "hooch.dk",
  structure: "New discount structure",
  upgrade: "Upgrade",
  viewStorefront: "View storefront",
}

const rtlCopy: HoochCopy = {
  admin: "لوحة الإدارة",
  awaiting: "بانتظار الموافقة",
  created: "أُنشئت",
  createdAgo: "منذ ١١ يومًا",
  credits: "٢٠ رصيدًا متبقيًا",
  dashboard: "hooch.medusajs.app",
  deploy: "نشر",
  inProgress: "قيد التنفيذ",
  live: "مباشر",
  newSession: "جلسة جديدة",
  open: "فتح",
  openAdmin: "فتح الإدارة",
  org: "شركة أكمي",
  overview: "نظرة عامة",
  productPricing: "تحديث أسعار المنتجات",
  productReviews: "مراجعات المنتجات",
  production: "الإنتاج",
  project: "هووتش",
  review: "مراجعة",
  search: "بحث الجلسات",
  sessions: "الجلسات",
  settings: "الإعدادات",
  shippingBanner: "شريط الشحن",
  signUp: "تسجيل النشرة",
  status: "الحالة",
  storefront: "واجهة المتجر",
  storefrontUrl: "hooch.dk",
  structure: "هيكل خصم جديد",
  upgrade: "ترقية",
  viewStorefront: "عرض المتجر",
}

const inProgressSessions: SessionItem[] = [
  { author: "olivermrbl", delay: "5m", title: "shippingBanner" },
  { author: "peterlgh7", delay: "3d", title: "productPricing" },
  { author: "peterlgh7", delay: "4d", title: "productReviews" },
]

const awaitingSessions: SessionItem[] = [
  { author: "peterlgh7", delay: "7d", title: "structure" },
  { author: "olivermrbl", delay: "8d", title: "signUp" },
]

export function HoochStorefrontDashboardBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={
        rtl
          ? "خلفية لوحة متجر هووتش"
          : "Hooch storefront dashboard background"
      }
      className={cn("hooch-dashboard-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="hooch-browser hooch-gap"
        data-gap="layout/composition pattern"
        data-gap-id="hooch-workspace-shell"
      >
        <AppTopbar copy={copy} rtl={rtl} />
        <Tabs
          activeIndex={0}
          ariaLabel={rtl ? "تنقل لوحة هووتش" : "Hooch dashboard navigation"}
          className="hooch-primary-tabs"
          dir={rtl ? "rtl" : "ltr"}
          items={[copy.overview, copy.settings]}
          size="sm"
          variant="underline"
        />
        <main className="hooch-main">
          <PageHeader copy={copy} />
          <ProductionCard copy={copy} />
          <SessionsBoard copy={copy} rtl={rtl} />
        </main>
      </section>
    </div>
  )
}

export function HoochStorefrontDashboardRtlBackground() {
  return <HoochStorefrontDashboardBackground rtl />
}

function AppTopbar({ copy, rtl }: { copy: HoochCopy; rtl: boolean }) {
  return (
    <header
      className="hooch-topbar hooch-gap"
      data-gap="component"
      data-gap-id="hooch-topbar-controls"
      data-gap-severity="approximation"
    >
      <div className="hooch-topbar-start">
        <Button aria-label="Workspace settings" size="icon-sm" type="button" variant="ghost">
          <SettingsIcon />
        </Button>
        <WorkspaceSwitcher label={copy.org} mark="org" />
        <WorkspaceSwitcher label={copy.project} mark="project" />
      </div>

      <div
        className="hooch-topbar-assets hooch-gap"
        data-gap="image asset"
        data-gap-id="hooch-brand-assets"
        data-gap-severity="approximation"
      >
        <Button className="hooch-credit-button" size="sm" type="button" variant="ghost">
          <span className="hooch-credit-dot" aria-hidden="true" />
          <span>{copy.credits}</span>
        </Button>
        <Button className="hooch-upgrade-button" size="sm" type="button" variant="ghost">
          {copy.upgrade}
        </Button>
        <Button aria-label="Dismiss upgrade" size="icon-sm" type="button" variant="ghost">
          <XIcon />
        </Button>
        <Button aria-label={rtl ? "التنبيهات" : "Notifications"} size="icon-sm" type="button" variant="ghost">
          <BellIcon />
        </Button>
        <Button aria-label={rtl ? "المساعدة" : "Help"} size="icon-sm" type="button" variant="ghost">
          <CircleHelpIcon />
        </Button>
        <Button aria-label={rtl ? "حساب المستخدم" : "User account"} size="icon-sm" type="button" variant="ghost">
          <Avatar size="2xs">
            <AvatarFallback size="2xs">PG</AvatarFallback>
          </Avatar>
        </Button>
      </div>
    </header>
  )
}

function WorkspaceSwitcher({ label, mark }: { label: string; mark: "org" | "project" }) {
  return (
    <Button className="hooch-workspace-switcher" size="sm" type="button" variant="ghost">
      <span className={cn("hooch-switcher-mark", `is-${mark}`)} aria-hidden="true" />
      <span>{label}</span>
      <ChevronDownIcon data-icon="inline-end" />
    </Button>
  )
}

function PageHeader({ copy }: { copy: HoochCopy }) {
  return (
    <header className="hooch-page-header">
      <div className="hooch-title-lockup">
        <Button aria-label="Back" size="icon-xs" type="button" variant="ghost">
          <ChevronLeftIcon data-rtl-flip="true" />
        </Button>
        <h1>{copy.project}</h1>
      </div>

      <div className="hooch-page-actions">
        <Button size="sm" type="button" variant="outline">
          <PlusIcon data-icon="inline-start" />
          {copy.newSession}
        </Button>
        <Button aria-label="Project actions" size="icon-sm" type="button" variant="outline">
          <MoreHorizontalIcon />
        </Button>
      </div>
    </header>
  )
}

function ProductionCard({ copy }: { copy: HoochCopy }) {
  return (
    <section
      aria-label={copy.production}
      className="hooch-production-card hooch-gap"
      data-gap="component"
      data-gap-id="hooch-production-card"
    >
      <div className="hooch-storefront-preview">
        <img
          alt=""
          src="/references/hooch-storefront-preview.png"
        />
      </div>

      <div className="hooch-production-detail">
        <h2>{copy.production}</h2>
        <dl className="hooch-production-fields">
          <div>
            <dt>{copy.storefront}</dt>
            <dd>{copy.storefrontUrl}</dd>
          </div>
          <div>
            <dt>{copy.admin}</dt>
            <dd>{copy.dashboard}</dd>
          </div>
        </dl>

        <div className="hooch-production-meta">
          <div>
            <span>{copy.status}</span>
            <Badge badgeStyle="light" color="green" size="sm" type="dot">
              {copy.live}
            </Badge>
          </div>
          <div>
            <span>{copy.created}</span>
            <span className="hooch-created-by">
              <Avatar size="2xs">
                <AvatarFallback size="2xs">PG</AvatarFallback>
              </Avatar>
              <strong>peterlgh7</strong>
              <span>·</span>
              <span>{copy.createdAgo}</span>
            </span>
          </div>
        </div>

        <footer className="hooch-production-actions">
          <Button size="sm" type="button" variant="outline">
            {copy.openAdmin}
          </Button>
          <Button size="sm" type="button" variant="outline">
            {copy.viewStorefront}
          </Button>
        </footer>
      </div>
    </section>
  )
}

function SessionsBoard({ copy, rtl }: { copy: HoochCopy; rtl: boolean }) {
  return (
    <section
      aria-label={copy.sessions}
      className="hooch-session-panel hooch-gap"
      data-gap="component"
      data-gap-id="hooch-session-board"
    >
      <header className="hooch-session-header">
        <h2>{copy.sessions}</h2>
        <Input
          className="hooch-session-search"
          controlClassName="hooch-session-search-control"
          hasHelperText={false}
          hasInformationIcon={false}
          hasLabel={false}
          leadingIcon={<SearchIcon />}
          placeholder={copy.search}
          readOnly
          size="md"
        />
      </header>

      <div
        className="hooch-session-columns hooch-gap"
        data-gap="component"
        data-gap-id="hooch-session-rows"
        data-gap-severity="approximation"
      >
        <SessionColumn
          count={3}
          copy={copy}
          items={inProgressSessions}
          title={copy.inProgress}
          tone="neutral"
          rtl={rtl}
        />
        <SessionColumn
          count={2}
          copy={copy}
          items={awaitingSessions}
          title={copy.awaiting}
          tone="warning"
          rtl={rtl}
        />
      </div>
    </section>
  )
}

function SessionColumn({
  copy,
  count,
  items,
  rtl,
  title,
  tone,
}: {
  copy: HoochCopy
  count: number
  items: SessionItem[]
  rtl: boolean
  title: string
  tone: "neutral" | "warning"
}) {
  return (
    <section className="hooch-session-column" aria-label={title}>
      <header className="hooch-column-header">
        <span className={cn("hooch-column-icon", `is-${tone}`)} aria-hidden="true" />
        <strong>{title}</strong>
        <span>{count}</span>
      </header>
      <div className="hooch-session-list">
        {items.map((item) => (
          <SessionRow copy={copy} item={item} key={item.title} rtl={rtl} />
        ))}
      </div>
    </section>
  )
}

function SessionRow({
  copy,
  item,
  rtl,
}: {
  copy: HoochCopy
  item: SessionItem
  rtl: boolean
}) {
  const awaiting = item.title === "structure" || item.title === "signUp"
  const delay = rtl
    ? item.delay.replace("m", " د").replace("d", " ي")
    : item.delay

  return (
    <article className="hooch-session-row">
      <div>
        <h3>{copy[item.title]}</h3>
        <p>
          {rtl ? `منذ ${delay} بواسطة ${item.author}` : `${delay} ago by ${item.author}`}
        </p>
      </div>
      <div className="hooch-session-actions">
        {awaiting ? (
          <>
            <Button size="sm" type="button" variant="outline">
              {copy.review}
            </Button>
            <Button size="sm" type="button">
              {copy.deploy}
            </Button>
          </>
        ) : (
          <>
            <Button size="sm" type="button" variant="outline">
              {copy.open}
            </Button>
            <Button aria-label="Session actions" size="icon-sm" type="button" variant="outline">
              <MoreHorizontalIcon />
            </Button>
          </>
        )}
      </div>
    </article>
  )
}
