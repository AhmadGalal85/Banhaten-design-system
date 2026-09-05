import * as React from "react"

import { Input } from "@/components/ui/input"

export function InputActionsDemo() {
  const [quantity, setQuantity] = React.useState("1")
  const [reference, setReference] = React.useState("")
  const [applied, setApplied] = React.useState("Choose a quantity, then apply your reference.")

  return (
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <Input
        kind="quantity"
        label="Order quantity"
        quantityLabel="order quantity"
        min={0}
        max={10}
        step={1}
        value={quantity}
        onChange={(event) => setQuantity(event.currentTarget.value)}
      />
      <Input
        kind="trailing-button"
        label="Order reference"
        placeholder="Reference"
        buttonLabel="Apply"
        value={reference}
        onChange={(event) => setReference(event.currentTarget.value)}
        buttonProps={{
          onClick: () => setApplied(`${quantity || "0"} items${reference ? ` · ${reference}` : ""}`),
        }}
      />
      <p role="status" className="text-[var(--bh-content-subtle)]">{applied}</p>
    </div>
  )
}
