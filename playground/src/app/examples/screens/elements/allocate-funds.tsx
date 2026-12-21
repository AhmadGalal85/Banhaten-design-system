import * as React from "react"
import { Add as AddIcon, Remove as RemoveIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The original allocate funds card: step an amount up or down for procurement, a reserve note and allocate.",
  components: ["Button", "Input"],
}

const step = 1000

function parse(text: string) {
  const value = Number(text.replace(/[^0-9]/g, ""))
  return Number.isFinite(value) ? value : 0
}

export function Screen() {
  const [amount, setAmount] = React.useState("10,000")
  const change = (delta: number) =>
    setAmount((text) => Math.max(0, parse(text) + delta).toLocaleString("en-US"))

  return (
    <section
      aria-label="Allocate funds"
      className={`${blockClass} flex w-full max-w-[500px] flex-col gap-[var(--bh-space-5xl-24)] overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-raised)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-04)]`}
    >
      <div className="flex flex-col gap-[var(--bh-space-md-8)]">
        <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Allocate Funds</h2>
        <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
          Enter the amount to allocate for procurement or fulfillment
        </p>
      </div>

      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Button aria-label="Decrease amount" onClick={() => change(-step)} size="icon-xl" variant="secondary">
          <RemoveIcon aria-hidden="true" />
        </Button>
        <div className="min-w-0 flex-1">
          <Input
            aria-label="Amount"
            className="w-full"
            inlineLeadingAddon="$"
            kind="inline-add-on"
            onChange={(event) => setAmount(event.target.value)}
            size="lg"
            value={amount}
          />
        </div>
        <Button aria-label="Increase amount" onClick={() => change(step)} size="icon-xl" variant="secondary">
          <AddIcon aria-hidden="true" />
        </Button>
      </div>

      <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
        Funds will be reserved for supplier payouts, restocking, or warehouse operations. Ensure sufficient balance
        in your finance hub or linked payment.
      </p>

      <div className="flex gap-[var(--bh-space-xl-12)] pt-[var(--bh-space-xs-4)]">
        <Button className="flex-1" size="lg" variant="soft">
          Cancel
        </Button>
        <Button className="flex-1" size="lg">
          Allocate
        </Button>
      </div>
    </section>
  )
}
