import {
  Call as CallIcon,
  Chat as ChatIcon,
  LocalShipping as LocalShippingIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { HorizontalStepItem } from "@/components/ui/expanded/Steps"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A delivery tracking card: four order steps, the courier with chat and call, and where the order goes.",
  components: ["Badge", "Steps", "Avatar", "Button", "Divider"],
}

const steps = [
  { label: "Placed", caption: "9:12 AM", done: true },
  { label: "Packed", caption: "11:40 AM", done: true },
  { label: "On the way", caption: "3:55 PM", done: false },
  { label: "Delivered", caption: "By 5:00 PM", done: false },
]

const rows = [
  { label: "Deliver to", value: "14 Farid Nada St, Banha" },
  { label: "Items", value: "6 · EGP 486" },
  { label: "Payment", value: "Cash on delivery" },
]

export function Screen() {
  return (
    <section
      aria-label="Order BL-2048"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-6xl-32)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-start gap-[var(--bh-space-xl-12)]">
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Order #BL-2048</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Arrives today, 4:30 – 5:00 PM</p>
        </div>
        <Badge badgeStyle="light" color="blue" size="sm" type="leading-icon">
          <LocalShippingIcon aria-hidden="true" />
          Arriving today
        </Badge>
      </div>

      <div aria-label="Order progress" className="flex w-full" role="list">
        {steps.map((step, index) => (
          <div key={step.label} className="flex min-w-0 flex-1" role="listitem">
            <HorizontalStepItem
              caption={step.caption}
              className="w-full"
              indicator={step.done ? "icon" : "dot-lg"}
              label={step.label}
              showTrailingLine={index < steps.length - 1}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
        <div className="flex items-center gap-[var(--bh-space-xl-12)]">
          <Avatar size="xl">
            <AvatarImage alt="" src={castPortrait("Malek Adel")} />
          </Avatar>
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
            <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">Malek Adel</span>
            <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Your courier · 1.2 km away</span>
          </div>
          <Button aria-label="Chat with Malek" size="icon-md" variant="secondary">
            <ChatIcon aria-hidden="true" />
          </Button>
          <Button aria-label="Call Malek" size="icon-md" variant="secondary">
            <CallIcon aria-hidden="true" />
          </Button>
        </div>
        <Divider className="w-full" />
        <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
              <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
              <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
