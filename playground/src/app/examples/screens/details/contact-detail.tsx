import * as React from "react"
import {
  ArrowSelectorTool as ArrowSelectorToolIcon,
  CalendarToday as CalendarTodayIcon,
  Campaign as CampaignIcon,
  Cancel as CancelIcon,
  Check as CheckIcon,
  CheckCircle as CheckCircleIcon,
  ContentCopy as ContentCopyIcon,
  Delete as DeleteIcon,
  Group as GroupIcon,
  Mail as MailIcon,
  Send as SendIcon,
  Star as StarIcon,
  Tag as TagIcon,
  VitalSigns as VitalSignsIcon,
  Visibility as VisibilityIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { AttributeHeader, AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ActivityFeed, type ActivityFeedItemProps } from "@/components/ui/expanded/ActivityFeed"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A mailing-list contact: properties and email statistics as attribute grids, then the contact's activity feed.",
  components: ["Avatar", "Badge", "Button", "Attribute", "Tag", "Tabs", "Activity Feed"],
}

const gridClass = "items-start grid-cols-3 @max-4xl/block:grid-cols-2 @max-[22rem]/block:grid-cols-1 gap-x-[var(--bh-space-5xl-24)] gap-y-[var(--bh-space-md-8)]"

function Tags({ items }: { items: string[] }) {
  return (
    <span className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
      {items.map((item) => (
        <Tag key={item} size="xs" className="px-[calc(var(--bh-space-md-8)-var(--bh-border-width-default))]">
          {item}
        </Tag>
      ))}
    </span>
  )
}

const stats = [
  { label: "Total emails", value: "14", icon: <MailIcon /> },
  { label: "Sent", value: "14", icon: <SendIcon /> },
  { label: "Delivered", value: "14", icon: <CheckCircleIcon /> },
  { label: "Opened", value: "12", icon: <VisibilityIcon /> },
  { label: "Clicked", value: "8", icon: <ArrowSelectorToolIcon /> },
  { label: "Failed", value: "0", icon: <CancelIcon /> },
]

const feedBase: Partial<ActivityFeedItemProps> = {
  hasActionButtons: false,
  hasStatus: false,
  hasSupportText: false,
  showPaddingBottom: false,
}

const feed: ActivityFeedItemProps[] = [
  {
    ...feedBase,
    label: "Welcome to Acme Enterprise",
    link: "View email",
    slotContent: (
      <div className="flex flex-col gap-[var(--bh-space-md-8)]">
        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">From team@banhalabs.com</span>
        <span className="flex items-center gap-[var(--bh-space-md-8)]">
          <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
            <CheckCircleIcon aria-hidden="true" />
            Delivered
          </Badge>
          <Badge badgeStyle="light" color="amber" size="sm" type="leading-icon">
            <VisibilityIcon aria-hidden="true" />
            Opened
          </Badge>
          <Badge badgeStyle="light" color="purple" size="sm" type="leading-icon">
            <ArrowSelectorToolIcon aria-hidden="true" />
            Clicked
          </Badge>
        </span>
      </div>
    ),
    timestamp: "10:44 am · 2h ago",
    type: "slot",
  },
  { ...feedBase, hasCaption: false, label: "Added to group", link: "Early Adopters", timestamp: "1d ago" },
  { ...feedBase, hasCaption: false, label: "Subscribed to channel", link: "Product Updates", timestamp: "3d ago" },
  {
    ...feedBase,
    caption: (
      <span>
        Role: <s className="text-[var(--bh-content-muted)]">Senior Engineer</s> → VP of Engineering
      </span>
    ),
    hasLink: false,
    label: "Updated contact details",
    timestamp: "1w ago",
  },
  {
    ...feedBase,
    hasCaption: false,
    hasTimestamp: false,
    label: "Your Banha API keys are ready",
    link: "View email",
    showLine: false,
  },
]

export function Screen() {
  const [tab, setTab] = React.useState("activity")

  return (
    <div className={`${blockClass} flex min-h-full flex-1 flex-col items-center bg-[var(--bh-bg-default)] py-[var(--bh-space-8xl-48)]`}>
      <div className="flex w-[784px] flex-col gap-[var(--bh-space-7xl-40)] max-w-full @max-4xl/block:px-6 @max-[40rem]/block:px-4">
        <header className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
          <Avatar size="xl">
            <AvatarFallback>L</AvatarFallback>
          </Avatar>
          <h1 className="m-0 bh-text-heading-md-medium text-[var(--bh-content-default)]">Laila Hassan</h1>
          <Badge badgeStyle="solid" color="green" size="sm" type="leading-icon">
            <CheckIcon aria-hidden="true" />
            Subscribed
          </Badge>
          <div className="ms-auto flex items-center gap-[var(--bh-space-md-8)] @max-xl/block:ms-0">
            <Button shape="pill" size="md" variant="secondary">
              Edit contact
            </Button>
            <Button aria-label="Delete contact" shape="pill" size="icon-md" variant="secondary">
              <DeleteIcon />
            </Button>
          </div>
        </header>

        <section aria-label="Properties" className="flex flex-col gap-[var(--bh-space-md-8)]">
          <AttributeHeader title="Properties" />
          <AttributeList className={gridClass} layout="stacked">
            <AttributeItem label="First name">Laila</AttributeItem>
            <AttributeItem label="Last name">Hassan</AttributeItem>
            <AttributeItem label="Company">Acme Corp</AttributeItem>
            <AttributeItem label="Role">VP of Engineering</AttributeItem>
            <AttributeItem label="Plan">Enterprise</AttributeItem>
            <AttributeItem label="Location">Cairo, Egypt</AttributeItem>
            <AttributeItem icon={<CalendarTodayIcon />} label="Created">
              2mo ago
            </AttributeItem>
            <AttributeItem className="@max-lg/block:col-span-full" icon={<TagIcon />} label="ID">
              <Badge badgeStyle="light" color="neutral" size="lg" type="trailing-icon" className="h-[var(--bh-space-5xl-24)]">
                con_ij4wyajc4wl9…
                <ContentCopyIcon aria-label="Copy ID" data-icon="inline-end" />
              </Badge>
            </AttributeItem>
            <AttributeItem icon={<StarIcon />} label="Score">
              <span>
                <span className="text-[var(--bh-content-success-default)]">94</span>{" "}
                <span className="text-[var(--bh-content-subtle)]">· Excellent</span>
              </span>
            </AttributeItem>
            <AttributeItem icon={<GroupIcon />} label="Groups">
              <Tags items={["VIP Customers", "Early Adopters"]} />
            </AttributeItem>
            <AttributeItem icon={<CampaignIcon />} label="Channels">
              <Tags items={["Product Updates", "Monthly Digest"]} />
            </AttributeItem>
          </AttributeList>
        </section>

        <section aria-label="Statistics" className="flex flex-col gap-[var(--bh-space-md-8)]">
          <AttributeHeader title="Statistics" />
          <AttributeList className={gridClass} layout="stacked">
            {stats.map((stat) => (
              <AttributeItem key={stat.label} icon={stat.icon} label={stat.label}>
                {stat.value}
              </AttributeItem>
            ))}
          </AttributeList>
        </section>

        <section aria-label="Activity" className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <TabsRoot onValueChange={setTab} value={tab}>
            <div className="border-b border-[var(--bh-border-default)]">
              <TabsList aria-label="Contact history" size="md" variant="underline">
                <TabsTrigger value="activity">
                  <VitalSignsIcon aria-hidden="true" className="me-[var(--bh-space-sm-6)] inline-block size-[18px] align-middle text-[var(--bh-content-muted)]" />
                  Activity
                </TabsTrigger>
                <TabsTrigger value="emails">
                  <MailIcon aria-hidden="true" className="me-[var(--bh-space-sm-6)] inline-block size-[18px] align-middle text-[var(--bh-content-muted)]" />
                  Emails
                </TabsTrigger>
              </TabsList>
            </div>
          </TabsRoot>
          <ActivityFeed ariaLabel="Contact activity" items={feed} />
        </section>
      </div>
    </div>
  )
}
