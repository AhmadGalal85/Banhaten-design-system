import * as React from "react"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { StatusDot } from "@/components/ui/status-dot"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A notifications panel: filter buttons, four recent notifications with unread dots and a view-all action.",
  components: ["Button", "Button group", "Item", "Avatar", "Dot"],
}

const notifications = [
  { name: "Laila Mansour", text: "Mentioned you in Q4 hiring plan · 5 min", unread: true, mention: true },
  { name: "Naguib Fawzy", text: "Approved your leave for 9–11 Dec · 1 h", unread: true, mention: false },
  { name: "Zeina Farouk", text: "Shared Campaign brief.pdf · Yesterday", unread: false, mention: false },
  { name: "Seif Mahmoud", text: "Replied in #launch · Mon", unread: false, mention: true },
]

const filters = [
  { id: "all", label: "All" },
  { id: "mentions", label: "Mentions" },
  { id: "unread", label: "Unread · 2" },
]

export function Screen() {
  const [filter, setFilter] = React.useState("all")
  const visible = notifications.filter((item) =>
    filter === "all" ? true : filter === "unread" ? item.unread : item.mention
  )

  return (
    <section
      aria-label="Notifications"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <header className="flex items-start gap-[var(--bh-space-xl-12)]">
        <h2 className="m-0 min-w-0 flex-1 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Notifications</h2>
        <Button inline size="default" variant="link">
          Mark all as read
        </Button>
      </header>

      <ButtonGroup aria-label="Filter notifications" className="self-start" size="sm">
        {filters.map((item) => (
          <ButtonGroupItem
            key={item.id}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </ButtonGroupItem>
        ))}
      </ButtonGroup>

      <ItemGroup dividers={false} size="sm">
        {visible.map((item) => (
          <Item role="listitem" key={item.name}>
            <ItemMedia variant="default">
              <Avatar size="md">
                <AvatarImage alt="" src={castPortrait(item.name)} />
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{item.name}</ItemTitle>
              <ItemDescription>{item.text}</ItemDescription>
            </ItemContent>
            {item.unread ? (
              <ItemActions>
                <StatusDot aria-label="Unread" color="purple" size="md" />
              </ItemActions>
            ) : null}
          </Item>
        ))}
      </ItemGroup>

      <Button className="w-full" size="md" variant="secondary">
        View all notifications
      </Button>
    </section>
  )
}
