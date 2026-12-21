import * as React from "react"
import {
  Payments as PaymentsIcon,
  Verified as VerifiedIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PaymentIcon } from "@/components/ui/payment-icon"
import { RadioCard } from "@/components/ui/radio-card"
import { Tag } from "@/components/ui/tag"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Topping up a wallet: the balance, a payment method switch, the amount with quick presets, a saved card and the add button.",
  components: ["Badge", "Tabs", "Input", "Tag", "Radio card", "Payment icon", "Button"],
}

const presets = ["200", "500", "1,000", "2,000"]

const cards = [
  { id: "visa", label: "Visa •• 4417", description: "Expires 09/28", type: "visa" as const },
  { id: "mastercard", label: "Mastercard •• 9012", description: "Expires 03/27", type: "mastercard" as const },
]

export function Screen() {
  const [method, setMethod] = React.useState("card")
  const [amount, setAmount] = React.useState("1,000")

  return (
    <section
      aria-label="Top up wallet"
      className={`${blockClass} flex w-full max-w-[448px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-lg-semibold text-[var(--bh-content-default)]">Top up wallet</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Balance: EGP 1,320</p>
        </div>
        <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
          <VerifiedIcon aria-hidden="true" />
          No fees
        </Badge>
      </div>

      <TabsRoot onValueChange={setMethod} value={method}>
        <TabsList aria-label="Payment method" fullWidth size="md" variant="segment">
          <TabsTrigger value="card">Card</TabsTrigger>
          <TabsTrigger value="fawry">Fawry</TabsTrigger>
          <TabsTrigger value="bank">Bank transfer</TabsTrigger>
        </TabsList>
      </TabsRoot>

      <Input
        className="w-full"
        label="Amount"
        leadingIcon={<PaymentsIcon aria-hidden="true" />}
        message="Between EGP 50 and EGP 20,000"
        onChange={(event) => setAmount(event.target.value)}
        size="md"
        value={amount}
      />

      <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap @max-sm/block:grid @max-sm/block:grid-cols-2 @max-sm/block:[&>button]:w-full @max-sm/block:[&>button]:justify-center">
        {presets.map((preset) => (
          <Tag key={preset} asChild size="md" state={amount === preset ? "active" : "default"}>
            <button aria-pressed={amount === preset} onClick={() => setAmount(preset)} type="button">
              {`EGP ${preset}`}
            </button>
          </Tag>
        ))}
      </div>

      <div className="flex flex-col gap-[var(--bh-space-md-8)]">
        {cards.map((card) => (
          <RadioCard
            key={card.id}
            className="w-full"
            description={card.description}
            inputProps={{ defaultChecked: card.id === "visa", name: "top-up-card", value: card.id }}
            label={card.label}
            media={<PaymentIcon aria-hidden="true" size="md" type={card.type} />}
            type="payment"
          />
        ))}
      </div>

      <Button className="w-full" size="lg">
        {`Add EGP ${amount}`}
      </Button>
    </section>
  )
}
