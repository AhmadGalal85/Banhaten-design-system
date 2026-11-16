import * as React from "react"

import { Input } from "@/components/ui/input"

export function InputActionsDemo() {
  const [quantity, setQuantity] = React.useState("1")
  const [reference, setReference] = React.useState("")
  const [applied, setApplied] = React.useState("Choose your tickets, then apply a promo code.")

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <Input
        kind="quantity"
        label="Tickets"
        quantityLabel="tickets"
        min={0}
        max={10}
        step={1}
        value={quantity}
        onChange={(event) => setQuantity(event.currentTarget.value)}
      />
      <Input
        kind="trailing-button"
        label="Promo code"
        placeholder="BANHA26"
        buttonLabel="Apply"
        value={reference}
        onChange={(event) => setReference(event.currentTarget.value)}
        buttonProps={{
          onClick: () => setApplied(`${quantity || "0"} tickets${reference ? ` · ${reference}` : ""}`),
        }}
      />
      <p role="status" className="text-[var(--bh-content-subtle)]">{applied}</p>
    </div>
  )
}
