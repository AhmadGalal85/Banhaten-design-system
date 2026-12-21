import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The original payout summary: a bank or wallet switch, the balance available to withdraw and the withdraw button.",
  components: ["Badge", "Tabs", "Button"],
}

export function Screen() {
  const [destination, setDestination] = React.useState("bank")

  return (
    <section
      aria-label="Payout summary"
      className={`${blockClass} flex w-full max-w-[550px] flex-col gap-[var(--bh-space-6xl-32)] overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-01)]`}
    >
      <div className="flex items-center gap-[var(--bh-space-5xl-24)] @max-sm/block:flex-col @max-sm/block:items-start @max-sm/block:gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)]">
          <h2 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Payout Summary</h2>
          <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
            Track your earnings and manage withdrawals from recent orders.
          </p>
        </div>
        <Badge badgeStyle="light" color="blue" size="lg">
          Up to 10% APY
        </Badge>
      </div>

      <TabsRoot onValueChange={setDestination} value={destination}>
        <TabsList aria-label="Payout destination" fullWidth size="lg" variant="segment">
          <TabsTrigger value="bank">Bank Transfer</TabsTrigger>
          <TabsTrigger value="wallet">Transfer to Wallet</TabsTrigger>
        </TabsList>
      </TabsRoot>

      <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
        <div className="flex flex-col gap-[var(--bh-space-5xl-24)] rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-4xl-20)]">
          <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">Available Balance to Withdraw</p>
          <p className="m-0 bh-text-heading-xl-medium [--bh-font-family:var(--bh-font-family-mono)] text-[var(--bh-content-default)]">
            $20,000
          </p>
        </div>
        <Button className="w-full" size="lg">
          Withdraw Funds
        </Button>
      </div>
    </section>
  )
}
