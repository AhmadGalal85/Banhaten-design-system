import { PaymentIcon } from "@/components/ui/payment-icon"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const row = "flex flex-wrap items-center gap-[var(--bh-space-md-8)]"

const baseCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <PaymentIcon type="visa" />
  <PaymentIcon type="mastercard" />
  <PaymentIcon type="amex" />
  <PaymentIcon type="apple-pay" />
  <PaymentIcon type="paypal" />
  <PaymentIcon />
</div>`

export function PaymentIconPage() {
  return (
    <ComponentDocPage
      componentId="payment-icon"
      title="Payment Icon"
      description="Card network and wallet marks for billing, checkout and invoices."
      base={{
        children: (
          <div className={row}>
            <PaymentIcon type="visa" />
            <PaymentIcon type="mastercard" />
            <PaymentIcon type="amex" />
            <PaymentIcon type="apple-pay" />
            <PaymentIcon type="paypal" />
            <PaymentIcon />
          </div>
        ),
        code: baseCode,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <PaymentIcon size="sm" type="mastercard" />
  <PaymentIcon size="md" type="mastercard" />
  <PaymentIcon size="lg" type="mastercard" />
</div>`,
    children: (
      <div className={row}>
        <PaymentIcon size="sm" type="mastercard" />
        <PaymentIcon size="md" type="mastercard" />
        <PaymentIcon size="lg" type="mastercard" />
      </div>
    ),
  },
  {
    id: "with-details",
    title: "With card details",
    description: "When the text names the card, hide the icon so the name is not read twice.",
    code: `<div className="flex items-center gap-[var(--bh-space-xl-12)]">
  <PaymentIcon aria-hidden type="visa" />
  <div className="flex flex-col">
    <span className="text-sm text-[var(--bh-content-default)]">Visa ending 4242</span>
    <span className="text-xs text-[var(--bh-content-subtle)]">Expires 08/28</span>
  </div>
</div>`,
    children: (
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <PaymentIcon aria-hidden type="visa" />
        <div className="flex flex-col">
          <span className="text-sm text-[var(--bh-content-default)]">Visa ending 4242</span>
          <span className="text-xs text-[var(--bh-content-subtle)]">Expires 08/28</span>
        </div>
      </div>
    ),
  },
  {
    id: "accepted",
    title: "Accepted cards",
    code: `<div className="flex flex-col gap-[var(--bh-space-sm-6)]">
  <span className="text-xs text-[var(--bh-content-subtle)]">We accept</span>
  <div className="flex items-center gap-[var(--bh-space-sm-6)]">
    <PaymentIcon size="sm" type="visa" />
    <PaymentIcon size="sm" type="mastercard" />
    <PaymentIcon size="sm" type="amex" />
  </div>
</div>`,
    children: (
      <div className="flex flex-col gap-[var(--bh-space-sm-6)]">
        <span className="text-xs text-[var(--bh-content-subtle)]">We accept</span>
        <div className="flex items-center gap-[var(--bh-space-sm-6)]">
          <PaymentIcon size="sm" type="visa" />
          <PaymentIcon size="sm" type="mastercard" />
          <PaymentIcon size="sm" type="amex" />
        </div>
      </div>
    ),
  },
]
