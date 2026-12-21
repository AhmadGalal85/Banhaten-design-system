import { MoreHoriz as MoreHorizIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button, CloseButton } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The original payment record: the client and job, three logged tasks with hours, the platform fee and the take-home amount.",
  components: ["Close button", "Company logo", "Badge", "Button"],
}

const tasks = [
  "Inventory Reconciliation – Zone A",
  "Stock Variance Review – Zone B",
  "Cycle Count Discrepancy Report – Zone C",
]

export function Screen() {
  return (
    <section
      aria-label="Payment record"
      className={`${blockClass} flex w-full max-w-[560px] flex-col gap-[var(--bh-space-5xl-24)] overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-raised)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-03)]`}
    >
      <div className="flex items-center justify-between pb-[var(--bh-space-md-8)]">
        <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Payment Record</h2>
        <CloseButton size="lg" variant="ghost" />
      </div>

      <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
        <div className="flex flex-col gap-[var(--bh-space-4xl-20)]">
          <dl className="m-0 flex min-h-[60px]">
            <div className="flex flex-1 flex-col gap-[var(--bh-space-xs-4)]">
              <dt className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Company</dt>
              <dd className="m-0 flex items-center gap-[var(--bh-space-md-8)]">
                <CompanyLogo aria-hidden="true" logo="logo01" size="md" />
                <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">Acme Corp.</span>
              </dd>
            </div>
            <div className="flex flex-1 flex-col gap-[var(--bh-space-xs-4)]">
              <dt className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Job</dt>
              <dd className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">
                Inventory Analysis / Optimization
              </dd>
            </div>
          </dl>
          <div className="flex items-center gap-[var(--bh-space-xl-12)]">
            <Badge badgeStyle="light" color="golden" size="lg" type="dot">
              Pending
            </Badge>
            <Badge badgeStyle="light" color="blue" size="lg">
              Hourly
            </Badge>
          </div>
        </div>

        <div className="flex flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)]">
          <ul className="m-0 flex list-none flex-col p-0">
            {tasks.map((task, index) => (
              <li
                key={task}
                className={`flex items-center justify-between gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] pb-[var(--bh-space-xl-12)] ${
                  index === 0 ? "" : "pt-[var(--bh-space-xl-12)]"
                }`}
              >
                <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xs-4)]">
                  <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-default)]">{task}</p>
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Monday, 7 May 2025</p>
                </div>
                <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">4:30</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-end gap-[var(--bh-space-md-8)] bh-text-body-md-semibold text-[var(--bh-content-brand-default)]">
            <span>Total</span>
            <span>8:00</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-xl-12)]">
          <dl className="m-0 flex w-full flex-col gap-[var(--bh-space-3xl-16)]">
            <div className="flex items-center justify-between border-b border-[var(--bh-border-subtle)] pb-[var(--bh-space-xl-12)]">
              <dt className="bh-text-body-md-medium text-[var(--bh-content-subtle)]">8 Hours of work</dt>
              <dd className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">$5.000.00</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="bh-text-body-md-medium text-[var(--bh-content-subtle)]">Commission (Platform Fee)</dt>
              <dd className="m-0 flex items-center gap-[var(--bh-space-sm-6)]">
                <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">-1,000.00</span>
                <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">(20%)</span>
              </dd>
            </div>
          </dl>
          <div className="flex flex-col items-end gap-[var(--bh-space-md-8)]">
            <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-brand-default)]">Take Home</p>
            <p className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-brand-default)]">$4,000.00</p>
          </div>
        </div>
      </div>

      <div className="flex items-end justify-end gap-[var(--bh-space-md-8)] pt-[var(--bh-space-md-8)]">
        <Button size="lg" variant="soft">
          Export invoice
        </Button>
        <Button aria-label="More actions" size="icon-lg" variant="soft">
          <MoreHorizIcon aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
