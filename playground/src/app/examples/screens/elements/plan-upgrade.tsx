import * as React from "react"
import { CheckCircle as CheckCircleIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A plan upgrade card: monthly or yearly billing, the Pro price per seat, what is included and the upgrade button.",
  components: ["Badge", "Button group", "Button"],
}

const billing = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly · save 20%" },
]

const features = [
  "Unlimited projects and boards",
  "Shared calendars and reminders",
  "Priority support in Arabic and English",
  "Exports to Excel and PDF",
]

export function Screen() {
  const [period, setPeriod] = React.useState("yearly")

  return (
    <section
      aria-label="Pro plan"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-start gap-[var(--bh-space-xl-12)]">
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Pro plan</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">For growing teams at Banha Labs</p>
        </div>
        <Badge badgeStyle="light" color="purple" size="sm">
          Most popular
        </Badge>
      </div>

      <ButtonGroup aria-label="Billing period" className="self-start" size="sm">
        {billing.map((item) => (
          <ButtonGroupItem key={item.id} aria-pressed={period === item.id} onClick={() => setPeriod(item.id)}>
            {item.label}
          </ButtonGroupItem>
        ))}
      </ButtonGroup>

      <p className="m-0 flex items-end gap-[var(--bh-space-sm-6)]">
        <span className="bh-text-heading-xl-medium text-[var(--bh-content-default)]">EGP 239</span>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">/ seat a month</span>
      </p>

      <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-lg-10)] p-0">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-[var(--bh-space-md-8)]">
            <CheckCircleIcon
              aria-hidden="true"
              className="size-[18px] shrink-0 text-[var(--bh-content-success-default)]"
            />
            <span className="bh-text-body-sm-regular text-[var(--bh-content-default)]">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-center gap-[var(--bh-space-md-8)]">
        <Button className="w-full" size="lg">
          Upgrade to Pro
        </Button>
        <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
          Billed EGP 2,868 a year · cancel any time
        </p>
      </div>
    </section>
  )
}
