import * as React from "react"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { VerticalStepItem } from "@/components/ui/expanded/Steps"
import { Tabs } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A refund in two layouts side by side: a summary with details and the refund ID, and a tabbed view with progress and payment.",
  components: ["Avatar", "Button", "Badge", "Tabs", "Steps"],
}

const section =
  "flex flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] p-[var(--bh-space-4xl-20)]"

function Person() {
  return (
    <div className={`${section} bg-[var(--bh-bg-subtle)]`}>
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Avatar size="xl">
          <AvatarImage alt="" src={castPortrait("Farida Mostafa")} />
        </Avatar>
        <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <p className="m-0 bh-text-heading-xs-medium text-[var(--bh-content-default)]">Farida Mostafa</p>
          <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">farida@banhalabs.com</p>
        </div>
      </div>
      <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
        <p className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">EGP 1,180</p>
        <p className="m-0 bh-text-body-lg-regular text-[var(--bh-content-subtle)]">Mon 8 Mar 2050, 10:12 AM</p>
      </div>
    </div>
  )
}

function Rows({ rows }: { rows: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="m-0 flex flex-col gap-[var(--bh-space-3xl-16)]">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
          <dt className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
          <dd className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

const steps = [
  { label: "Refund requested", caption: "Mon 8 Mar, 10:12 AM", done: true },
  { label: "Approved by the shop", caption: "Mon 8 Mar, 2:40 PM", done: true },
  { label: "Money on its way", caption: "Usually 3–5 working days", done: false },
]

export function Screen() {
  const [tab, setTab] = React.useState("refund")

  return (
    <div className={`${blockClass} flex w-full max-w-[1000px] flex-wrap items-start justify-center gap-[clamp(20px,4%,40px)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[clamp(12px,4%,48px)]`}>
      <section aria-label="Refund summary" className="flex min-w-0 max-w-[500px] flex-[1_1_320px] flex-col gap-[var(--bh-space-4xl-20)]">
        <div aria-hidden="true" className="h-[56px]" />
        <Person />
        <Button className="w-full" size="xl">
          Copy refund ID
        </Button>
        <div className={section}>
          <h2 className="m-0 bh-text-heading-xs-medium text-[var(--bh-content-default)]">Details</h2>
          <Rows
            rows={[
              {
                label: "Status",
                value: (
                  <Badge badgeStyle="light" color="blue" size="lg" type="dot">
                    Processing
                  </Badge>
                ),
              },
              { label: "Amount paid", value: "EGP 1,200" },
              { label: "Shop fee", value: "EGP 20" },
              { label: "Refund", value: "EGP 1,180" },
            ]}
          />
        </div>
        <div className={`${section} gap-[var(--bh-space-xl-12)] bg-[var(--bh-bg-subtle)]`}>
          <h2 className="m-0 bh-text-heading-xs-medium text-[var(--bh-content-default)]">Refund ID</h2>
          <div className="flex items-center gap-[var(--bh-space-3xl-16)]">
            <p className="m-0 min-w-0 flex-1 bh-text-body-md-regular text-[var(--bh-content-default)]">RF-27-0388-EG</p>
            <Button size="lg" variant="soft">
              Copy
            </Button>
          </div>
        </div>
        <div className="py-[var(--bh-space-md-8)]">
          <Button className="w-full" size="md" variant="ghost-primary">
            Contact the shop
          </Button>
        </div>
      </section>

      <section aria-label="Refund details" className="flex min-w-0 max-w-[500px] flex-[1_1_320px] flex-col gap-[var(--bh-space-4xl-20)]">
        <Tabs
          ariaLabel="Refund"
          className="w-full"
          items={[
            { label: "Refund", value: "refund" },
            { label: "Order #77120", value: "order" },
          ]}
          onValueChange={setTab}
          size="lg"
          value={tab}
          variant="underline"
        />
        <Person />
        <Button className="w-full" size="xl">
          Download receipt
        </Button>
        <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">Progress</h2>
          <div className={section}>
            <div className="flex flex-col">
              {steps.map((step, index) => (
                <VerticalStepItem
                  key={step.label}
                  caption={step.caption}
                  hasActionButtons={false}
                  hasSlotContent={false}
                  hasSupportText={false}
                  indicator={step.done ? "icon" : "dot-lg"}
                  label={step.label}
                  showBottomPadding={false}
                  showLine={index < steps.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">Payment</h2>
          <div className={section}>
            <Rows
              rows={[
                { label: "Method", value: "Visa •• 4417" },
                { label: "Reason", value: "Item arrived damaged" },
                { label: "Back to", value: "Card in 3–5 days" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
