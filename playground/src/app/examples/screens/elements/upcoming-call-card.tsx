import {
  KeyboardArrowDown as KeyboardArrowDownIcon,
  MoreHoriz as MoreHorizIcon,
  Videocam as VideocamIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An upcoming call: the meeting picker above a card with the host, date, time, place, guests and join buttons.",
  components: ["Button", "Badge", "Item", "Avatar", "Avatar group", "Divider"],
}

const details = [
  { label: "Date", value: "Mon 8 Mar" },
  { label: "Time", value: "11:00 AM (GMT+2)" },
  { label: "Where", value: "Google Meet" },
]

const guests = [
  "Ahmed Galal",
  "Laila Mansour",
  "Malek Adel",
  "Salma Nabil",
  "Wesam Tarek",
  "Zeina Farouk",
  "Naguib Fawzy",
]

export function Screen() {
  return (
    <div className={`${blockClass} flex w-full max-w-[320px] flex-col items-end gap-[var(--bh-space-md-8)]`}>
      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Button size="lg" variant="secondary">
          <VideocamIcon aria-hidden="true" data-icon="inline-start" />
          Design review
          <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
        </Button>
        <Button aria-label="More options" size="icon-lg" variant="secondary">
          <MoreHorizIcon aria-hidden="true" />
        </Button>
      </div>

      <section
        aria-label="Upcoming call"
        className="flex w-full flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] shadow-[var(--elevation-03)]"
      >
        <div className="flex items-center justify-between">
          <h2 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">Upcoming call</h2>
          <Badge badgeStyle="light" color="green" size="sm" type="dot">
            In 15 min
          </Badge>
        </div>

        <Item size="sm" variant="muted">
          <ItemMedia variant="default">
            <Avatar size="lg">
              <AvatarImage alt="" src={castPortrait("Menna Hassan")} />
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Menna Hassan</ItemTitle>
            <ItemDescription>Host · Engineering manager</ItemDescription>
          </ItemContent>
        </Item>

        <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
          {details.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
              <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
              <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{row.value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
            <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Guests</dt>
            <dd className="m-0">
              <AvatarGroup>
                {guests.map((name) => (
                  <Avatar key={name} size="md">
                    <AvatarImage alt={name} src={castPortrait(name)} />
                  </Avatar>
                ))}
                <AvatarGroupCount size="md">+10</AvatarGroupCount>
              </AvatarGroup>
            </dd>
          </div>
        </dl>

        <Divider className="w-full" />

        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Button className="flex-1" size="md" variant="outline">
            Reschedule
          </Button>
          <Button className="flex-1" size="md">
            <VideocamIcon aria-hidden="true" data-icon="inline-start" />
            Join call
          </Button>
        </div>
      </section>
    </div>
  )
}
