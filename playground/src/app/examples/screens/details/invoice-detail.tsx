import {
  Check as CheckIcon,
  EventBusy as EventBusyIcon,
  QrCodeTwo as QrCode2Icon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import { Divider } from "@/components/ui/divider"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An overdue client invoice: parties, line items, totals, a pay link with QR code and the follow-up actions.",
  components: ["Company Logo", "Divider", "Link Button", "Badge", "Button"],
}

const parties = [
  {
    label: "From",
    name: "Banha Labs",
    lines: ["Product design studio", "Banha, Egypt"],
  },
  {
    label: "Billed to",
    name: "Blue Ocean Media",
    lines: ["finance@blueocean.media", "Rotterdam, NL"],
  },
]

const lines = [
  { description: "User testing sessions", qty: "12", rate: "€500.00", amount: "€6,000.00" },
  { description: "Report and recommendations", qty: "1", rate: "€2,750.00", amount: "€2,750.00" },
]

const rowClass =
  "flex items-center gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] py-[var(--bh-space-xl-12)]"

export function Screen() {
  return (
    <div className={`${blockClass} flex min-h-full flex-1 items-center justify-center bg-[var(--bh-bg-subtle)] px-3 py-6`}>
      <article
        aria-label="Invoice C-23877"
        className="flex w-[592px] flex-col overflow-hidden rounded-[var(--bh-radius-4xl-20)] bg-[var(--bh-bg-subtle)] shadow-[var(--elevation-02)] max-w-full"
      >
        <div className="flex flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-01)]">
          <header className="flex items-center gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-4xl-20)] flex-wrap @max-[40rem]/block:p-4">
            <CompanyLogo logo="logo09" size="xl" />
            <div className="flex min-w-0 flex-1 flex-col">
              <h1 className="m-0 bh-text-heading-xs-medium text-[var(--bh-content-default)]">Blue Ocean Media</h1>
              <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                C-23877 · E-commerce platform · User testing
              </p>
            </div>
            <div className="flex flex-col items-end gap-[var(--bh-space-xxs-2)]">
              <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Due date</span>
              <span className="bh-text-body-sm-medium text-[var(--bh-content-danger-default)]">Nov 12, 2026</span>
            </div>
          </header>

          <div className="flex flex-col gap-[var(--bh-space-4xl-20)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-4xl-20)] @max-[40rem]/block:p-4">
            <div className="flex gap-[var(--bh-space-5xl-24)] @max-lg/block:flex-col @max-lg/block:gap-3">
              {parties.map((party) => (
                <div key={party.label} className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{party.label}</span>
                  <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{party.name}</span>
                  {party.lines.map((line) => (
                    <span key={line} className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                      {line}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            <div role="table" aria-label="Line items" className="flex flex-col @max-xl/block:[&>[role=row]]:grid @max-xl/block:[&>[role=row]]:grid-cols-[1fr_auto_auto] @max-xl/block:[&>[role=row]>:first-child]:col-span-3 @max-xl/block:[&>[role=row]]:gap-y-1">
              <div role="row" className={rowClass}>
                <span role="columnheader" className="flex-1 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  Description
                </span>
                <span role="columnheader" className="w-[40px] text-end bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  Qty
                </span>
                <span role="columnheader" className="w-[88px] text-end bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  Rate
                </span>
                <span role="columnheader" className="w-[96px] text-end bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  Amount
                </span>
              </div>
              {lines.map((line) => (
                <div key={line.description} role="row" className={rowClass}>
                  <span role="cell" className="flex-1 bh-text-body-sm-medium text-[var(--bh-content-default)]">
                    {line.description}
                  </span>
                  <span role="cell" className="w-[40px] text-end bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    {line.qty}
                  </span>
                  <span role="cell" className="w-[88px] text-end bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    {line.rate}
                  </span>
                  <span role="cell" className="w-[96px] text-end bh-text-body-sm-semibold text-[var(--bh-content-default)]">
                    {line.amount}
                  </span>
                </div>
              ))}
            </div>

            <dl className="m-0 flex flex-col items-end gap-[var(--bh-space-md-8)]">
              <div className="flex w-[280px] items-end justify-between max-w-full">
                <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Subtotal</dt>
                <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">€8,750.00</dd>
              </div>
              <div className="flex w-[280px] items-end justify-between max-w-full">
                <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">VAT (reverse charged)</dt>
                <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">€0.00</dd>
              </div>
              <div className="flex w-[280px] items-end justify-between max-w-full">
                <dt className="bh-text-body-sm-medium text-[var(--bh-content-default)]">Total due</dt>
                <dd className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">€8,750.00</dd>
              </div>
            </dl>

            <Divider className="w-full" type="dotted" />

            <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
              <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)]">
                <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Scan or open to pay</span>
                <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                  <span className="bh-text-body-lg-medium text-[var(--bh-content-default)]">banha.to/r/c23877</span>
                  <Button inline linkStyle="danger" size="sm" variant="link">
                    Copy
                  </Button>
                </div>
                <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                  <Badge badgeStyle="light" color="blue" size="sm" type="dot">
                    USDC
                  </Badge>
                  <Badge badgeStyle="light" color="blue" size="sm" type="dot">
                    EURC
                  </Badge>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">· SEPA transfer</span>
                </div>
              </div>
              <div className="flex rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] p-[var(--bh-space-xs-4)]">
                <QrCode2Icon aria-label="QR code for banha.to/r/c23877" className="size-[var(--bh-space-9xl-64)] text-[var(--bh-content-subtle)]" role="img" />
              </div>
            </div>
          </div>
        </div>

        <footer className="flex items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-3xl-16)] flex-wrap @max-[40rem]/block:p-4">
          <EventBusyIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-danger-default)]" />
          <span className="flex-1 bh-text-body-xs-regular text-[var(--bh-content-subtle)] @max-xl/block:basis-[80%]">Payment is 12 days late</span>
          <Button size="sm" variant="secondary">
            Edit
          </Button>
          <Button size="sm" variant="secondary">
            <CheckIcon aria-hidden="true" />
            Mark as paid
          </Button>
          <Button size="sm" variant="danger">
            <SendIcon aria-hidden="true" />
            Send reminder
          </Button>
        </footer>
      </article>
    </div>
  )
}
