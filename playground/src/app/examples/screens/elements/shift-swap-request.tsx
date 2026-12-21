import { ArrowForward as ArrowForwardIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A shift swap request: who gives up which shift, who covers it, the team impact and the reason, with approve or decline.",
  components: ["Avatar", "Badge", "Button"],
}

const shifts = [
  { label: "Gives up", day: "Thu 12 Dec", hours: "9:00 AM – 5:00 PM" },
  { label: "Takes", day: "Sat 14 Dec", hours: "9:00 AM – 5:00 PM" },
]

const rows = [
  { label: "Covered by", value: "Zeina Farouk" },
  { label: "Hours this week", value: "40 h · no overtime" },
  { label: "Team on Thursday", value: "4 of 5 people" },
]

const box =
  "flex flex-col gap-[var(--bh-space-sm-6)] rounded-[var(--bh-radius-xl-10)] bg-[var(--bh-bg-grouped)] p-[var(--bh-space-xl-12)]"

function Shift({ shift }: { shift: (typeof shifts)[number] }) {
  return (
    <div className={`${box} min-w-0 flex-1`}>
      <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{shift.label}</span>
      <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{shift.day}</span>
      <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{shift.hours}</span>
    </div>
  )
}

export function Screen() {
  return (
    <section
      aria-label="Shift swap request"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-start gap-[var(--bh-space-xl-12)]">
        <Avatar size="xl">
          <AvatarImage alt="" src={castPortrait("Seif Mahmoud")} />
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Shift swap request</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Seif Mahmoud · Support team</p>
        </div>
        <Badge badgeStyle="light" color="amber" size="sm">
          Pending
        </Badge>
      </div>

      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Shift shift={shifts[0]} />
        <ArrowForwardIcon
          aria-label="swaps to"
          className="size-[18px] shrink-0 text-[var(--bh-content-subtle)]"
        />
        <Shift shift={shifts[1]} />
      </div>

      <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
            <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
            <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{row.value}</dd>
          </div>
        ))}
      </dl>

      <blockquote className={`${box} m-0`}>
        <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
          “My sister’s wedding is on Thursday. Zeina agreed to cover my shift.”
        </p>
      </blockquote>

      <div className="flex items-center justify-end gap-[var(--bh-space-md-8)]">
        <Button size="md" variant="secondary">
          Decline
        </Button>
        <Button size="md">Approve swap</Button>
      </div>
    </section>
  )
}
