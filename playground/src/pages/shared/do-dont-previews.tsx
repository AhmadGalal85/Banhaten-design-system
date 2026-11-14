import * as React from "react"
import { SearchIcon } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxField } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { Toggle, ToggleField } from "@/components/ui/toggle"

export type DoDontPreview = { do: React.ReactNode; dont: React.ReactNode }

const row = "flex flex-wrap items-center gap-[var(--bh-space-md-8)]"

const people = [
  ["SA", "Sara Ali"],
  ["OH", "Omar Hassan"],
  ["LK", "Lina Khaled"],
  ["YM", "Youssef Mahmoud"],
  ["NF", "Nour Fathy"],
  ["KS", "Karim Saad"],
  ["HR", "Hana Reda"],
] as const

/**
 * Live previews for the contract's do/don't pairs, keyed by
 * "<component id>/<pair id>". A pair without an entry shows its text only.
 * Don't previews show a design mistake, never an accessibility failure, so
 * the axe sweep over every page still holds.
 */
export const doDontPreviews: Record<string, DoDontPreview> = {
  "button/one-primary": {
    do: (
      <div className={row}>
        <Button variant="secondary">Cancel</Button>
        <Button>Save changes</Button>
      </div>
    ),
    dont: (
      <div className={row}>
        <Button>Cancel</Button>
        <Button>Save draft</Button>
        <Button>Publish</Button>
      </div>
    ),
  },
  "button/danger-for-destructive": {
    do: (
      <div className={row}>
        <Button variant="secondary">Cancel</Button>
        <Button variant="danger">Delete project</Button>
      </div>
    ),
    dont: (
      <div className={row}>
        <Button variant="secondary">Cancel</Button>
        <Button>Delete project</Button>
      </div>
    ),
  },
  "button/choices-are-not-buttons": {
    do: (
      <SegmentedControl aria-label="Date range" defaultValue="week">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
      </SegmentedControl>
    ),
    dont: (
      <div className={row}>
        <Button variant="outline">Day</Button>
        <Button>Week</Button>
        <Button variant="outline">Month</Button>
      </div>
    ),
  },
  "badge/short-labels": {
    do: (
      <div className={row}>
        <Badge color="green">Active</Badge>
        <Badge>Draft</Badge>
        <Badge color="blue">New</Badge>
      </div>
    ),
    dont: (
      <div className="max-w-full overflow-hidden">
        <Badge color="amber">Your trial ends in 3 days, upgrade to keep your data</Badge>
      </div>
    ),
  },
  "badge/say-it-in-words": {
    do: (
      <div className={row}>
        <Badge badgeStyle="solid" color="danger">
          Failed
        </Badge>
        <Badge badgeStyle="solid" color="green">
          Approved
        </Badge>
      </div>
    ),
    dont: (
      <div className={row}>
        <Badge badgeStyle="solid" color="danger">
          Status
        </Badge>
        <Badge badgeStyle="solid" color="green">
          Status
        </Badge>
      </div>
    ),
  },
  "input/visible-label": {
    do: <Input label="Work email" placeholder="name@company.com" />,
    dont: <Input aria-label="Work email" placeholder="Work email" />,
  },
  "input/choose-the-icon": {
    do: (
      <Input
        label="Search"
        leadingIcon={<SearchIcon aria-hidden="true" className="size-4" />}
        placeholder="Search people"
      />
    ),
    dont: <Input hasLeadingIcon label="Search" placeholder="Search people" />,
  },
  "avatar/name-beside": {
    do: (
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Avatar size="lg">
          <AvatarFallback>SA</AvatarFallback>
        </Avatar>
        <div className="grid text-sm leading-5">
          <span className="font-medium text-foreground">Sara Ali</span>
          <span className="text-muted-foreground">Product designer</span>
        </div>
      </div>
    ),
    dont: (
      <div className={row}>
        {people.slice(0, 3).map(([initials]) => (
          <Avatar key={initials} size="lg">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </div>
    ),
  },
  "avatar/group-overflow": {
    do: (
      <AvatarGroup>
        {people.slice(0, 4).map(([initials]) => (
          <Avatar key={initials} size="md">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount size="md">+3</AvatarGroupCount>
      </AvatarGroup>
    ),
    dont: (
      <div className="flex flex-wrap gap-[var(--bh-space-xs-4)]">
        {people.map(([initials]) => (
          <Avatar key={initials} size="md">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </div>
    ),
  },
  "progress/label-it": {
    do: <Progress label="Uploading report.pdf" value={64} />,
    dont: <Progress aria-label="Upload" value={64} />,
  },
  "toggle/label-is-control": {
    do: (
      <ToggleField
        defaultChecked
        description="Get an email when someone mentions you."
        label="Email notifications"
      />
    ),
    dont: (
      <div className="flex items-center gap-[var(--bh-space-xl-12)] text-sm">
        <span>Email notifications</span>
        <Toggle aria-label="Email notifications" defaultChecked />
      </div>
    ),
  },
  "segmented-control/few-short-options": {
    do: (
      <SegmentedControl aria-label="Period" defaultValue="week">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
      </SegmentedControl>
    ),
    dont: (
      <div className="max-w-full overflow-x-auto">
        <SegmentedControl aria-label="Period" defaultValue="30">
          <SegmentedControlItem value="7">Last 7 days</SegmentedControlItem>
          <SegmentedControlItem value="30">Last 30 days</SegmentedControlItem>
          <SegmentedControlItem value="quarter">This quarter</SegmentedControlItem>
          <SegmentedControlItem value="ytd">Year to date</SegmentedControlItem>
          <SegmentedControlItem value="all">All time</SegmentedControlItem>
        </SegmentedControl>
      </div>
    ),
  },
  "checkbox/clickable-label": {
    do: <CheckboxField label="Email me a weekly summary" />,
    dont: (
      <div className="flex items-center gap-[var(--bh-space-md-8)] text-sm">
        <Checkbox aria-label="Email me a weekly summary" />
        <span>Email me a weekly summary</span>
      </div>
    ),
  },
}
