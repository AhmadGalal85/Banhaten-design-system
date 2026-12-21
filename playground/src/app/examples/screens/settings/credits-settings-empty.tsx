import * as React from "react"
import {
  Add as AddIcon,
  CalendarToday as CalendarTodayIcon,
  Info as InfoIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  OpenInNew as OpenInNewIcon,
  Paid as PaidIcon,
  Person as PersonIcon,
  ReceiptLong as ReceiptLongIcon,
  Shield as ShieldIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import { EmptyState } from "@/components/ui/expanded/EmptyState"
import { Progress } from "@/components/ui/progress"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"
import { SettingsMenu } from "../../shared/settings-menu"

export const meta = {
  summary:
    "The organization credits page before any payment method or spend: add prompts in place of balances and rules, a flat usage chart and no activity.",
  components: ["Company logo", "Button", "Avatar", "Tabs", "Sidebar", "Progress", "Empty state"],
}

const consoleTabs = ["Usage", "Models", "Members", "Keys", "Settings"]

const settingsNav = [
  { label: "General", icon: <TuneIcon /> },
  { label: "Account", icon: <PersonIcon /> },
  { label: "Billing", icon: <ReceiptLongIcon /> },
  { label: "Credits", icon: <PaidIcon /> },
  { label: "Security", icon: <ShieldIcon /> },
]

const months = ["MAR", "APR", "MAY", "JUN", "JUL"]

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

function AddButton({ children }: { children: React.ReactNode }) {
  return (
    <Button size="sm" variant="secondary">
      <AddIcon aria-hidden="true" />
      {children}
    </Button>
  )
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

export function Screen() {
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
                <RowText description="Add a payment method before you can add credits." title="One-time credits" />
                <AddButton>Add payment method</AddButton>
              </div>
              <div className={rowClass}>
                <RowText description="Resets at midnight UTC · Jul 23, 2026" title="Recurring credits" />
                <div className="flex w-[200px] max-w-full flex-col items-end @max-2xl/block:items-start gap-[var(--bh-space-sm-6)]">
                  <p className="m-0 flex items-center gap-[var(--bh-space-xs-4)]">
                    <span className="bh-text-body-xs-semibold text-[var(--bh-content-default)]">$0.00</span>
                    <Muted>USD / 200.00 used</Muted>
                  </p>
                  <Progress
                    aria-label="Recurring credits used"
                    labelPosition="none"
                    size="lg"
                    tone="amber"
                    value={0}
                  />
                </div>
              </div>
              <div className={rowClass}>
                <RowText description="Credits closest to expiry are always used first." title="Total org credits" />
                <span className="bh-text-heading-sm-semibold text-[var(--bh-content-default)]">$20.00</span>
                <Muted>left</Muted>
              </div>
            </div>
          </Section>

          <Section title="Rules">
            <div className={panelClass}>
              <div className={rowClass}>
                <RowText description="Add a payment method before you can add this rule." title="Auto-recharge" />
                <AddButton>Add payment method</AddButton>
              </div>
              <div className={rowClass}>
                <RowText description="No spending cap yet. Ready to add?" title="Monthly org budget" />
                <AddButton>Add</AddButton>
              </div>
              <div className={rowClass}>
                <RowText description="No fall-back budget yet. Ready to add?" title="Monthly user budget" />
                <AddButton>Add</AddButton>
              </div>
            </div>
          </Section>

          <Section title="Usage">
            <div className={`${panelClass} gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-3xl-16)]`}>
              <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
                <p className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">$0.00</p>
                <Muted>No usage in this period</Muted>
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
              {/* Figma draws the empty period as a plain frame (zero line + month labels), not a chart. */}
              <div
                aria-label="No spend from March to July"
                className="flex min-h-[200px] flex-col justify-end gap-[var(--bh-space-9xl-64)]"
                role="img"
              >
                <div className="h-px w-full bg-[var(--bh-border-default)]" />
                <div className="flex items-center justify-between">
                  {months.map((month) => (
                    <span className="bh-text-body-3xs-medium text-[var(--bh-content-subtle)]" key={month}>
                      {month}
                    </span>
                  ))}
                </div>
              </div>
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
            <div className={panelClass}>
              <EmptyState
                description="All your credit purchases will eventually show here."
                icon={<InfoIcon />}
                size="compact"
                title="No activity yet"
              />
            </div>
          </Section>
        </main>
      </div>
    </div>
  )
}
