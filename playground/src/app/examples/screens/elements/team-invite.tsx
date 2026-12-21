import {
  Mail as MailIcon,
  PersonAdd as PersonAddIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Input } from "@/components/ui/input"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A team invite card: send an invite by email, see the invites still pending and copy the invite link.",
  components: ["Featured icon", "Input", "Button", "Item", "Avatar", "Badge", "Divider"],
}

const pending = [
  { name: "Wesam Tarek", email: "wesam@banhalabs.com", status: "Sent today", color: "amber" as const },
  { name: "Salma Nabil", email: "salma@banhalabs.com", status: "Expired", color: "neutral" as const },
]

export function Screen() {
  return (
    <section
      aria-label="Invite your team"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-start gap-[var(--bh-space-xl-12)]">
        <FeaturedIcon color="brand" size="sm" variant="circle-light">
          <PersonAddIcon />
        </FeaturedIcon>
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Invite your team</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            They’ll join the Banha Labs workspace
          </p>
        </div>
      </div>

      <div className="flex items-center gap-[var(--bh-space-md-8)] @max-sm/block:flex-col @max-sm/block:items-stretch">
        <Input
          aria-label="Email address"
          className="min-w-0 flex-1 @max-sm/block:flex-none"
          hasHelperText={false}
          hasLabel={false}
          leadingIcon={<MailIcon />}
          placeholder="name@banhalabs.com"
          size="md"
          type="email"
        />
        <Button size="md">Send invite</Button>
      </div>

      <div className="flex flex-col gap-[var(--bh-space-md-8)]">
        <h3 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-subtle)]">Pending invites</h3>
        <ItemGroup dividers={false} size="sm">
          {pending.map((invite) => (
            <Item className="@max-[320px]/block:flex-wrap" key={invite.name} role="listitem">
              <ItemMedia variant="default">
                <Avatar size="md">
                  <AvatarImage alt="" src={castPortrait(invite.name)} />
                </Avatar>
              </ItemMedia>
              <ItemContent className="@max-[320px]/block:basis-[65%]">
                <ItemTitle>{invite.name}</ItemTitle>
                <ItemDescription>{invite.email}</ItemDescription>
              </ItemContent>
              <ItemActions className="@max-[320px]/block:ms-12">
                <Badge badgeStyle="light" color={invite.color} size="sm">
                  {invite.status}
                </Badge>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </div>

      <Divider className="w-full" />

      <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
        <Button inline size="default" variant="link">
          Copy invite link
        </Button>
        <Button size="md">Done</Button>
      </div>
    </section>
  )
}
