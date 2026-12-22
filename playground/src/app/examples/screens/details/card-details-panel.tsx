import * as React from "react"

import { Avatar, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, CloseButton } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { PaymentIcon } from "@/components/ui/payment-icon"
import { Progress } from "@/components/ui/progress"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { ToggleField } from "@/components/ui/toggle"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A virtual card's detail panel: balance, card number and CVC, a monthly spending limit and payment switches.",
  components: [
    "Payment Icon",
    "Close Button",
    "Tabs",
    "Badge",
    "Avatar",
    "Link Button",
    "Divider",
    "Input",
    "Select",
    "Progress",
    "Toggle",
  ],
}

const holders = ["Ahmed Galal", "Menna Hassan", "Malek Adel", "Laila Mansour"]
const periods = ["per week", "per month", "per year"]
const cardGroupClass =
  "flex flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-01)]"

const switches = [
  { id: "online", label: "Online payments", description: "Pay at web shops and apps", on: true },
  { id: "notify", label: "Notify on every payment", description: "Push and email", on: true },
  { id: "freeze", label: "Freeze card", description: "Temporarily block all payments", on: false },
]

function CardCell({
  label,
  action,
  value,
  divided,
}: {
  label: string
  action?: React.ReactNode
  value: string
  divided?: boolean
}) {
  return (
    <div
      className={`flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)] ${
        divided ? "border-s border-[var(--bh-border-subtle)]" : ""
      }`}
    >
      <div className="flex h-[var(--bh-space-4xl-20)] items-center justify-between">
        <span className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">{label}</span>
        {action}
      </div>
      <span className="bh-text-body-lg-medium text-[var(--bh-content-default)]">{value}</span>
    </div>
  )
}

export function Screen() {
  const [tab, setTab] = React.useState("details")
  const [period, setPeriod] = React.useState("per month")
  const [showCvc, setShowCvc] = React.useState(false)
  const [limit, setLimit] = React.useState("€ 5,000")

  return (
    <div className={`${blockClass} flex min-h-full flex-1 items-center justify-center bg-[var(--bh-bg-subtle)] px-3 py-6`}>
      <section
        aria-label="Card details"
        className="flex w-[540px] flex-col overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-03)] max-w-full"
      >
        <header className="flex items-center gap-[var(--bh-space-xl-12)] px-[var(--bh-space-5xl-24)] pb-[var(--bh-space-xl-12)] pt-[var(--bh-space-5xl-24)] flex-wrap @max-[40rem]/block:p-4">
          <PaymentIcon size="lg" type="visa" />
          <div className="flex min-w-0 flex-1 flex-col min-w-[136px]">
            <h1 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]">Main</h1>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              Account card · •••• 2502
            </p>
          </div>
          <CloseButton label="Close card details" size="md" />
        </header>

        <TabsRoot onValueChange={setTab} value={tab}>
          <div className="border-b border-[var(--bh-border-default)] px-[var(--bh-space-5xl-24)]">
            <TabsList aria-label="Card sections" size="md" variant="underline">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="activity">
                Activity
                <Badge badgeStyle="light" color="neutral" showNumber size="sm">
                  12
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="customize">Customize</TabsTrigger>
            </TabsList>
          </div>
        </TabsRoot>

        <div className="flex flex-col gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-5xl-24)] pb-[var(--bh-space-6xl-32)] pt-[var(--bh-space-5xl-24)] @max-[40rem]/block:p-4">
          <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
            <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Balance</span>
            <div className="flex items-end justify-between flex-wrap gap-2">
              <p className="m-0 bh-text-heading-xl-medium text-[var(--bh-content-default)]">
                <span className="text-[var(--bh-content-muted)]">€ </span>
                21,140
                <span className="text-[var(--bh-content-muted)]">.00</span>
              </p>
              <div className="flex items-center gap-[var(--bh-space-md-8)]">
                <AvatarGroup>
                  {holders.map((name) => (
                    <Avatar key={name} size="sm">
                      <AvatarImage alt={name} src={castPortrait(name)} />
                    </Avatar>
                  ))}
                </AvatarGroup>
                <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">4 assets</span>
              </div>
            </div>
          </div>

          <div className={cardGroupClass}>
            <CardCell
              action={
                <Button inline size="sm" variant="link">
                  Copy
                </Button>
              }
              label="Card number"
              value="5291 •••• •••• 2502"
            />
            <Divider className="w-full" />
            <div className="flex">
              <CardCell label="Expires" value="08/29" />
              <CardCell
                action={
                  <Button inline onClick={() => setShowCvc((value) => !value)} size="sm" variant="link">
                    {showCvc ? "Hide" : "Show"}
                  </Button>
                }
                divided
                label="CVC"
                value={showCvc ? "418" : "•••"}
              />
              <CardCell divided label="Type" value="Virtual debit" />
            </div>
          </div>

          <div className="flex flex-col gap-[var(--bh-space-md-8)]">
            <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">Spending limit</span>
            <div className="flex items-start gap-[var(--bh-space-md-8)]">
              <div className="@container/amount flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)]">
                <Input
                  aria-label="Spending limit"
                  className="w-full"
                  onChange={(event) => setLimit(event.target.value)}
                  size="md"
                  value={limit}
                />
                <div className="flex items-center gap-[var(--bh-space-xl-12)] @max-[280px]/amount:flex-col @max-[280px]/amount:items-stretch @max-[280px]/amount:gap-2">
                  <span className="shrink-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    € 1,240.50 spent this month
                  </span>
                  <div className="min-w-0 flex-1">
                    <Progress aria-label="Spent this month" labelPosition="none" size="lg" value={40} />
                  </div>
                </div>
              </div>
              <Select
                aria-label="Limit period"
                className="w-[132px] shrink-0"
                hasLabel={false}
                onValueChange={setPeriod}
                selectValue={period}
                size="md"
                value={period}
              >
                {periods.map((item) => (
                  <SelectMenuItem key={item} label={item} value={item} />
                ))}
              </Select>
            </div>
          </div>

          <div
            role="group"
            aria-label="Card controls"
            className={`${cardGroupClass} divide-y divide-[var(--bh-border-subtle)]`}
          >
            {switches.map((item) => (
              <div key={item.id} className="flex flex-col p-[var(--bh-space-3xl-16)]">
                <ToggleField
                  className="w-full"
                  controlPosition="end"
                  defaultChecked={item.on}
                  description={item.description}
                  label={item.label}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
