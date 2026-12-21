import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Divider } from "@/components/ui/divider"
import { RadioCard } from "@/components/ui/radio-card"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A grocery delivery slot picker: pick a day, pick a two-hour window and confirm the total with delivery.",
  components: ["Badge", "Button group", "Radio card", "Divider", "Button"],
}

const days = ["Today", "Tue 9", "Wed 10", "Thu 11"]

const slots = [
  { id: "morning", label: "9:00 – 11:00 AM", description: "Morning · 2 slots left", price: "Free" },
  { id: "afternoon", label: "1:00 – 3:00 PM", description: "Afternoon", price: "EGP 15" },
  { id: "evening", label: "6:00 – 8:00 PM", description: "Evening · busy", price: "EGP 25" },
]

export function Screen() {
  const [day, setDay] = React.useState("Tue 9")
  const [slot, setSlot] = React.useState("afternoon")

  return (
    <section
      aria-label="Choose a delivery slot"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-start gap-[var(--bh-space-xl-12)]">
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Choose a delivery slot</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Banha Market · 6 items</p>
        </div>
        <Badge badgeStyle="light" color="green" size="sm">
          Free over EGP 500
        </Badge>
      </div>

      <ButtonGroup aria-label="Delivery day" className="self-start" size="sm">
        {days.map((label) => (
          <ButtonGroupItem key={label} aria-pressed={day === label} onClick={() => setDay(label)}>
            {label}
          </ButtonGroupItem>
        ))}
      </ButtonGroup>

      <div aria-label="Delivery window" className="flex flex-col gap-[var(--bh-space-md-8)]" role="radiogroup">
        {slots.map((item) => (
          <RadioCard
            key={item.id}
            checked={slot === item.id}
            className="w-full"
            description={item.description}
            inputProps={{ name: "delivery-slot", onChange: () => setSlot(item.id), value: item.id }}
            label={item.label}
            showSupportDescription={false}
            supportLabel={item.price}
            type="icon-radio-left"
          />
        ))}
      </div>

      <Divider className="w-full" />

      <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
        <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Total · incl. EGP 15 delivery</span>
          <span className="bh-text-body-md-semibold text-[var(--bh-content-default)]">EGP 501</span>
        </div>
        <Button size="md">Confirm slot</Button>
      </div>
    </section>
  )
}
