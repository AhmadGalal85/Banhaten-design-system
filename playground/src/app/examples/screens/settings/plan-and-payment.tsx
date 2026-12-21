import * as React from "react"
import {
  Add as AddIcon,
  CreditCard as CreditCardIcon,
  Folder as FolderIcon,
  Group as GroupIcon,
  Inbox as InboxIcon,
  Redeem as RedeemIcon,
  Settings as SettingsIcon,
  SpaceDashboard as SpaceDashboardIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Input } from "@/components/ui/input"
import { PaymentIcon } from "@/components/ui/payment-icon"
import { Progress } from "@/components/ui/progress"
import { RadioCard } from "@/components/ui/radio-card"

import { ExampleAppShell, ExampleSidebar } from "../../shared/app-shell"

export const meta = {
  summary:
    "The billing page during a trial: the Team plan with seats used, price breakdown and promo code, next to the saved payment cards.",
  components: ["Sidebar", "Breadcrumbs", "Badge", "Button", "Progress", "Divider", "Input", "Radio card", "Payment icon"],
}

const priceRows = [
  { label: "Monthly price", value: "EGP 1,500" },
  { label: "VAT (14%)", value: "EGP 210" },
  { label: "First charge", value: "20 March 2027" },
]

const cards = [
  { id: "visa", type: "visa" as const, label: "Visa •• 4417", expires: "Expires 09/28" },
  { id: "mastercard", type: "mastercard" as const, label: "Mastercard •• 9012", expires: "Expires 03/27" },
]

const cardClass =
  "rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-5xl-24)]"

export function Screen() {
  const [card, setCard] = React.useState("visa")

  return (
    <ExampleAppShell
      sidebar={
        <ExampleSidebar
          groups={[
            {
              label: "Workspace",
              items: [
                { label: "Dashboard", icon: <SpaceDashboardIcon /> },
                { label: "Inbox", icon: <InboxIcon /> },
                { label: "Projects", icon: <FolderIcon /> },
              ],
            },
            {
              label: "Settings",
              items: [
                { label: "General", icon: <SettingsIcon /> },
                { label: "Members", icon: <GroupIcon /> },
                { label: "Billing", icon: <CreditCardIcon />, active: true },
              ],
            },
          ]}
        />
      }
    >
      <main className="flex flex-1 flex-col gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-9xl-64)] py-[var(--bh-space-8xl-48)] min-w-0 @max-6xl/block:p-6 @max-[640px]/block:p-4">
        <Breadcrumbs
          items={[
            { label: "Settings" },
            { label: "Billing", current: true },
          ]}
          separator="chevron"
        />
        <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Billing</h1>

        <div className="flex items-start gap-[var(--bh-space-5xl-24)] @max-5xl/block:flex-col @max-5xl/block:items-stretch">
          <section aria-labelledby="plan-title" className={`${cardClass} flex min-w-0 flex-1 flex-col gap-[var(--bh-space-4xl-20)] @max-md/block:p-4`}>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                <h2 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]" id="plan-title">
                  Team plan
                </h2>
                <Badge badgeStyle="light" color="purple" size="sm">
                  Trial · 12 days left
                </Badge>
              </div>
              <Button size="sm" variant="ghost">
                Compare plans
              </Button>
            </div>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              10 seats, unlimited projects and priority support.
            </p>
            <div className="flex flex-col gap-[var(--bh-space-sm-6)]">
              <div className="flex items-center justify-between">
                <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Seats used</p>
                <p className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">7 of 10</p>
              </div>
              <Progress aria-label="Seats used" labelPosition="none" size="sm" value={70} />
            </div>
            <Divider className="w-full" decorative />
            <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
              {priceRows.map((row) => (
                <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)] flex-wrap" key={row.label}>
                  <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
                  <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex items-end gap-[var(--bh-space-md-8)]">
              <Input
                className="min-w-0 flex-1"
                hasHelperText={false}
                label="Promo code"
                leadingIcon={<RedeemIcon />}
                placeholder="Enter a code"
                size="md"
              />
              <Button size="md" variant="secondary">
                Apply
              </Button>
            </div>
            <Divider className="w-full" decorative />
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">Total after trial</p>
              <p className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">EGP 1,710 / month</p>
            </div>
          </section>

          <section
            aria-labelledby="payment-title"
            className={`${cardClass} flex w-[320px] shrink-0 flex-col gap-[var(--bh-space-xl-12)] @max-5xl/block:w-full @max-md/block:p-4`}
          >
            <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]" id="payment-title">
              Payment method
            </h2>
            {cards.map((item) => (
              <RadioCard
                checked={card === item.id}
                className="w-full"
                description={item.expires}
                inputProps={{ name: "payment-card", onChange: () => setCard(item.id) }}
                key={item.id}
                label={item.label}
                media={<PaymentIcon size="md" type={item.type} />}
                type="payment"
              />
            ))}
            <Button className="w-full" size="md" variant="secondary">
              <AddIcon aria-hidden="true" />
              Add a card
            </Button>
            <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-muted)]">
              Invoices go to billing@banhalabs.com
            </p>
          </section>
        </div>
      </main>
    </ExampleAppShell>
  )
}
