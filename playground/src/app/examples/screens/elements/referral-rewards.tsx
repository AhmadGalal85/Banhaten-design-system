import {
  ArrowOutward as ArrowOutwardIcon,
  Link as LinkIcon,
  PersonAdd as PersonAddIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Avatar, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A referral rewards card: this week's earnings, the friends who joined, invite actions and the next payout.",
  components: ["Badge", "Avatar", "Button", "Divider", "Attribute"],
}

const friends = ["Ahmed Galal", "Menna Hassan", "Malek Adel", "Laila Mansour"]

const facts = [
  { label: "Next payout", value: "1 Apr 2027" },
  { label: "Per friend", value: "EGP 150" },
  { label: "Pending", value: "2 invites" },
]

export function Screen() {
  return (
    <section
      aria-label="Rewards from referrals"
      className={`${blockClass} flex w-full max-w-[576px] flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-center justify-between gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-5xl-24)] @max-lg/block:flex-col @max-lg/block:items-start @max-lg/block:gap-4 @max-lg/block:p-4">
        <div className="flex flex-col gap-[var(--bh-space-md-8)]">
          <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Rewards from referrals</p>
          <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
            <p className="m-0 bh-text-heading-2xl-medium text-[var(--bh-content-default)]">EGP 750</p>
            <div className="flex items-center gap-[var(--bh-space-sm-6)]">
              <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
                <ArrowOutwardIcon aria-hidden="true" />
                EGP 150
              </Badge>
              <span className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">this week</span>
            </div>
          </div>
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <AvatarGroup>
              {friends.map((name) => (
                <Avatar key={name} size="md">
                  <AvatarImage alt="" src={castPortrait(name)} />
                </Avatar>
              ))}
              <AvatarGroupCount size="md">+10</AvatarGroupCount>
            </AvatarGroup>
            <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">5 friends joined</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-[var(--bh-space-md-8)] @max-lg/block:items-start">
          <Button size="md">
            <PersonAddIcon aria-hidden="true" data-icon="inline-start" />
            Invite friends
          </Button>
          <Button size="sm" variant="ghost">
            <LinkIcon aria-hidden="true" data-icon="inline-start" />
            Copy link
          </Button>
        </div>
      </div>
      <Divider className="w-full" />
      <div className="flex items-center gap-[var(--bh-space-5xl-24)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-3xl-16)] @max-lg/block:flex-wrap @max-lg/block:gap-3 @max-lg/block:px-4">
        {facts.map((fact) => (
          <AttributeList key={fact.label} className="min-w-0 flex-1" layout="stacked">
            <AttributeItem label={fact.label}>{fact.value}</AttributeItem>
          </AttributeList>
        ))}
      </div>
    </section>
  )
}
