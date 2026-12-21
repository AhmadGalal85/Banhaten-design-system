import { InventoryTwo as InventoryIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarIcon } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Divider } from "@/components/ui/divider"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The original shipment summary: the order, its value, delivery method, duration and contact, and three numbered add-on services.",
  components: ["Avatar", "Badge", "Divider"],
}

const facts = [
  [
    { label: "Total Shipment Value", value: "$3,250,789" },
    { label: "Delivery Method", value: "Logistics Plan" },
  ],
  [
    { label: "Delivery Duration", value: "up to 60 days" },
    { label: "Contact Person", value: "John Smith" },
  ],
]

const services = ["Inventory Management Service", "Expedited Shipping Option", "Supply Chain Risk Assessment"]

export function Screen() {
  return (
    <section
      aria-label="Shipment summary"
      className={`${blockClass} flex w-full max-w-[450px] flex-col gap-[var(--bh-space-3xl-16)] overflow-hidden rounded-[var(--bh-radius-5xl-24)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-03)]`}
    >
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Avatar shape="rounded" size="2xl">
          <AvatarIcon>
            <InventoryIcon aria-hidden="true" />
          </AvatarIcon>
        </Avatar>
        <div className="flex flex-col">
          <h2 className="m-0 bh-text-heading-xs-medium text-[var(--bh-content-default)]">
            Supply Chain Management Solutions
          </h2>
          <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Order Number: #98765432</p>
        </div>
      </div>

      <div className="flex flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-grouped)] p-[var(--bh-space-4xl-20)]">
        {facts.map((row, index) => (
          <dl key={index} className="m-0 flex items-center gap-3 @max-[300px]/block:flex-col @max-[300px]/block:items-start">
            {row.map((fact) => (
              <div key={fact.label} className="flex flex-1 flex-col gap-[var(--bh-space-xs-4)] self-stretch justify-between">
                <dt className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{fact.label}</dt>
                <dd className="m-0 bh-text-body-lg-regular text-[var(--bh-content-default)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ))}

        <div className="flex items-center gap-[var(--bh-space-xl-12)]">
          <Badge badgeStyle="light" color="sky" size="sm">
            ADDITIONAL SERVICES
          </Badge>
          <Divider className="w-auto flex-1" decorative />
        </div>

        <ol className="m-0 flex list-none flex-wrap gap-x-[var(--bh-space-4xl-20)] gap-y-[var(--bh-space-3xl-16)] p-0">
          {services.map((service, index) => (
            <li key={service} className="flex items-center gap-[var(--bh-space-md-8)]">
              <Badge badgeStyle="light" color="neutral" number={index + 1} showNumber size="sm">
                {index + 1}
              </Badge>
              <span className="bh-text-body-xs-regular text-[var(--bh-content-default)]">{service}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
