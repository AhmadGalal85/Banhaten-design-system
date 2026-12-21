import {
  Hotel as HotelIcon,
  LocalTaxi as LocalTaxiIcon,
  Restaurant as RestaurantIcon,
  Train as TrainIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, CloseButton } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An expense report waiting for approval: who submitted it, four expense lines, the travel budget used and approve or reject.",
  components: ["Close button", "Badge", "Item", "Item group", "Avatar", "Progress", "Button"],
}

const expenses = [
  { title: "Train tickets", detail: "Banha – Alexandria, return", amount: "EGP 520", icon: <TrainIcon /> },
  { title: "Hotel", detail: "2 nights · Corniche", amount: "EGP 4,200", icon: <HotelIcon /> },
  { title: "Client dinner", detail: "4 people", amount: "EGP 1,150", icon: <RestaurantIcon /> },
  { title: "Taxis", detail: "5 rides", amount: "EGP 380", icon: <LocalTaxiIcon /> },
]

export function Screen() {
  return (
    <section
      aria-label="Expense report"
      className={`${blockClass} flex w-full max-w-[512px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Expense report</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            Alexandria client visit · 3–5 Mar
          </p>
        </div>
        <CloseButton size="md" variant="ghost" />
      </div>

      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Badge badgeStyle="light" color="amber" size="sm" type="dot">
          Waiting for approval
        </Badge>
        <Badge badgeStyle="light" color="sky" size="sm">
          Travel
        </Badge>
      </div>

      <Item size="sm" variant="muted">
        <ItemMedia variant="default">
          <Avatar size="lg">
            <AvatarImage alt="" src={castPortrait("Wesam Tarek")} />
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Wesam Tarek</ItemTitle>
          <ItemDescription>Sales lead · submitted 6 Mar</ItemDescription>
        </ItemContent>
      </Item>

      <ItemGroup dividers={false} size="sm">
        {expenses.map((expense) => (
          <Item key={expense.title} role="listitem" size="sm">
            <ItemMedia variant="tile">{expense.icon}</ItemMedia>
            <ItemContent>
              <ItemTitle>{expense.title}</ItemTitle>
              <ItemDescription>{expense.detail}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">{expense.amount}</span>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>

      <div className="flex flex-col gap-[var(--bh-space-sm-6)]">
        <div className="flex items-center justify-between">
          <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Travel budget used this month</p>
          <p className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">EGP 6,250 of 8,000</p>
        </div>
        <Progress aria-label="Travel budget used this month" labelPosition="none" size="sm" value={80} />
      </div>

      <div className="flex items-center justify-between">
        <p className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Total</p>
        <p className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">EGP 6,250</p>
      </div>

      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Button className="flex-1" size="lg" variant="soft-danger">
          Reject
        </Button>
        <Button className="flex-1" size="lg">
          Approve
        </Button>
      </div>
    </section>
  )
}
