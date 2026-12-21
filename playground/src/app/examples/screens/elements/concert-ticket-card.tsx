import {
  Coffee as CoffeeIcon,
  LocalParking as LocalParkingIcon,
  Luggage as LuggageIcon,
  QrCodeTwo as QrCodeIcon,
  Wallet as WalletIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ContentDivider } from "@/components/ui/divider"
import { Tag } from "@/components/ui/tag"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A concert ticket: cover art, the event and seat count, date, doors, gate and venue, what is included and wallet and QR actions.",
  components: ["Badge", "Attribute", "Content divider", "Tag", "Button"],
}

const cover = new URL("../../../../assets/images/art-24.jpg", import.meta.url).href

const columns = [
  [
    { label: "Date", value: "Fri 12 Mar" },
    { label: "Gate", value: "B · Row 4" },
  ],
  [
    { label: "Doors open", value: "7:30 PM" },
    { label: "Venue", value: "Corniche Hall" },
  ],
]

const included = [
  { label: "Free parking", icon: <LocalParkingIcon aria-hidden="true" /> },
  { label: "Welcome drink", icon: <CoffeeIcon aria-hidden="true" /> },
  { label: "Coat check", icon: <LuggageIcon aria-hidden="true" /> },
]

export function Screen() {
  return (
    <article
      aria-label="Nile Jazz Night ticket"
      className={`${blockClass} flex w-full max-w-[448px] flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-02)]`}
    >
      <img alt="" className="h-[160px] w-full object-cover" src={cover} />
      <div className="flex flex-col gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)]">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
            <h2 className="m-0 bh-text-heading-xs-medium text-[var(--bh-content-default)]">Nile Jazz Night</h2>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Ticket #JZ-20418 · 2 seats</p>
          </div>
          <Badge badgeStyle="light" color="green" size="sm" type="dot">
            Confirmed
          </Badge>
        </div>

        <div className="flex gap-[var(--bh-space-3xl-16)]">
          {columns.map((column, index) => (
            <AttributeList
              key={index}
              className="flex-1 gap-y-[var(--bh-space-md-8)]"
              layout="stacked"
            >
              {column.map((row) => (
                <AttributeItem key={row.label} label={row.label}>
                  {row.value}
                </AttributeItem>
              ))}
            </AttributeList>
          ))}
        </div>

        <ContentDivider type="dotted">Included</ContentDivider>

        <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
          {included.map((item) => (
            <Tag key={item.label} icon={item.icon} size="md" type="icon">
              {item.label}
            </Tag>
          ))}
        </div>

        <div className="flex items-center gap-[var(--bh-space-md-8)] @max-[345px]/block:flex-col @max-[345px]/block:items-stretch">
          <Button className="flex-1 @max-[345px]/block:flex-none" size="lg" variant="secondary">
            <WalletIcon aria-hidden="true" data-icon="inline-start" />
            Add to wallet
          </Button>
          <Button className="flex-1 @max-[345px]/block:flex-none" size="lg">
            <QrCodeIcon aria-hidden="true" data-icon="inline-start" />
            Show QR code
          </Button>
        </div>
      </div>
    </article>
  )
}
