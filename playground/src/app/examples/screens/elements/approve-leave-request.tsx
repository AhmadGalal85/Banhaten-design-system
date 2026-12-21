import * as React from "react"
import { Check as CheckIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, CloseButton } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A manager's leave approval: who asked and for which days, a clash warning, a note and approve or decline.",
  components: ["Kbd", "Close button", "Divider", "Item", "Avatar", "Badge", "Alert", "Textarea", "Toggle", "Button"],
}

const rows = [
  { label: "From", value: "Sun 14 Mar" },
  { label: "To", value: "Tue 16 Mar" },
  { label: "Balance after", value: "9 days left" },
]

export function Screen() {
  const [notify, setNotify] = React.useState(true)

  return (
    <section
      aria-label="Leave request"
      className={`${blockClass} flex w-full max-w-[512px] flex-col rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-04)]`}
    >
      <header className="flex items-center justify-between px-[var(--bh-space-5xl-24)] py-[var(--bh-space-4xl-20)]">
        <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">Leave request</h2>
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Kbd>ESC</Kbd>
          <CloseButton size="md" />
        </div>
      </header>
      <Divider className="w-full" />

      <div className="flex flex-col gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)]">
        <Item size="md" variant="outline">
          <ItemMedia variant="default">
            <Avatar size="xl">
              <AvatarImage alt="" src={castPortrait("Laila Mansour")} />
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Laila Mansour</ItemTitle>
            <ItemDescription>Annual leave · 3 working days</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge badgeStyle="light" color="amber" size="sm" type="dot">
              Pending
            </Badge>
          </ItemActions>
        </Item>

        <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
              <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
              <dd className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{row.value}</dd>
            </div>
          ))}
        </dl>

        <Alert status="warning" title="Two teammates are off that week" />

        <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <Textarea className="w-full" hasHelperText={false} hasInformationIcon={false} label="Note" placeholder="Type text here" />
          <ToggleField
            checked={notify}
            controlPosition="end"
            label="Let the team know in #design"
            onCheckedChange={setNotify}
            size="sm"
          />
        </div>
      </div>

      <Divider className="w-full" />
      <footer className="flex items-center justify-end gap-[var(--bh-space-md-8)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-3xl-16)]">
        <Button size="md" variant="soft-danger">
          Decline
        </Button>
        <Button size="md">
          <CheckIcon aria-hidden="true" data-icon="inline-start" />
          Approve leave
        </Button>
      </footer>
    </section>
  )
}
