import * as React from "react"
import {
  Lock as LockIcon,
  NotificationsActive as NotificationsActiveIcon,
  Sync as SyncIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

import { GoogleMark } from "../../shared/google-mark"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A connect-your-calendar card: Banhaten and Google marks, three benefits, a connect action and a holidays option.",
  components: ["Item", "Button", "Checkbox"],
}

const benefits = [
  { title: "Two-way sync", description: "Changes show up in both places within a minute", icon: <SyncIcon /> },
  { title: "Smart reminders", description: "We nudge you 10 minutes before each call", icon: <NotificationsActiveIcon /> },
  { title: "Private by default", description: "Teammates only see that you are busy", icon: <LockIcon /> },
]

export function Screen() {
  const [holidays, setHolidays] = React.useState<boolean | "indeterminate">(true)

  return (
    <section
      aria-label="Connect Google Calendar"
      className={`${blockClass} flex w-full max-w-[448px] flex-col items-center gap-[var(--bh-space-5xl-24)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,6%,32px)] shadow-[var(--elevation-03)]`}
    >
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <img alt="Banhaten" className="size-8" src={new URL("../../../../../../Logo/Banhaten logo.png", import.meta.url).href} />
        <SyncIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-muted)]" />
        <GoogleMark />
      </div>

      <div className="flex w-full flex-col items-center gap-[var(--bh-space-sm-6)] text-center">
        <h2 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Connect Google Calendar</h2>
        <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
          See your meetings next to your tasks and stop double-booking yourself.
        </p>
      </div>

      <ItemGroup className="w-full" dividers={false} size="sm">
        {benefits.map((benefit) => (
          <Item role="listitem" key={benefit.title}>
            <ItemMedia variant="tile">{benefit.icon}</ItemMedia>
            <ItemContent>
              <ItemTitle>{benefit.title}</ItemTitle>
              <ItemDescription>{benefit.description}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>

      <div className="flex w-full flex-col gap-[var(--bh-space-xl-12)]">
        <Button className="w-full" size="lg">
          Connect calendar
        </Button>
        <CheckboxField checked={holidays} label="Also add my holidays and leave days" onCheckedChange={setHolidays} />
      </div>

      <p className="m-0 flex items-center gap-[var(--bh-space-xs-4)] bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
        You can disconnect any time in
        <Button inline size="default" variant="link">
          Settings
        </Button>
      </p>
    </section>
  )
}
