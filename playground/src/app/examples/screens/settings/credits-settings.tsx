import * as React from "react"
import {
  Add as AddIcon,
  ArrowUpward as ArrowUpwardIcon,
  CalendarToday as CalendarTodayIcon,
  Download as DownloadIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  OpenInNew as OpenInNewIcon,
  Paid as PaidIcon,
  Person as PersonIcon,
  ReceiptLong as ReceiptLongIcon,
  Redeem as RedeemIcon,
  Repeat as RepeatIcon,
  Shield as ShieldIcon,
  SwapHoriz as SwapHorizIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, CloseButton } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import { DataChart } from "@/components/ui/data-chart"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { PaymentIcon, type PaymentIconType } from "@/components/ui/payment-icon"
import { Progress } from "@/components/ui/progress"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { Tag } from "@/components/ui/tag"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"
import { SettingsMenu } from "../../shared/settings-menu"

export const meta = {
  summary:
    "Organization credits in an API console: balance overview, spending rules, a usage chart and the latest credit activity.",
  components: [
    "Company logo",
    "Button",
    "Avatar",
    "Tabs",
    "Sidebar",
    "Progress",
    "Tag",
    "Close button",
    "Badge",
    "Data chart",
    "Featured icon",
    "Payment icon",
  ],
}

const consoleTabs = ["Usage", "Models", "Members", "Keys", "Settings"]

const settingsNav = [
  { label: "General", icon: <TuneIcon /> },
  { label: "Account", icon: <PersonIcon /> },
  { label: "Billing", icon: <ReceiptLongIcon /> },
  { label: "Credits", icon: <PaidIcon /> },
  { label: "Security", icon: <ShieldIcon /> },
]

const usage = [
  { month: "MAR", spend: 1180 },
  { month: "APR", spend: 2240 },
  { month: "MAY", spend: 1620 },
  { month: "JUN", spend: 1040 },
  { month: "JUL", spend: 1380 },
  { month: "AUG", spend: 2140 },
]

type Activity = {
  title: string
  meta: string
  amount: string
  icon: React.ReactNode
  card?: { last4: string; type: PaymentIconType }
}

const activity: Activity[] = [
  {
    title: "One-time credits",
    meta: "May 3, 2026 · menna@banhalabs.com",
    amount: "$100.00 USD",
    icon: <SwapHorizIcon />,
    card: { last4: "6492", type: "mastercard" },
  },
  {
    title: "One-time credits",
    meta: "Apr 12, 2026 · malek@banhalabs.com",
    amount: "$100.00 USD",
    icon: <SwapHorizIcon />,
    card: { last4: "0113", type: "visa" },
  },
  {
    title: "Auto-recharge",
    meta: "Feb 25, 2026",
    amount: "$500.00 USD",
    icon: <RepeatIcon />,
    card: { last4: "6492", type: "mastercard" },
  },
  { title: "Bonus credits granted", meta: "Feb 17, 2026", amount: "$50.00 USD", icon: <RedeemIcon /> },
  {
    title: "One-time credits",
    meta: "Jan 8, 2026 · menna@banhalabs.com",
    amount: "$100.00 USD",
    icon: <SwapHorizIcon />,
    card: { last4: "0113", type: "visa" },
  },
]

const panelClass =
  "flex flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"
const rowClass =
  "flex flex-wrap @max-2xl/block:gap-2 items-center gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] p-[var(--bh-space-3xl-16)] last:border-b-0"

function Section({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section aria-label={title} className="flex flex-col gap-[var(--bh-space-md-8)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function RowText({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col @max-2xl/block:basis-full">
      <p className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{title}</p>
      <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{description}</p>
    </div>
  )
}

function Muted({ children }: { children: React.ReactNode }) {
  return <span className="whitespace-nowrap bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{children}</span>
}

function ConsoleHeader() {
  const [tab, setTab] = React.useState("Settings")
  return (
    <header className="flex flex-col border-b border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
      <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-5xl-24)] @max-[640px]/block:px-4 py-[var(--bh-space-xl-12)]">
        <CompanyLogo aria-label="Banha Innovations" logo="logo03" size="xl" />
        <span aria-hidden="true" className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">
          /
        </span>
        <Button size="sm" variant="ghost">
          Banha Innovations
          <KeyboardArrowDownIcon aria-hidden="true" />
        </Button>
        <div className="flex-1" />
        <Avatar size="sm">
          <AvatarImage alt="" src={castPortrait("Menna Hassan")} />
        </Avatar>
        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)] @max-[640px]/block:hidden">menna@banhalabs.com</span>
        <KeyboardArrowDownIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />
      </div>
      <div className="flex min-w-0 h-[var(--bh-space-8xl-48)] items-center [&>div]:min-w-0 @max-md/block:px-4 px-[var(--bh-space-5xl-24)]">
        <TabsRoot onValueChange={setTab} value={tab}>
          <TabsList aria-label="Console" size="md" variant="underline">
            {consoleTabs.map((label) => (
              <TabsTrigger key={label} value={label}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </TabsRoot>
      </div>
    </header>
  )
}

function SettingsNav() {
  const [active, setActive] = React.useState("Credits")
  return (
    <SidebarProvider className="flex w-[200px] shrink-0 flex-col @max-5xl/block:w-full gap-[var(--bh-space-xl-12)]">
      <h1 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Settings</h1>
      <nav aria-label="Settings">
        <SidebarMenu className="gap-[var(--bh-space-xxs-2)]">
          {settingsNav.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton active={active === item.label} icon={item.icon} onClick={() => setActive(item.label)}>
                {item.label}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </nav>
    </SidebarProvider>
  )
}

function RuleValue({ children }: { children: React.ReactNode }) {
  return (
    <Tag size="md" type="simple">
      {children}
    </Tag>
  )
}

function CreditRule({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className={`${rowClass} @max-2xl/block:grid @max-2xl/block:grid-cols-[1fr_auto]`}>
      <RowText title={title} description={description} />
      <div className="col-span-full row-start-2 flex flex-wrap items-center gap-x-[var(--bh-space-xl-12)] gap-y-[var(--bh-space-md-8)]">
        {children}
      </div>
      <CloseButton label={`Remove ${title.toLowerCase()}`} size="xs" />
    </div>
  )
}

export function Screen() {
  const spec = React.useMemo(
    () => ({
      categoryKey: "month",
      curve: "linear" as const,
      data: usage,
      family: "area" as const,
      legend: false,
      variant: "gradient" as const,
      series: [{ key: "spend", label: "Spend (USD)" }],
    }),
    []
  )

  return (
    <div className={`${blockClass} flex flex-1 flex-col bg-[var(--bh-bg-subtle)]`}>
      <ConsoleHeader />
      <div className="mx-auto flex w-full max-w-[960px] justify-center gap-[var(--bh-space-8xl-48)] px-6 py-[var(--bh-space-8xl-48)] @max-5xl/block:max-w-[688px] @max-5xl/block:flex-col @max-5xl/block:gap-5 @max-[640px]/block:p-4">
        <SettingsMenu><SettingsNav /></SettingsMenu>
        <main className="flex min-w-0 w-full max-w-[640px] flex-col gap-[var(--bh-space-6xl-32)]">
          <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Credits</h2>

          <Section title="Overview">
            <div className={panelClass}>
              <div className={rowClass}>
                <RowText description="Purchase additional organization credit." title="One-time credits" />
                <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">$2,300.00</span>
                <Button size="sm" variant="secondary">
                  <AddIcon aria-hidden="true" />
                  Add
                </Button>
              </div>
              <div className={rowClass}>
                <RowText description="Resets at midnight UTC · Jul 23, 2026" title="Recurring credits" />
                <div className="flex w-[200px] max-w-full flex-col items-end @max-2xl/block:items-start gap-[var(--bh-space-sm-6)]">
                  <p className="m-0 flex items-center gap-[var(--bh-space-xs-4)]">
                    <span className="bh-text-body-xs-semibold text-[var(--bh-content-default)]">$150.00</span>
                    <Muted>USD / 200.00 used</Muted>
                  </p>
                  <Progress
                    aria-label="Recurring credits used"
                    labelPosition="none"
                    size="lg"
                    tone="amber"
                    value={75}
                  />
                </div>
              </div>
              <div className={rowClass}>
                <RowText description="Credits closest to expiry are always used first." title="Total org credits" />
                <span className="bh-text-heading-sm-semibold text-[var(--bh-content-default)]">$2,350.00</span>
                <Muted>left</Muted>
              </div>
            </div>
          </Section>

          <Section title="Rules">
            <div className={panelClass}>
              <CreditRule description="Charged to Mastercard •• 6492" title="Auto-recharge">
                <Muted>When balance falls below</Muted>
                <RuleValue>$1,000</RuleValue>
                <span className="flex items-center gap-[var(--bh-space-xl-12)]">
                  <Muted>add</Muted>
                  <RuleValue>$500</RuleValue>
                </span>
              </CreditRule>
              <CreditRule description="Will block all requests." title="Monthly org budget">
                <Muted>Allow org spend to reach</Muted>
                <span className="flex items-center gap-[var(--bh-space-xl-12)]">
                  <RuleValue>$10,000</RuleValue>
                  <Muted>every month</Muted>
                </span>
              </CreditRule>
              <CreditRule description="The org limit still applies." title="Monthly user budget">
                <Muted>Allow each user to spend</Muted>
                <span className="flex items-center gap-[var(--bh-space-xl-12)]">
                  <RuleValue>$2,000</RuleValue>
                  <Muted>every month</Muted>
                </span>
              </CreditRule>
            </div>
          </Section>

          <Section title="Usage">
            <div className={`${panelClass} gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-3xl-16)]`}>
              <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
                <p className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">$7,819.64</p>
                <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
                  <ArrowUpwardIcon aria-hidden="true" />
                  6034%
                </Badge>
                <div className="flex-1" />
                <Button size="sm" variant="secondary">
                  <CalendarTodayIcon aria-hidden="true" />
                  Mar 1 → Jul 15
                </Button>
                <Button size="sm" variant="secondary">
                  <OpenInNewIcon aria-hidden="true" />
                  More details
                </Button>
              </div>
              {/* .bh-echart sets its height outside the utilities layer, so a className height is ignored; style wins. */}
              <DataChart className="w-full" label="Credit spend by month" spec={spec} style={{ height: 240 }} />
            </div>
          </Section>

          <Section
            action={
              <Button size="sm" variant="ghost">
                <OpenInNewIcon aria-hidden="true" />
                View all
              </Button>
            }
            title="Activity"
          >
            <ul className="m-0 flex list-none flex-col p-0">
              {activity.map((item) => (
                <li
                  className="flex items-center gap-[var(--bh-space-xl-12)] px-[var(--bh-space-md-8)] py-[var(--bh-space-lg-10)] @max-md/block:flex-wrap @max-md/block:gap-2 @max-md/block:[overflow-wrap:anywhere]"
                  key={`${item.title}-${item.meta}`}
                >
                  <FeaturedIcon color="default" size="sm" variant="circle-light">
                    {item.icon}
                  </FeaturedIcon>
                  <div className="flex min-w-0 flex-1 flex-col @max-md/block:basis-[75%]">
                    <p className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{item.title}</p>
                    <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{item.meta}</p>
                  </div>
                  <div className="flex flex-col items-end @max-md/block:ms-10 @max-md/block:flex-1 @max-md/block:items-start">
                    <p className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{item.amount}</p>
                    {item.card && (
                      <p className="m-0 flex items-center gap-[var(--bh-space-xs-4)]">
                        <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                          •• {item.card.last4}
                        </span>
                        <PaymentIcon size="sm" type={item.card.type} />
                      </p>
                    )}
                  </div>
                  {item.card ? (
                    <Button aria-label={`Download receipt for ${item.title}`} size="icon-xs" variant="ghost">
                      <DownloadIcon aria-hidden="true" />
                    </Button>
                  ) : (
                    <span aria-hidden="true" className="size-[28px] shrink-0" />
                  )}
                </li>
              ))}
            </ul>
          </Section>
        </main>
      </div>
    </div>
  )
}
