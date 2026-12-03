import { ArrowForward as ArrowForwardIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { UsageCard, type UsageCardItem } from "@/components/ui/usage-card"

// Every row counts what has been used, so the numbers and the bars agree.
const items: UsageCardItem[] = [
  {
    hint: "Resets Monday at 9:00",
    id: "messages",
    label: "Messages this week",
    value: 62,
    valueLabel: "62% used",
  },
  {
    hint: "Resets on 1 December",
    id: "research",
    label: "Deep research",
    max: 5,
    value: 2,
    valueLabel: "2 of 5 used",
  },
  {
    hint: "Resets on 1 December",
    id: "images",
    label: "Images",
    max: 50,
    value: 18,
    valueLabel: "18 of 50 used",
  },
]

export function UsageCardDemo() {
  return (
    <UsageCard
      badge={
        <Badge badgeStyle="light" color="blue" size="sm">
          Pro plan
        </Badge>
      }
      footer={
        <Button size="sm" variant="ghost-primary">
          See plans
          <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
      }
      items={items}
    />
  )
}
