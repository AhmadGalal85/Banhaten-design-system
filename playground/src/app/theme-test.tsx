import * as React from "react"
import {
  ActivityIcon,
  ArrowRightIcon,
  BarChart3Icon,
  BellIcon,
  CalendarIcon,
  CameraIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDollarSignIcon,
  ClockIcon,
  Code2Icon,
  CopyIcon,
  CreditCardIcon,
  DatabaseIcon,
  DollarSignIcon,
  DownloadIcon,
  FileIcon,
  FileTextIcon,
  GaugeIcon,
  HomeIcon,
  ImageIcon,
  KeyRoundIcon,
  LandmarkIcon,
  LinkIcon,
  ListChecksIcon,
  LoaderCircleIcon,
  MailIcon,
  MicIcon,
  MoreHorizontalIcon,
  PackageIcon,
  PanelLeftIcon,
  PlusIcon,
  QrCodeIcon,
  RefreshCwIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  StarIcon,
  TargetIcon,
  UploadCloudIcon,
  UploadIcon,
  UserPlusIcon,
  UsersIcon,
  XIcon,
  ZapIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ExampleCardComponent = () => React.ReactElement

const pageOneColumns: ExampleCardComponent[][] = [
  [
    ContributionHistoryCard,
    DistributeTrackCard,
    MobileQrCard,
    DividendIncomeCard,
    DollarCostCard,
    SyncingCard,
  ],
  [
    PayoutThresholdCard,
    ClaimableBalanceCard,
    PreferencesCard,
    GoalDonutCard,
    KitchenIslandCard,
  ],
  [
    SavingsTargetsCard,
    RecentTransactionsCard,
    SideNavigationCard,
    SupportFaqCard,
  ],
  [
    BuyInvestmentCard,
    PaymentsListCard,
    FrontDoorCard,
    HoldingsCard,
  ],
  [
    AccountAccessCard,
    MiniCreditCard,
    TransferFundsCard,
    CoverArtCard,
  ],
  [
    ReceivingMethodCard,
    PowerUsageCard,
    ConnectBankCard,
    UpcomingPaymentsCard,
    LivingRoomCard,
  ],
  [
    StockPerformanceCard,
    ExploreCatalogCard,
    SetMilestoneCard,
    SocialLinksCard,
    NotificationsCard,
  ],
]

const pageTwoColumns: ExampleCardComponent[][] = [
  [TypeScaleCard, CodespacesCard, InvoiceCard],
  [ControlStatesCard, ObservatoryCard, ShippingAddressCard],
  [EnvironmentVariablesCard, TrafficChannelsCard, InviteTeamCard, VercelAgentCard],
  [SkeletonPreviewCard, BrowserShareCard, NoTeamCard, ReportBugCard, ContributorsCard],
  [TopicFeedbackCard, AppointmentCard, SleepReportCard, ProfileCard],
  [FitnessSummaryCard, FileUploadCard, AnalyticsCard, CycleCard, ShortcutsCard],
  [AlertedCard, AudioWaveCard, VisitorsCard, ContributionsActivityCard, NotFoundCard],
]

const testPages = [pageOneColumns, pageTwoColumns]

export function ThemeTestPage() {
  const [activePage, setActivePage] = React.useState(0)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const pageRefs = React.useRef<(HTMLElement | null)[]>([])

  const scrollToPage = (index: number) => {
    const scrollContainer = scrollRef.current
    const page = pageRefs.current[index]

    if (!scrollContainer || !page) return

    scrollContainer.scrollTo({
      behavior: "smooth",
      left: index === 0 ? 0 : page.offsetLeft,
      top: 0,
    })
    setActivePage(index)
  }

  const handleScroll = () => {
    const scrollContainer = scrollRef.current

    if (!scrollContainer) return

    const nextPage = pageRefs.current.reduce(
      (closest, page, index) => {
        if (!page) return closest

        const distance = Math.abs(page.offsetLeft - scrollContainer.scrollLeft)

        return distance < closest.distance ? { distance, index } : closest
      },
      { distance: Number.POSITIVE_INFINITY, index: 0 }
    )

    if (nextPage.index !== activePage) {
      setActivePage(nextPage.index)
    }
  }

  return (
    <section
      id="theme-test"
      className="relative h-[calc(100vh-3.5rem)] min-h-[42rem] overflow-hidden bg-muted/55 text-foreground"
      aria-labelledby="theme-test-title"
      style={{ height: "calc(100vh - 3.5rem)", minHeight: "42rem" }}
    >
      <h1 id="theme-test-title" className="sr-only">
        Theme Test
      </h1>

      <div
        ref={scrollRef}
        className="h-full overflow-auto px-5 py-5 [scrollbar-gutter:stable] md:px-8 md:py-8"
        onScroll={handleScroll}
      >
        <div className="flex w-max items-start gap-8 pb-24">
          {testPages.map((columns, pageIndex) => (
            <section
              aria-label={`Theme test examples page ${pageIndex + 1}`}
              className="grid shrink-0 scroll-ms-5 items-start gap-8 md:scroll-ms-8"
              key={pageIndex}
              ref={(node) => {
                pageRefs.current[pageIndex] = node
              }}
              style={{ gridTemplateColumns: `repeat(${columns.length}, 18rem)` }}
            >
              {columns.map((cards, columnIndex) => (
                <div className="grid gap-8" key={columnIndex}>
                  {cards.map((Card, cardIndex) => (
                    <Card key={`${pageIndex}-${columnIndex}-${cardIndex}`} />
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>

      <div
        className="pointer-events-auto absolute z-30 inline-flex items-center gap-1 rounded-full border border-border bg-popover/95 p-1 text-xs font-semibold text-popover-foreground shadow-lg backdrop-blur"
        aria-label="Theme test pages"
        role="group"
        style={{ bottom: 20, left: "50%", transform: "translateX(-50%)" }}
      >
        {testPages.map((_, index) => (
          <button
            aria-current={activePage === index ? "page" : undefined}
            className={cn(
              "h-8 rounded-full px-3 transition-colors",
              activePage === index
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
            key={index}
            type="button"
            onClick={() => scrollToPage(index)}
          >
            {String(index + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </section>
  )
}

function ThemeCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <article
      className={cn(
        "overflow-hidden rounded-[var(--bh-radius-xl-10)] border border-border bg-card text-card-foreground shadow-[0_1px_2px_rgb(0_0_0/0.06)]",
        "dark:shadow-[0_1px_2px_rgb(0_0_0/0.3)]",
        className
      )}
    >
      {children}
    </article>
  )
}

function CardBody({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={cn("p-5", className)}>{children}</div>
}

function CardTitle({
  action,
  description,
  eyebrow,
  title,
}: {
  action?: React.ReactNode
  description?: string
  eyebrow?: string
  title: string
}) {
  return (
    <div className="flex min-w-0 items-start justify-between gap-3">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-normal text-muted-foreground">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-sm font-semibold tracking-normal text-card-foreground">
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

function IconBubble({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--bh-radius-xl-10)] bg-muted text-muted-foreground",
        className
      )}
    >
      {children}
    </span>
  )
}

function SoftField({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-h-8 items-center justify-between gap-3 rounded-[var(--bh-control-default)] bg-muted/70 px-3 text-xs font-medium text-card-foreground",
        className
      )}
    >
      {children}
    </div>
  )
}

function CardButton({
  children,
  className,
  variant = "default",
}: {
  children: React.ReactNode
  className?: string
  variant?: "default" | "outline" | "secondary" | "ghost"
}) {
  return (
    <Button className={cn("w-full", className)} size="sm" type="button" variant={variant}>
      {children}
    </Button>
  )
}

function TinyButton({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode
  className?: string
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}) {
  return (
    <button
      className={cn(
        "inline-flex h-7 items-center justify-center rounded-full border border-border bg-background px-3 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted",
        className
      )}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function RangeMock({ value = 55 }: { value?: number }) {
  return (
    <div className="relative h-2 rounded-full bg-muted">
      <span
        className="absolute inset-y-0 start-0 rounded-full bg-foreground"
        style={{ width: `${value}%` }}
      />
      <span
        className="absolute top-1/2 size-4 -translate-y-1/2 rounded-full border border-border bg-background shadow-sm"
        style={{ insetInlineStart: `calc(${value}% - 0.5rem)` }}
      />
    </div>
  )
}

function BarChart({
  labels,
  values,
}: {
  labels?: string[]
  values: number[]
}) {
  return (
    <div className="mt-5">
      <div className="flex h-28 items-end gap-3">
        {values.map((value, index) => (
          <span
            aria-hidden="true"
            className="flex-1 rounded-t-[var(--bh-radius-md-6)] bg-muted-foreground/60"
            key={index}
            style={{ height: `${value}%` }}
          />
        ))}
      </div>
      {labels ? (
        <div className="mt-2 grid text-center text-[10px] font-medium text-muted-foreground" style={{ gridTemplateColumns: `repeat(${labels.length},1fr)` }}>
          {labels.map((label, index) => (
            <span key={`${label}-${index}`}>{label}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function MiniBars({ values }: { values: readonly number[] }) {
  return (
    <span className="inline-flex h-5 items-end gap-1">
      {values.map((value, index) => (
        <span
          className="w-3 rounded-t-sm bg-muted-foreground/70"
          key={index}
          style={{ height: `${value}%` }}
        />
      ))}
    </span>
  )
}

function Sparkline({
  className,
  path = "M0 48 C35 32 58 38 78 30 C112 14 128 60 158 42 C186 24 208 26 240 18",
}: {
  className?: string
  path?: string
}) {
  return (
    <svg
      aria-hidden="true"
      className={cn("h-24 w-full text-muted-foreground/45", className)}
      viewBox="0 0 240 80"
      fill="none"
    >
      <path d={path} stroke="currentColor" strokeWidth="3" />
      <path d={`${path} L240 80 L0 80 Z`} fill="currentColor" opacity="0.08" />
    </svg>
  )
}

function Donut({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div
      className="mx-auto grid size-32 place-items-center rounded-full"
      style={{
        background:
          "conic-gradient(var(--foreground) 0 72%, hsl(var(--muted)) 72% 100%)",
      }}
    >
      <div className="grid size-20 place-items-center rounded-full bg-card text-center">
        <span className="block text-lg font-bold">{value}</span>
        <span className="block text-[10px] font-medium text-muted-foreground">{label}</span>
      </div>
    </div>
  )
}

function ListRow({
  icon,
  label,
  meta,
  value,
}: {
  icon?: React.ReactNode
  label: string
  meta?: string
  value?: string
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-[var(--bh-radius-lg-8)] px-1 py-2">
      {icon ? <IconBubble className="size-8">{icon}</IconBubble> : null}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-card-foreground">{label}</p>
        {meta ? <p className="truncate text-[11px] text-muted-foreground">{meta}</p> : null}
      </div>
      {value ? (
        <span className="shrink-0 text-xs font-semibold text-card-foreground">
          {value}
        </span>
      ) : null}
    </div>
  )
}

function ContributionHistoryCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          title="Contribution History"
          description="Last 6 months of activity"
        />
        <BarChart labels={["Dec", "Jan", "Feb", "Mar", "Apr", "May"]} values={[55, 72, 62, 86, 52, 92]} />
        <div className="mt-5 grid grid-cols-2 gap-3">
          <SoftField className="grid min-h-20 content-center items-start">
            <span className="text-[10px] uppercase text-muted-foreground">Upcoming</span>
            <span className="text-sm font-bold">May 25, 2024</span>
            <span className="text-[11px] text-muted-foreground">$1,000 scheduled</span>
          </SoftField>
          <SoftField className="grid min-h-20 content-center items-start">
            <span className="text-[10px] uppercase text-muted-foreground">Auto-save plan</span>
            <span className="text-sm font-bold">Accelerated</span>
            <span className="text-[11px] text-muted-foreground">Recurring weekly</span>
          </SoftField>
        </div>
        <CardButton className="mt-4">View Full Report</CardButton>
      </CardBody>
    </ThemeCard>
  )
}

function PayoutThresholdCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={
            <TinyButton className="size-7 px-0" aria-label="Close">
              <XIcon className="size-3.5" />
            </TinyButton>
          }
          title="Payout Threshold"
          description="Set the minimum balance required before a payout is triggered."
        />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">
            Preferred Currency
            <SoftField>
              <span>USD - United States Dollar</span>
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </SoftField>
          </label>
          <div className="grid gap-3">
            <div className="flex items-end justify-between gap-3">
              <span className="text-xs font-semibold">Minimum Payout Amount</span>
              <span className="text-2xl font-bold">$2500.00</span>
            </div>
            <RangeMock value={30} />
            <div className="flex justify-between text-[11px] text-muted-foreground">
              <span>$50 (MIN)</span>
              <span>$10,000 (MAX)</span>
            </div>
          </div>
          <label className="grid gap-1.5 text-xs font-semibold">
            Notes
            <div className="min-h-20 rounded-[var(--bh-control-default)] bg-muted/70 p-3 text-[11px] font-medium text-muted-foreground">
              Add any notes for this payout configuration...
            </div>
          </label>
        </div>
        <CardButton className="mt-4">Save Threshold</CardButton>
      </CardBody>
    </ThemeCard>
  )
}

function SavingsTargetsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<TinyButton>New Goal</TinyButton>}
          title="Savings Targets"
          description="Active milestones for 2024"
        />
        <div className="mt-5 grid gap-5 rounded-[var(--bh-radius-xl-10)] bg-muted/40 p-4">
          <SavingsTarget label="Retirement" amount="$420,000" percent="65% achieved" value="72" target="$273,000" />
          <SavingsTarget label="Real Estate" amount="$85,000" percent="32% achieved" value="38" target="$27,200" />
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          You have not met your targets for this year.
        </p>
      </CardBody>
    </ThemeCard>
  )
}

function SavingsTarget({
  amount,
  label,
  percent,
  target,
  value,
}: {
  amount: string
  label: string
  percent: string
  target: string
  value: string
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-normal text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold">{amount}</p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
        <span className="block h-full rounded-full bg-foreground" style={{ width: `${value}%` }} />
      </div>
      <div className="mt-2 flex justify-between text-[11px] font-semibold text-muted-foreground">
        <span>{percent}</span>
        <span>{target}</span>
      </div>
    </div>
  )
}

function BuyInvestmentCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Buy Investment" />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">
            Amount to Invest
            <SoftField>$ 1,000.00</SoftField>
          </label>
          <label className="grid gap-1.5 text-xs font-semibold">
            Order Type
            <SoftField>
              <span>Market Order</span>
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </SoftField>
          </label>
          <p className="text-xs leading-5 text-muted-foreground">
            Market orders execute at the current price.
          </p>
          <div className="grid gap-2 border-t border-border pt-3 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Shares</span>
              <span className="font-semibold">1.95</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Buying Power</span>
              <span className="font-semibold">$12,450.00</span>
            </div>
          </div>
        </div>
        <CardButton className="mt-4">Review Order</CardButton>
        <p className="mt-3 text-center text-[11px] leading-4 text-muted-foreground">
          Trades are typically executed within minutes during market hours.
        </p>
      </CardBody>
    </ThemeCard>
  )
}

function AccountAccessCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          title="Account Access"
          description="Update your credentials or re-authenticate."
        />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">
            Email Address
            <SoftField>artist@studio.inc</SoftField>
          </label>
          <label className="grid gap-1.5 text-xs font-semibold">
            Current Password
            <SoftField>
              <span>************</span>
              <span className="text-[10px] uppercase text-muted-foreground">Forgot?</span>
            </SoftField>
          </label>
          <CardButton>
            <ShieldCheckIcon data-icon="inline-start" className="size-4" />
            Update Security
          </CardButton>
          <div className="flex items-center gap-3 rounded-[var(--bh-radius-lg-8)] bg-muted/60 p-3">
            <BellIcon className="size-4 text-destructive" />
            <div className="min-w-0">
              <p className="text-xs font-semibold">Danger Zone</p>
              <p className="truncate text-[11px] text-muted-foreground">
                Archive account and remove...
              </p>
            </div>
            <ArrowRightIcon className="ms-auto size-4 text-muted-foreground" />
          </div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ReceivingMethodCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<TinyButton className="size-7 px-0"><XIcon className="size-3.5" /></TinyButton>}
          eyebrow="Payout Preferences"
          title="Receiving Method"
        />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">
            Account Holder Name
            <SoftField>Synthetic Horizons Music LLC</SoftField>
          </label>
          <div className="grid gap-2 text-xs font-semibold">
            Receiving Method
            <div className="grid grid-cols-2 gap-2">
              <MethodTile active title="Bank Transfer" subtitle="SWIFT / IBAN" />
              <MethodTile title="PayPal" subtitle="Instant Payout" />
            </div>
          </div>
          <label className="grid gap-1.5 text-xs font-semibold">
            IBAN / Account Number
            <SoftField>DE89 3704 0044 ....</SoftField>
          </label>
          <CardButton variant="secondary">Save Payout Settings</CardButton>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function MethodTile({
  active,
  subtitle,
  title,
}: {
  active?: boolean
  subtitle: string
  title: string
}) {
  return (
    <div
      className={cn(
        "grid min-h-16 gap-1 rounded-[var(--bh-radius-lg-8)] border p-3",
        active ? "border-foreground" : "border-border"
      )}
    >
      <span className="flex items-center gap-2 text-xs font-semibold">
        <span className={cn("size-3 rounded-full border", active ? "border-4 border-foreground" : "border-muted-foreground/30")} />
        {title}
      </span>
      <span className="text-[10px] text-muted-foreground">{subtitle}</span>
    </div>
  )
}

function StockPerformanceCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Stock Performance" description="6-month price history." />
        <label className="mt-5 grid gap-1.5 text-xs font-semibold">
          Ticker
          <SoftField>
            <span>VOO</span>
            <ChevronDownIcon className="size-4 text-muted-foreground" />
          </SoftField>
        </label>
        <div className="mt-5 rounded-[var(--bh-radius-lg-8)] border-t border-dashed border-border pt-5">
          <Sparkline />
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function DistributeTrackCard() {
  return (
    <ThemeCard>
      <CardBody className="grid min-h-56 place-items-center text-center">
        <IconBubble>
          <PlusIcon className="size-4" />
        </IconBubble>
        <div>
          <h2 className="text-sm font-semibold">Distribute Track</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Upload your first master to start reaching listeners on Spotify,
            Apple Music, and more.
          </p>
        </div>
        <Button size="sm" type="button">Create Release</Button>
      </CardBody>
    </ThemeCard>
  )
}

function ClaimableBalanceCard() {
  return (
    <ThemeCard>
      <CardBody>
        <p className="text-xs font-medium text-muted-foreground">Claimable Balance</p>
        <p className="mt-1 text-4xl font-medium tracking-normal">$0.00</p>
        <Badge badgeStyle="light" color="amber" type="dot">Pending Setup</Badge>
        <div className="mt-5 grid gap-3 rounded-[var(--bh-radius-lg-8)] bg-muted/50 p-4 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Net Royalties</span>
            <span className="font-semibold">$0.00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Processing Fee</span>
            <span className="font-semibold">-$0.00</span>
          </div>
          <div className="flex justify-between border-t border-border pt-3">
            <span className="text-muted-foreground">Total Ready to Claim</span>
            <span className="font-semibold">$0.00 USD</span>
          </div>
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          Once your bank is connected, balances over $10.00 are automatically
          eligible for monthly distribution.
        </p>
      </CardBody>
    </ThemeCard>
  )
}

function RecentTransactionsCard() {
  const rows = [
    ["Blue Bottle Coffee", "Food & Drink", "Today, 10:24 AM", "-$6.50"],
    ["Whole Foods Market", "Groceries", "Yesterday", "-$142.30"],
    ["Stripe Payout", "Income", "Oct 12", "+$4,200.00"],
    ["Uber Technologies", "Transport", "Oct 11", "-$24.10"],
    ["Netflix Subscription", "Entertainment", "Oct 10", "-$19.99"],
  ]

  return (
    <ThemeCard>
      <CardBody>
        <CardTitle action={<TinyButton>View All</TinyButton>} title="Recent Transactions" description="Your latest account activity." />
        <div className="mt-5 divide-y divide-border">
          {rows.map(([label, meta, date, value], index) => (
            <div className="flex items-center gap-3 py-3" key={label}>
              <IconBubble className="size-8">
                {[ShoppingBagIcon, CreditCardIcon, LandmarkIcon, GaugeIcon, CalendarIcon].map((Icon, iconIndex) =>
                  iconIndex === index ? <Icon className="size-4" key={iconIndex} /> : null
                )}
              </IconBubble>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{label}</p>
                <p className="truncate text-[11px] text-muted-foreground">{meta}</p>
              </div>
              <span className="hidden text-[11px] text-muted-foreground sm:inline">{date}</span>
              <span className={cn("text-xs font-bold", value.startsWith("+") && "text-emerald-600 dark:text-emerald-400")}>{value}</span>
              <MoreHorizontalIcon className="size-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function MiniCreditCard() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <ThemeCard>
        <CardBody className="p-4">
          <p className="text-[11px] text-muted-foreground">Card Balance</p>
          <p className="text-xl font-bold">US$12.94</p>
          <p className="text-[11px] text-muted-foreground">US$11,337.06 Available</p>
        </CardBody>
      </ThemeCard>
      <ThemeCard>
        <CardBody className="p-4">
          <p className="text-[11px] text-muted-foreground">Payment Due</p>
          <p className="text-xl font-bold">1 Apr</p>
          <TinyButton className="mt-2 w-full">Pay Early</TinyButton>
        </CardBody>
      </ThemeCard>
      <ThemeCard className="col-span-2">
        <CardBody className="p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] text-muted-foreground">Yearly Activity</p>
            <Badge badgeStyle="light" color="green">+US$0.25 Daily Cash</Badge>
          </div>
          <BarChart labels={["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]} values={[34, 45, 33, 52, 42, 38, 55, 35, 48, 60, 39, 72]} />
        </CardBody>
      </ThemeCard>
    </div>
  )
}

function PowerUsageCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Power Usage" description="Whole Home" />
        <BarChart labels={["6a", "8a", "10a", "12p", "2p", "4p", "6p", "8p"]} values={[24, 55, 62, 48, 68, 58, 76, 65]} />
        <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-muted-foreground">Currently Using</p>
            <p className="text-lg font-bold">3.4 kW</p>
          </div>
          <div>
            <p className="text-muted-foreground">Solar Gen</p>
            <p className="text-lg font-bold text-muted-foreground">+1.2 kW</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-xs text-muted-foreground">Battery Level</span>
          <div className="h-2 flex-1 rounded-full bg-muted">
            <span className="block h-full w-[85%] rounded-full bg-foreground" />
          </div>
          <span className="text-xs font-bold">85%</span>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ExploreCatalogCard() {
  return (
    <ThemeCard>
      <CardBody className="grid min-h-52 place-items-center text-center">
        <IconBubble><ActivityIcon className="size-4" /></IconBubble>
        <div>
          <h2 className="text-sm font-semibold">Explore Catalog</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Check your ISRC codes, metadata, and visual assets before going live.
          </p>
        </div>
        <Button size="sm" type="button">View Catalog</Button>
      </CardBody>
    </ThemeCard>
  )
}

function MobileQrCard() {
  return (
    <ThemeCard>
      <CardBody className="grid place-items-center text-center">
        <div className="rounded-[var(--bh-radius-xl-10)] bg-background p-3 shadow-sm">
          <QrPattern />
        </div>
        <h2 className="mt-5 text-sm font-semibold">Scan to connect your mobile device</h2>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Open the Ledger mobile app and scan this code to link your device.
        </p>
        <Button className="mt-4 w-full" size="sm" type="button" variant="secondary">Got it</Button>
      </CardBody>
    </ThemeCard>
  )
}

function QrPattern() {
  const filled = new Set([
    0, 1, 2, 4, 6, 8, 10, 11, 12, 13, 15, 18, 20, 22, 25, 26, 27, 29, 31, 32,
    34, 38, 41, 42, 43, 45, 48, 50, 52, 53, 55, 56, 60, 62, 64, 67, 69, 70,
    72, 73, 77, 78, 81, 83, 85, 87, 88, 90, 91, 94, 96, 97, 99, 101, 104,
    106, 109, 111, 112, 113, 116, 119, 120, 122, 123, 126, 128, 130, 132,
    134, 135, 137, 140, 141, 142, 144, 147, 149, 151, 153, 156, 157, 158,
    160, 162, 164, 166, 167, 168,
  ])

  return (
    <div className="grid size-36 grid-cols-[repeat(13,1fr)] gap-1 bg-background">
      {Array.from({ length: 169 }).map((_, index) => (
        <span
          className={cn("rounded-[1px]", filled.has(index) ? "bg-foreground" : "bg-transparent")}
          key={index}
        />
      ))}
    </div>
  )
}

function PreferencesCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<TinyButton className="size-7 px-0"><XIcon className="size-3.5" /></TinyButton>}
          title="Preferences"
          description="Manage your account settings and notifications."
        />
        <div className="mt-5 grid gap-4">
          <label className="grid gap-1.5 text-xs font-semibold">
            Default Currency
            <SoftField>
              <span>USD - United States Dollar</span>
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </SoftField>
          </label>
          <SwitchRow label="Public Statistics" description="Allow others to see your total stream count and listening activity" active />
          <SwitchRow label="Email Notifications" description="Monthly royalty reports and distribution updates" active />
          <div className="flex justify-between gap-2">
            <TinyButton>Reset</TinyButton>
            <Button size="sm" type="button">Save Preferences</Button>
          </div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function SwitchRow({
  active,
  description,
  label,
}: {
  active?: boolean
  description: string
  label: string
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-border pt-3">
      <div className="min-w-0">
        <p className="text-xs font-semibold">{label}</p>
        <p className="mt-1 text-[11px] leading-4 text-muted-foreground">{description}</p>
      </div>
      <span className={cn("mt-1 flex h-5 w-9 rounded-full p-0.5", active ? "justify-end bg-foreground" : "justify-start bg-muted")}>
        <span className="size-4 rounded-full bg-background" />
      </span>
    </div>
  )
}

function SideNavigationCard() {
  const left = ["Dashboard", "Transactions", "Investments", "Accounts", "Spending", "Goals", "Budget", "Reports", "Documents"]
  const right = ["Profile", "Billing", "Notifications", "Security", "Appearance", "Help Center", "Contact Us", "Documentation", "Status"]

  return (
    <div className="grid grid-cols-2 gap-3">
      {[left, right].map((items, groupIndex) => (
        <ThemeCard key={groupIndex}>
          <CardBody className="p-3">
            <p className="mb-2 px-2 text-[10px] font-semibold uppercase text-muted-foreground">
              {groupIndex === 0 ? "Overview" : "Account"}
            </p>
            <div className="grid gap-1">
              {items.map((item, index) => (
                <span
                  className={cn(
                    "flex h-7 items-center gap-2 rounded-[var(--bh-radius-md-6)] px-2 text-[11px] font-medium",
                    index === 0 ? "bg-muted text-foreground" : "text-muted-foreground"
                  )}
                  key={item}
                >
                  <PanelLeftIcon className="size-3.5" />
                  {item}
                </span>
              ))}
            </div>
          </CardBody>
        </ThemeCard>
      ))}
    </div>
  )
}

function PaymentsListCard() {
  const items = [
    ["Change transfer limit", "Adjust how much you can send from your balance."],
    ["Scheduled transfers", "Set up a transfer to send at a later date."],
    ["Direct Debits", "Set up and manage regular payments."],
    ["Recurring card payments", "Manage your repeated card transactions."],
  ]

  return (
    <ThemeCard>
      <CardBody>
        <div className="mb-4 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span>Home</span>
          <ChevronRightIcon className="size-3" />
          <span>...</span>
          <ChevronRightIcon className="size-3" />
          <span className="font-semibold text-foreground">Payments</span>
        </div>
        <div className="grid gap-3">
          {items.map(([title, description], index) => (
            <div className="flex items-center gap-3 rounded-[var(--bh-radius-lg-8)] bg-muted/45 p-4" key={title}>
              {[GaugeIcon, CalendarIcon, RefreshCwIcon, RefreshCwIcon].map((Icon, iconIndex) =>
                iconIndex === index ? <Icon className="size-4 text-muted-foreground" key={iconIndex} /> : null
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold">{title}</p>
                <p className="mt-1 text-[11px] leading-4 text-muted-foreground">{description}</p>
              </div>
              <ChevronRightIcon className="size-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function TransferFundsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<TinyButton className="size-7 px-0"><XIcon className="size-3.5" /></TinyButton>}
          title="Transfer Funds"
          description="Move money between your connected accounts."
        />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">
            Amount to Transfer
            <SoftField>$ 1,200.00</SoftField>
          </label>
          <label className="grid gap-1.5 text-xs font-semibold">
            From Account
            <SoftField>
              <span>Main Checking (-8402) - $12,450.00</span>
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </SoftField>
          </label>
          <label className="grid gap-1.5 text-xs font-semibold">
            To Account
            <SoftField>
              <span>High Yield Savings (-1192) - $42,100.00</span>
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </SoftField>
          </label>
          <div className="grid gap-2 rounded-[var(--bh-radius-lg-8)] bg-muted/40 p-3 text-xs">
            <div className="flex justify-between"><span className="text-muted-foreground">Estimated arrival</span><span className="font-semibold">Today, Apr 14</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Transaction fee</span><span className="font-semibold">$0.00</span></div>
            <div className="flex justify-between border-t border-border pt-2"><span className="font-semibold">Total amount</span><span className="font-semibold">$1,200.00</span></div>
          </div>
          <CardButton>Confirm Transfer</CardButton>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function CoverArtCard() {
  return (
    <ThemeCard>
      <CardBody>
        <p className="mb-3 text-[10px] font-semibold uppercase text-muted-foreground">Cover Art</p>
        <div className="grid h-56 place-items-center rounded-[var(--bh-radius-xl-10)] border border-border bg-background">
          <ImageIcon className="size-8 text-muted-foreground/70" />
        </div>
        <Button className="mt-4 w-full" size="sm" type="button" variant="secondary">Upload Artwork</Button>
        <p className="mt-2 text-center text-[10px] leading-4 text-muted-foreground">
          Minimum 3000 x 3000px<br />JPEG or PNG only
        </p>
      </CardBody>
    </ThemeCard>
  )
}

function ConnectBankCard() {
  return (
    <ThemeCard>
      <CardBody className="grid min-h-56 place-items-center text-center">
        <IconBubble><CreditCardIcon className="size-4" /></IconBubble>
        <div>
          <h2 className="text-sm font-semibold">Connect Bank</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Link your payout method to receive monthly royalty distributions automatically.
          </p>
        </div>
        <Button size="sm" type="button">Set Up Payouts</Button>
      </CardBody>
    </ThemeCard>
  )
}

function UpcomingPaymentsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Upcoming Payments" description="Select a date to view scheduled payments." />
        <div className="mt-5 rounded-[var(--bh-radius-xl-10)] border border-border p-4">
          <div className="mb-4 flex items-center justify-between">
            <ChevronLeftIcon className="size-4 text-muted-foreground" />
            <p className="text-xs font-semibold">June 2026</p>
            <ChevronRightIcon className="size-4 text-muted-foreground" />
          </div>
          <CalendarGrid />
        </div>
        <ListRow label="Netflix Subscription" meta="Apr 15, 2024" value="$19.99" />
        <ListRow label="Rent Payment" meta="Apr 1, 2024" value="$2,400.00" />
        <ListRow label="Auto Insurance" meta="Apr 22, 2024" value="$186.00" />
      </CardBody>
    </ThemeCard>
  )
}

function CalendarGrid() {
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
  const numbers = ["31", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "1", "2", "3", "4"]

  return (
    <div
      className="grid gap-1 text-center text-[11px]"
      style={{ gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}
    >
      {days.map((day) => (
        <span className="font-medium text-muted-foreground" key={day}>{day}</span>
      ))}
      {numbers.map((number, index) => (
        <span
          className={cn(
            "grid size-7 place-items-center rounded-full font-medium",
            number === "11" && index > 10 ? "bg-foreground text-background" : "text-card-foreground"
          )}
          key={`${number}-${index}`}
        >
          {number}
        </span>
      ))}
    </div>
  )
}

function SocialLinksCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Social Links" />
        <div className="mt-5 grid gap-3">
          {["Spotify Artist URL", "Instagram Handle", "SoundCloud URL", "Website"].map((label, index) => (
            <label className="grid gap-1.5 text-xs font-semibold" key={label}>
              {label}
              <SoftField>
                {[LinkIcon, MailIcon, LinkIcon, HomeIcon].map((Icon, iconIndex) =>
                  iconIndex === index ? <Icon className="size-3.5 text-muted-foreground" key={iconIndex} /> : null
                )}
                <span className="truncate text-muted-foreground">
                  {["spotify.com/artist/3j...2k", "@juliaindurye_music", "soundcloud.com/username", "https://yoursite.com"][index]}
                </span>
              </SoftField>
            </label>
          ))}
          <div className="flex justify-end gap-2">
            <TinyButton>Discard</TinyButton>
            <Button size="sm" type="button">Save Changes</Button>
          </div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function NotificationsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Notifications" description="Choose what you want to be notified about." />
        <div className="mt-5 grid gap-4">
          {[
            ["Select all", "", true],
            ["Transaction alerts", "Deposits, withdrawals, and transfers.", true],
            ["Security alerts", "Login attempts and account changes.", true],
            ["Goal milestones", "Updates at 25%, 50%, 75%, and 100%.", false],
            ["Market updates", "Daily portfolio summary and price alerts.", false],
          ].map(([label, description, checked]) => (
            <label className="flex items-start gap-3 text-xs" key={String(label)}>
              <span className={cn("mt-0.5 grid size-4 place-items-center rounded border", checked ? "border-foreground bg-foreground text-background" : "border-border bg-muted")}>
                {checked ? <CheckIcon className="size-3" /> : null}
              </span>
              <span>
                <span className="block font-semibold">{label}</span>
                {description ? <span className="mt-1 block text-[11px] leading-4 text-muted-foreground">{description}</span> : null}
              </span>
            </label>
          ))}
          <CardButton>Save Preferences</CardButton>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function SetMilestoneCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Set a new milestone" description="Define your financial target and we will help you pace your savings." />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">Goal Name<SoftField>e.g. New Car, Home Downpayment</SoftField></label>
          <div className="grid grid-cols-2 gap-2">
            <label className="grid gap-1.5 text-xs font-semibold">Target Amount<SoftField>$15,000</SoftField></label>
            <label className="grid gap-1.5 text-xs font-semibold">Target Date<SoftField>Dec 2025</SoftField></label>
          </div>
          <CardButton>Create Goal</CardButton>
          <CardButton variant="outline">Cancel</CardButton>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function DividendIncomeCard() {
  const rows = [
    ["Vanguard VIG", "450 Shares", "$1,842.10", [50, 52, 45, 66]],
    ["S&P 500 VOO", "112 Shares", "$928.40", [34, 44, 68, 82]],
    ["Apple AAPL", "85 Shares", "$340.00", [30, 50, 58, 70]],
    ["Realty Income", "320 Shares", "$1,139.50", [45, 48, 52, 74]],
  ] as const

  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<TinyButton className="size-7 px-0"><XIcon className="size-3.5" /></TinyButton>}
          title="Q2 Dividend Income"
          description="Quarterly dividend payouts across your portfolio holdings."
        />
        <div className="mt-5 grid gap-3">
          {rows.map(([name, shares, amount, values]) => (
            <div className="flex items-center gap-3 rounded-[var(--bh-radius-lg-8)] bg-muted/45 p-3" key={name}>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{name}</p>
                <p className="text-[11px] text-muted-foreground">{shares}</p>
              </div>
              <MiniBars values={values} />
              <span className="w-16 text-end text-xs font-bold">{amount}</span>
            </div>
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function GoalDonutCard() {
  return (
    <ThemeCard>
      <CardBody>
        <Donut label="80% of $30,000" value="$24,000" />
        <div className="mt-6 grid gap-3 text-xs">
          <div className="flex justify-between"><span className="text-muted-foreground">Projected Finish</span><span className="font-semibold">October 2024</span></div>
          <div className="flex justify-between border-t border-border pt-3"><span className="text-muted-foreground">Monthly Average</span><span className="font-semibold">$1,250</span></div>
          <div className="flex justify-between border-t border-border pt-3"><span className="text-muted-foreground">Top Contributor</span><span className="font-semibold">Auto-Transfer</span></div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function SupportFaqCard() {
  return (
    <ThemeCard>
      <CardBody>
        <div className="mb-4 grid grid-cols-3 rounded-full bg-muted p-1 text-center text-[11px] font-semibold text-muted-foreground">
          <span className="rounded-full bg-background py-1 text-foreground">General</span>
          <span className="py-1">Billing</span>
          <span className="py-1">Goals</span>
        </div>
        <div className="grid gap-3">
          <div className="rounded-[var(--bh-radius-lg-8)] border border-border p-3">
            <div className="flex justify-between gap-3">
              <p className="text-xs font-semibold">How secure is my financial data with Ledger?</p>
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
              We use bank-level AES-256 encryption, SOC 2 Type II certified
              infrastructure, and never store your credentials.
            </p>
          </div>
          {["How do I connect my bank or investment accounts?", "Can I export my data for tax purposes?"].map((item) => (
            <div className="flex items-center justify-between rounded-[var(--bh-radius-lg-8)] border border-border p-3 text-xs font-semibold" key={item}>
              {item}
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </div>
          ))}
        </div>
        <Button className="mt-4 w-full" size="sm" type="button" variant="outline">Contact Support</Button>
      </CardBody>
    </ThemeCard>
  )
}

function FrontDoorCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<span className="flex items-center gap-1 text-[11px] text-muted-foreground">Locked <KeyRoundIcon className="size-3" /></span>}
          title="Front Door"
          description="Smart Lock Pro"
        />
        <div className="mt-5 h-44 overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-border bg-[repeating-linear-gradient(45deg,hsl(var(--muted)),hsl(var(--muted))_8px,transparent_8px,transparent_16px)]">
          <div className="flex h-full items-start justify-end p-3">
            <Badge badgeStyle="light" color="rose">Live</Badge>
          </div>
        </div>
        <div className="mt-3 h-5 w-16 rounded-full bg-foreground/80" />
      </CardBody>
    </ThemeCard>
  )
}

function LivingRoomCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Living Room" description="Roller Shades" />
        <div className="mt-5 h-32 overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-border">
          <div className="h-1/2 bg-muted-foreground/70" />
          <div className="h-1/2 bg-muted" />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-[10px] font-semibold uppercase text-muted-foreground">Open</span>
          <div className="flex-1"><RangeMock value={55} /></div>
          <span className="text-[10px] font-semibold uppercase text-muted-foreground">Close</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["Open", "Half", "Closed"].map((item) => (
            <TinyButton key={item}>{item}</TinyButton>
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function DollarCostCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Dollar-Cost Averaging" description="A strategy for building wealth over time." />
        <p className="mt-5 text-xs leading-6 text-muted-foreground">
          Over time, this smooths out the average cost of your investments.
          When prices drop, your fixed amount buys more shares. When prices
          rise, you buy fewer. The result is a lower average cost per share
          compared to lump-sum investing during volatile periods.
        </p>
      </CardBody>
    </ThemeCard>
  )
}

function SyncingCard() {
  return (
    <ThemeCard>
      <CardBody className="grid min-h-52 place-items-center text-center">
        <IconBubble><LoaderCircleIcon className="size-4 animate-spin" /></IconBubble>
        <div>
          <h2 className="text-sm font-semibold">Syncing your accounts</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            We are pulling in your latest transactions. This usually takes a few seconds.
          </p>
        </div>
        <Button size="sm" type="button" variant="outline">Cancel</Button>
      </CardBody>
    </ThemeCard>
  )
}

function KitchenIslandCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<span className="flex h-5 w-9 justify-end rounded-full bg-foreground p-0.5"><span className="size-4 rounded-full bg-background" /></span>}
          title="Kitchen Island"
          description="Hue Color Ambient"
        />
        <div className="mt-5 flex flex-wrap gap-2">
          {["Cooking", "Dining", "Nightlight", "Focus"].map((item) => (
            <TinyButton key={item}>{item}</TinyButton>
          ))}
        </div>
        <div className="mt-4 grid gap-3">
          <SliderRow icon={<SparklesIcon className="size-4" />} label="Brightness" value={92} />
          <SliderRow icon={<GaugeIcon className="size-4" />} label="Color Temp" value={78} />
          <SliderRow icon={<BellIcon className="size-4" />} label="Volume" value={55} />
          <SliderRow icon={<ClockIcon className="size-4" />} label="Fade" value={34} />
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function SliderRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: number
}) {
  return (
    <div className="grid grid-cols-[1.5rem_5.5rem_1fr] items-center gap-2 rounded-full border border-border px-2 py-2 text-xs font-semibold">
      <span className="text-muted-foreground">{icon}</span>
      <span>{label}</span>
      <RangeMock value={value} />
    </div>
  )
}

function HoldingsCard() {
  const rows = [
    ["VOO", "Vanguard S&P 500 ETF", "112 shares - Jan 2021", "ETF", "$48,230.40"],
    ["VIG", "Vanguard Dividend Appreciation", "450 shares - Mar 2022", "ETF", "$26,033.79"],
    ["AAPL", "Apple Inc.", "85 shares - Nov 2020", "Stock", "$18,488.90"],
    ["O", "Realty Income Corp", "320 shares - Jun 2023", "REIT", "$15,136.59"],
  ]

  return (
    <ThemeCard className="w-[36rem]">
      <CardBody>
        <div className="flex items-center gap-3">
          <SoftField className="flex-1 justify-start text-muted-foreground">
            <SearchIcon className="size-4" />
            Search holdings or tickers...
          </SoftField>
          {["Stocks", "ETFs", "REITs"].map((item) => (
            <TinyButton key={item}>{item}</TinyButton>
          ))}
        </div>
        <div className="mt-5 grid gap-3">
          {rows.map(([ticker, name, meta, type, value]) => (
            <div className="grid grid-cols-[2.5rem_1fr_auto_auto] items-center gap-3 rounded-[var(--bh-radius-lg-8)] bg-muted/40 p-3" key={ticker}>
              <span className="grid size-10 place-items-center rounded-[var(--bh-radius-md-6)] bg-background text-xs font-bold">{ticker}</span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold">{name}</span>
                <span className="block truncate text-[10px] uppercase text-muted-foreground">{meta}</span>
              </span>
              <Badge badgeStyle="outline" color="neutral">{type}</Badge>
              <span className="text-end text-xs font-bold">{value}</span>
            </div>
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function TypeScaleCard() {
  return (
    <ThemeCard>
      <CardBody>
        <h2 className="text-xl font-semibold">Rhea - Inter</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Designers love packing quirky glyphs into test phrases. This is a preview of the...
        </p>
        <div
          className="mt-5 grid gap-3"
          style={{ gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }}
        >
          {["background", "foreground", "primary", "secondary", "muted", "accent"].map((label, index) => (
            <div key={label}>
              <span className={cn("block h-10 rounded-[var(--bh-radius-md-6)] border border-border", index === 1 || index === 2 ? "bg-foreground" : index > 2 ? "bg-muted" : "bg-background")} />
              <span className="mt-1 block truncate text-[9px] text-muted-foreground">--{label}</span>
            </div>
          ))}
        </div>
        <div
          className="mt-4 grid gap-3"
          style={{ gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }}
        >
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <span className="h-10 rounded-[var(--bh-radius-md-6)] bg-muted-foreground/70" key={item} />
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ControlStatesCard() {
  return (
    <ThemeCard>
      <CardBody>
        <div className="flex flex-wrap gap-2">
          {["Button", "Secondary", "Outline", "Ghost"].map((item, index) => (
            <TinyButton className={index === 0 ? "bg-foreground text-background hover:bg-foreground" : ""} key={item}>{item}</TinyButton>
          ))}
        </div>
        <div className="mt-4 rounded-[var(--bh-radius-lg-8)] border border-border p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold">Two-factor authentication</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Verify via email or phone number.</p>
            </div>
            <TinyButton>Enable</TinyButton>
          </div>
        </div>
        <div className="mt-4"><RangeMock value={52} /></div>
        <SoftField className="mt-4 text-muted-foreground">
          <span>Name</span>
          <SearchIcon className="size-4" />
        </SoftField>
        <div className="mt-3 min-h-16 rounded-[var(--bh-control-default)] bg-muted/70 p-3 text-xs text-muted-foreground">
          Message
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge badgeStyle="solid" color="neutral">Badge</Badge>
          <Badge badgeStyle="light" color="neutral">Secondary</Badge>
          <Badge badgeStyle="outline" color="neutral">Outline</Badge>
          <span className="ms-auto flex items-center gap-2">
            <span className="size-3 rounded-full border border-foreground" />
            <span className="size-3 rounded-full bg-muted" />
            <span className="grid size-4 place-items-center rounded bg-foreground text-background"><CheckIcon className="size-3" /></span>
          </span>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function CodespacesCard() {
  return (
    <ThemeCard>
      <CardBody>
        <div className="mb-4 grid grid-cols-2 rounded-full bg-muted p-1 text-center text-xs font-semibold text-muted-foreground">
          <span className="rounded-full bg-background py-1 text-foreground">Codespaces</span>
          <span className="py-1">Local</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold">Codespaces</p>
            <p className="text-[11px] text-muted-foreground">Your workspaces in the cloud</p>
          </div>
          <div className="flex gap-2">
            <PlusIcon className="size-4" />
            <MoreHorizontalIcon className="size-4" />
          </div>
        </div>
        <div className="my-5 border-t border-border" />
        <div className="grid place-items-center py-8 text-center">
          <IconBubble><DatabaseIcon className="size-4" /></IconBubble>
          <h2 className="mt-4 text-sm font-semibold">No codespaces</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            You do not have any codespaces with this repository checked out.
          </p>
          <Button className="mt-4" size="sm" type="button">Create Codespace</Button>
        </div>
        <p className="border-t border-border pt-4 text-[10px] leading-4 text-muted-foreground">
          Codespace usage for this repository is paid for by shadcn.
        </p>
      </CardBody>
    </ThemeCard>
  )
}

function InvoiceCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle
          action={<Badge badgeStyle="light" color="neutral">Pending</Badge>}
          title="Invoice #INV-2847"
          description="Due March 30, 2026"
        />
        <div className="mt-5 overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-border text-xs">
          <div className="grid grid-cols-[1fr_2rem_4rem_4rem] bg-muted/50 px-3 py-2 font-semibold">
            <span>Item</span><span>Qty</span><span>Rate</span><span>Amount</span>
          </div>
          {[
            ["Design System License", "1", "$499.00", "$499"],
            ["Priority Support", "12", "$99.00", "$1,188"],
            ["Custom Components", "3", "$250.00", "$750"],
          ].map((row) => (
            <div className="grid grid-cols-[1fr_2rem_4rem_4rem] border-t border-border px-3 py-2" key={row[0]}>
              {row.map((cell) => <span className="truncate" key={cell}>{cell}</span>)}
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-2 text-xs">
          <div className="flex justify-between"><span>Subtotal</span><span>$2,437</span></div>
          <div className="flex justify-between"><span>Tax</span><span>$195</span></div>
          <div className="flex justify-between font-bold"><span>Total Due</span><span>$2,632</span></div>
        </div>
        <div className="mt-4 flex justify-between">
          <Button size="sm" type="button" variant="outline">Download PDF</Button>
          <Button size="sm" type="button">Pay Now</Button>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ObservatoryCard() {
  return (
    <ThemeCard className="overflow-hidden">
      <div className="h-44 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--muted-foreground)/0.4),transparent_35%),linear-gradient(135deg,hsl(var(--foreground)/0.85),hsl(var(--muted)))]" />
      <CardBody>
        <h2 className="text-sm font-semibold">Observability Plus is replacing Monitoring</h2>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Switch to the improved way to explore your data, with natural language.
        </p>
        <div className="mt-4 flex items-center justify-between">
          <Button size="sm" type="button">Create Query <PlusIcon className="size-4" /></Button>
          <Badge badgeStyle="light" color="amber">Warning</Badge>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ShippingAddressCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Shipping Address" description="Where should we deliver?" />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">Street address<SoftField>123 Main Street</SoftField></label>
          <label className="grid gap-1.5 text-xs font-semibold">Apt / Suite<SoftField>Apt 4B</SoftField></label>
          <div className="grid grid-cols-2 gap-2">
            <label className="grid gap-1.5 text-xs font-semibold">City<SoftField>San Francisco</SoftField></label>
            <label className="grid gap-1.5 text-xs font-semibold">State<SoftField>California <ChevronDownIcon className="size-4 text-muted-foreground" /></SoftField></label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="grid gap-1.5 text-xs font-semibold">ZIP Code<SoftField>94102</SoftField></label>
            <label className="grid gap-1.5 text-xs font-semibold">Country<SoftField>United States <ChevronDownIcon className="size-4 text-muted-foreground" /></SoftField></label>
          </div>
          <label className="flex items-center gap-2 text-xs font-medium">
            <span className="grid size-4 place-items-center rounded bg-foreground text-background"><CheckIcon className="size-3" /></span>
            Save as default address
          </label>
          <div className="flex justify-between">
            <Button size="sm" type="button" variant="outline">Cancel</Button>
            <Button size="sm" type="button">Save Address</Button>
          </div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function EnvironmentVariablesCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Environment Variables" description="Production - 8 variables" />
        <div className="mt-5 grid gap-2">
          {["DATABASE_URL", "NEXT_PUBLIC_API", "STRIPE_SECRET"].map((item, index) => (
            <div className="grid grid-cols-[8rem_1fr] rounded-[var(--bh-control-default)] border border-border text-xs" key={item}>
              <span className="border-e border-border px-3 py-2 font-semibold">{item}</span>
              <span className="truncate px-3 py-2 text-end text-muted-foreground">{index === 1 ? "https://api.example.com" : ".........."}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between">
          <Button size="sm" type="button" variant="outline">Edit</Button>
          <Button size="sm" type="button">Deploy</Button>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function TrafficChannelsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Traffic channels" description="Monthly desktop and mobile traffic for the last six months." />
        <div className="mt-6 flex h-32 items-end gap-2">
          {[46, 70, 52, 78, 42, 65, 36, 58, 62, 42, 68, 46].map((value, index) => (
            <span
              className={cn("w-3 rounded-t-sm", index % 2 ? "bg-muted-foreground/75" : "bg-muted")}
              key={index}
              style={{ height: `${value}%` }}
            />
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-4 text-[10px] text-muted-foreground">
          <span>Desktop</span>
          <span>Mobile</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
          <div><p className="text-[10px] text-muted-foreground">Desktop</p><p className="font-bold">1,224</p></div>
          <div><p className="text-[10px] text-muted-foreground">Mobile</p><p className="font-bold">860</p></div>
          <div><p className="text-[10px] text-muted-foreground">Mix Delta</p><p className="font-bold">+42%</p></div>
        </div>
        <CardButton className="mt-4">View report</CardButton>
      </CardBody>
    </ThemeCard>
  )
}

function InviteTeamCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Invite Team" description="Add members to your workspace" />
        <div className="mt-5 grid gap-2">
          {[
            ["alex@example.com", "Editor"],
            ["sam@example.com", "Viewer"],
          ].map(([email, role]) => (
            <div className="grid grid-cols-[1fr_5rem] gap-2" key={email}>
              <SoftField>{email}</SoftField>
              <SoftField>{role}<ChevronDownIcon className="size-4 text-muted-foreground" /></SoftField>
            </div>
          ))}
          <Button size="sm" type="button" variant="outline">+ Add another</Button>
        </div>
        <div className="my-4 border-t border-border" />
        <label className="grid gap-1.5 text-xs font-semibold">
          Or share invite link
          <SoftField>
            <span className="truncate">https://app.co/invite/x8f2k</span>
            <CopyIcon className="size-4 text-muted-foreground" />
          </SoftField>
        </label>
        <CardButton className="mt-4">Send Invites</CardButton>
      </CardBody>
    </ThemeCard>
  )
}

function VercelAgentCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Ship faster & safer with Vercel Agent" description="Your use is subject to Vercel's Public Beta Agreement and AI Product Terms." />
        <div className="mt-5 grid gap-4">
          {["Code reviews with full codebase context to catch hard-to-find bugs.", "Code suggestions validated in sandboxes before you merge.", "Root-cause analysis for production issues with deployment context."].map((item) => (
            <div className="flex gap-3 text-xs leading-5" key={item}>
              <CheckIcon className="mt-0.5 size-4 shrink-0 rounded-full bg-foreground p-0.5 text-background" />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-[var(--bh-radius-lg-8)] border border-border p-3 text-xs text-muted-foreground">
          Pro teams get $100 in Vercel Agent trial credit for 2 weeks after activation.
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <Button size="sm" type="button" variant="outline">Cancel</Button>
          <Button size="sm" type="button">Enable with $100 credits</Button>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function SkeletonPreviewCard() {
  return (
    <ThemeCard>
      <CardBody>
        <div className="flex items-center gap-3">
          <span className="size-9 rounded-full bg-muted" />
          <div className="grid flex-1 gap-2">
            <span className="h-3 w-3/4 rounded-full bg-muted" />
            <span className="h-3 w-1/2 rounded-full bg-muted" />
          </div>
        </div>
        <div className="mt-5 grid gap-2">
          <span className="h-3 rounded-full bg-muted" />
          <span className="h-3 rounded-full bg-muted" />
          <span className="h-3 w-2/3 rounded-full bg-muted" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <span className="h-9 rounded-[var(--bh-control-default)] bg-muted" />
          <span className="h-9 rounded-[var(--bh-control-default)] bg-muted" />
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function BrowserShareCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle action={<Badge badgeStyle="outline" color="neutral">Firefox</Badge>} title="Browser Share" description="January - June 2026" />
        <div className="mt-6">
          <Donut label="Visitors" value="935" />
          <div className="mt-5 grid grid-cols-4 gap-2 text-center text-[10px] text-muted-foreground">
            {["Chrome", "Edge", "Firefox", "Safari"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 text-xs">
            <span className="font-semibold">Firefox</span>
            <div className="h-2 flex-1 rounded-full bg-muted"><span className="block h-full w-[31%] rounded-full bg-muted-foreground" /></div>
            <span className="text-muted-foreground">31%</span>
          </div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function NoTeamCard() {
  return (
    <ThemeCard>
      <CardBody className="grid min-h-48 place-items-center border border-dashed border-border text-center">
        <div className="flex -space-x-2">
          {["A", "B", "C"].map((item, index) => (
            <span className={cn("grid size-8 place-items-center rounded-full border border-card text-xs font-bold", index === 2 ? "bg-foreground text-background" : "bg-muted") } key={item}>{item}</span>
          ))}
        </div>
        <div>
          <h2 className="text-sm font-semibold">No Team Members</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">Invite your team to collaborate on this project.</p>
        </div>
        <Button size="sm" type="button">Invite Members</Button>
      </CardBody>
    </ThemeCard>
  )
}

function ReportBugCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Report Bug" description="Help us fix issues faster." />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">Title<SoftField>Brief description of the issue</SoftField></label>
          <div className="grid grid-cols-2 gap-2">
            <label className="grid gap-1.5 text-xs font-semibold">Severity<SoftField>Medium <ChevronDownIcon className="size-4 text-muted-foreground" /></SoftField></label>
            <label className="grid gap-1.5 text-xs font-semibold">Component<SoftField>Dashboard <ChevronDownIcon className="size-4 text-muted-foreground" /></SoftField></label>
          </div>
          <label className="grid gap-1.5 text-xs font-semibold">
            Steps to reproduce
            <div className="min-h-24 rounded-[var(--bh-control-default)] bg-muted/70 p-3 text-[11px] text-muted-foreground">1. Go to 2. Click on 3. Observe...</div>
          </label>
          <div className="flex justify-end gap-2">
            <Button size="sm" type="button" variant="outline">Attach File</Button>
            <Button size="sm" type="button">Submit Bug</Button>
          </div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ContributorsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle action={<Badge badgeStyle="light" color="neutral">312</Badge>} title="Contributors" />
        <div className="mt-5 flex flex-wrap gap-2">
          {Array.from({ length: 20 }).map((_, index) => (
            <span className="grid size-7 place-items-center rounded-full border border-border bg-muted text-[10px] font-bold" key={index}>
              {["B", "A", "N", "H", "T"][index % 5]}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs font-semibold text-muted-foreground">+ 810 contributors</p>
      </CardBody>
    </ThemeCard>
  )
}

function TopicFeedbackCard() {
  return (
    <ThemeCard>
      <CardBody>
        <label className="grid gap-1.5 text-xs font-semibold">
          Topic
          <SoftField>Select a topic <ChevronDownIcon className="size-4 text-muted-foreground" /></SoftField>
        </label>
        <label className="mt-4 grid gap-1.5 text-xs font-semibold">
          Feedback
          <div className="min-h-20 rounded-[var(--bh-control-default)] bg-muted/70 p-3 text-[11px] text-muted-foreground">
            Your feedback helps us improve...
          </div>
        </label>
        <Button className="mt-4" size="sm" type="button">Submit</Button>
      </CardBody>
    </ThemeCard>
  )
}

function AppointmentCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Book Appointment" description="Dr. Sarah Chen - Cardiology" />
        <p className="mt-5 text-xs font-semibold">Available on March 18, 2026</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {["9:00 AM", "10:30 AM", "11:00 AM", "1:30 PM"].map((item) => (
            <TinyButton className="px-2" key={item}>{item}</TinyButton>
          ))}
        </div>
        <div className="mt-4 rounded-[var(--bh-radius-lg-8)] border border-border p-4">
          <p className="text-xs font-semibold">New patient?</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Please arrive 15 minutes early.</p>
        </div>
        <CardButton className="mt-4">Book Appointment</CardButton>
      </CardBody>
    </ThemeCard>
  )
}

function SleepReportCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Sleep Report" description="Last night - 7h 24m" />
        <div className="mt-6 flex h-32 items-end gap-3">
          {[40, 32, 56, 47, 68, 61, 52, 60, 49].map((value, index) => (
            <span className="flex-1 overflow-hidden rounded-t-sm bg-muted" key={index} style={{ height: `${value}%` }}>
              <span className="block h-1/2 bg-muted-foreground/70" />
            </span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[11px]">
          <div><p className="font-bold">2h 10m</p><p className="text-muted-foreground">Deep</p></div>
          <div><p className="font-bold">3h 48m</p><p className="text-muted-foreground">Light</p></div>
          <div><p className="font-bold">1h 26m</p><p className="text-muted-foreground">REM</p></div>
          <div><p className="font-bold">84</p><p className="text-muted-foreground">Score</p></div>
        </div>
        <div className="mt-4 flex justify-between">
          <Badge badgeStyle="light" color="green">Good</Badge>
          <TinyButton>Details</TinyButton>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ProfileCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Profile" description="Manage your profile information." />
        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-xs font-semibold">Name<SoftField>shadcn</SoftField></label>
          <p className="text-[11px] leading-5 text-muted-foreground">
            Your name may appear around GitHub where you contribute or are mentioned.
          </p>
          <label className="grid gap-1.5 text-xs font-semibold">Public Email<SoftField>m@shadcn.com <ChevronDownIcon className="size-4 text-muted-foreground" /></SoftField></label>
          <label className="grid gap-1.5 text-xs font-semibold">
            Bio
            <div className="min-h-20 rounded-[var(--bh-control-default)] bg-muted/70 p-3 text-[11px] text-muted-foreground">Tell us a little bit about yourself</div>
          </label>
          <p className="text-[11px] leading-5 text-muted-foreground">
            You can @mention other users and organizations to link to them.
          </p>
          <Button className="w-fit" size="sm" type="button">Save Profile</Button>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function FitnessSummaryCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Weekly Fitness Summary" description="Calories and workout load by day" />
        <div
          className="mt-5 grid gap-2"
          style={{ gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}
        >
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <div className="grid gap-2 text-center text-xs text-muted-foreground" key={`${day}-${index}`}>
              <span>{day}</span>
              <span className="flex h-24 items-end rounded-[var(--bh-radius-md-6)] bg-muted p-1">
                <span className="block w-full rounded-[var(--bh-radius-sm-4)] bg-muted-foreground" style={{ height: `${[78, 42, 66, 59, 81, 38, 70][index]}%` }} />
              </span>
            </div>
          ))}
        </div>
        <CardButton className="mt-5">View details</CardButton>
      </CardBody>
    </ThemeCard>
  )
}

function FileUploadCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="File Upload" description="Drag and drop or browse" />
        <div className="mt-5 grid min-h-64 place-items-center rounded-[var(--bh-radius-xl-10)] border border-dashed border-border p-6 text-center">
          <IconBubble><UploadCloudIcon className="size-4" /></IconBubble>
          <div>
            <h2 className="mt-4 text-sm font-semibold">Upload files</h2>
            <p className="mt-2 text-xs text-muted-foreground">PNG, JPG, PDF up to 10MB</p>
          </div>
          <Button size="sm" type="button">Browse Files</Button>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function AnalyticsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle action={<TinyButton>View Analytics</TinyButton>} title="Analytics" description="418.2K Visitors" />
        <div className="relative mt-5">
          <Badge className="absolute start-20 top-1" badgeStyle="solid" color="neutral">+10%</Badge>
          <Sparkline className="h-36" path="M0 80 C38 44 70 20 108 54 C136 78 154 96 186 66 C206 48 224 50 240 48" />
          <div className="absolute bottom-4 end-8 rounded-full bg-background px-3 py-1 text-[11px] shadow-sm">
            Visitors <strong>237</strong>
          </div>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function CycleCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="5 days remaining in cycle" />
        <div className="mt-5 grid gap-3">
          {[
            ["Edge Requests", "$1.83K"],
            ["Fast Data Transfer", "$952.51"],
            ["Monitoring data points", "$901.20"],
            ["Web Analytics Events", "$603.71"],
            ["ISR Writes", "$24.52K / 2M"],
            ["Function Duration", "5.11 GB Hrs / 1K GB Hrs"],
          ].map(([label, value]) => (
            <div className="flex items-center gap-3 text-xs" key={label}>
              <span className="size-3 rounded-full border border-muted-foreground" />
              <span className="min-w-0 flex-1 truncate font-semibold">{label}</span>
              <span className="shrink-0 text-[11px] text-muted-foreground">{value}</span>
            </div>
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function ShortcutsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Shortcuts" />
        <div className="mt-5 divide-y divide-border text-xs">
          {[
            ["Search", "Ctrl K"],
            ["Quick Actions", "Ctrl J"],
            ["New File", "Ctrl N"],
            ["Save", "Ctrl S"],
            ["Toggle Sidebar", "Ctrl B"],
          ].map(([label, value]) => (
            <div className="flex items-center justify-between py-3" key={label}>
              <span className="text-muted-foreground">{label}</span>
              <span className="rounded bg-muted px-2 py-0.5 text-[10px] font-semibold">{value}</span>
            </div>
          ))}
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function AlertedCard() {
  return (
    <ThemeCard>
      <CardBody className="grid min-h-48 place-items-center text-center">
        <h2 className="text-base font-semibold">Get alerted for anomalies</h2>
        <p className="text-xs leading-5 text-muted-foreground">
          Automatically monitor your projects for anomalies and get notified.
        </p>
        <Button size="sm" type="button">Upgrade to Observability Plus</Button>
      </CardBody>
    </ThemeCard>
  )
}

function AudioWaveCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Live Audio Waveform" description="Real-time microphone input visualization with audio reactivity" />
        <div className="mt-8 flex h-16 items-center justify-center gap-1 border-y border-dashed border-border">
          {[20, 28, 35, 44, 52, 61, 48, 32, 22, 42, 58, 46, 34, 24, 18, 30, 40, 28, 20, 16].map((value, index) => (
            <span className="w-1 rounded-full bg-muted-foreground/50" key={index} style={{ height: `${value}%` }} />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <TinyButton>Start Listening</TinyButton>
          <TinyButton className="bg-foreground text-background hover:bg-foreground">Stop Processing</TinyButton>
          <TinyButton>Static</TinyButton>
        </div>
      </CardBody>
    </ThemeCard>
  )
}

function VisitorsCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle action={<Badge badgeStyle="light" color="neutral">+2% vs last month</Badge>} title="Visitors" description="Last 6 months" />
        <Sparkline className="mt-6 h-40" path="M0 62 C34 26 60 18 90 44 C122 74 134 104 162 100 C184 96 194 42 224 38 C232 38 236 42 240 44" />
      </CardBody>
    </ThemeCard>
  )
}

function ContributionsActivityCard() {
  return (
    <ThemeCard>
      <CardBody>
        <CardTitle title="Contributions & Activity" description="Manage your contribution and activity visibility." />
        <label className="mt-5 flex items-start gap-3 text-xs">
          <span className="mt-1 size-3 rounded bg-muted" />
          <span>
            <span className="block font-semibold">Make profile private and hide activity</span>
            <span className="mt-1 block leading-5 text-muted-foreground">
              Enabling this will hide your profile and social features like
              followers, stars, feeds, leaderboards and releases.
            </span>
          </span>
        </label>
        <Button className="mt-5" size="sm" type="button">Save Changes</Button>
      </CardBody>
    </ThemeCard>
  )
}

function NotFoundCard() {
  return (
    <ThemeCard>
      <CardBody className="grid min-h-64 place-items-center text-center">
        <h2 className="text-lg font-semibold">404 - Not Found</h2>
        <p className="text-xs leading-5 text-muted-foreground">
          The page you are looking for does not exist. Try searching for what you need below.
        </p>
        <SoftField className="w-full justify-start text-muted-foreground">
          <SearchIcon className="size-4" />
          Try searching for /
        </SoftField>
        <Button size="sm" type="button" variant="ghost">Go to homepage</Button>
      </CardBody>
    </ThemeCard>
  )
}
