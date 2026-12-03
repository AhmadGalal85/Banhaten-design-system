import { PaymentIcon } from "@/components/ui/payment-icon"

export function PaymentIconDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <PaymentIcon type="visa" />
      <PaymentIcon type="mastercard" />
      <PaymentIcon type="amex" />
      <PaymentIcon type="apple-pay" />
      <PaymentIcon type="paypal" />
      <PaymentIcon />
    </div>
  )
}
