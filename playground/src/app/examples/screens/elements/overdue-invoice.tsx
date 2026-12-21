import { Mail as MailIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An overdue invoice card: amount, how late it is, the line items and total, with a reminder and a mark-as-paid action.",
  components: ["Badge", "Divider", "Button"],
}

const lines = [
  { label: "Brand design", amount: "EGP 8,000" },
  { label: "Print run · 500 copies", amount: "EGP 3,000" },
  { label: "VAT 14%", amount: "EGP 1,540" },
]

export function Screen() {
  return (
    <section
      aria-label="Invoice INV-0142"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <header className="flex items-start gap-[var(--bh-space-xl-12)]">
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Invoice INV-0142</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Banha Labs → Nile Print Co.</p>
        </div>
        <Badge badgeStyle="light" color="danger" size="sm">
          Overdue
        </Badge>
      </header>

      <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
        <p className="m-0 bh-text-heading-xl-medium text-[var(--bh-content-default)]">EGP 12,540</p>
        <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-danger-default)]">
          Was due Thu 28 Nov · 2 days ago
        </p>
      </div>

      <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
        {lines.map((line) => (
          <div key={line.label} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
            <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{line.label}</dt>
            <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{line.amount}</dd>
          </div>
        ))}
      </dl>

      <Divider className="w-full" />

      <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
        <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Total</span>
        <span className="bh-text-body-md-semibold text-[var(--bh-content-default)]">EGP 12,540</span>
      </div>

      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Button className="flex-1" size="md" variant="secondary">
          <MailIcon aria-hidden="true" data-icon="inline-start" />
          Send reminder
        </Button>
        <Button className="flex-1" size="md">
          Mark as paid
        </Button>
      </div>
    </section>
  )
}
