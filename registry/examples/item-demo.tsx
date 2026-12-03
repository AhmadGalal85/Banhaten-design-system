import {
  ChevronRight as ChevronRightIcon,
  Mail as MailIcon,
  RocketLaunch as RocketLaunchIcon,
  Shield as ShieldIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Toggle } from "@/components/ui/toggle"

export function ItemDemo() {
  return (
    <div className="grid w-full max-w-[var(--bh-width-md-448)] gap-[var(--bh-space-xl-12)]">
      <ItemGroup aria-label="Notifications">
        <Item role="listitem">
          <ItemMedia>
            <RocketLaunchIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Deploy notifications</ItemTitle>
            <ItemDescription>Tell me when a build reaches production.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Toggle aria-label="Deploy notifications" defaultChecked />
          </ItemActions>
        </Item>
        <Item role="listitem">
          <ItemMedia>
            <MailIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Weekly digest</ItemTitle>
            <ItemDescription>A short summary every Sunday morning.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Toggle aria-label="Weekly digest" />
          </ItemActions>
        </Item>
      </ItemGroup>
      <Item asChild variant="outline">
        <a href="#security">
          <ItemMedia>
            <ShieldIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Security</ItemTitle>
            <ItemDescription>Password and two-step sign in</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge badgeStyle="light" color="danger">
              2FA off
            </Badge>
            <ChevronRightIcon data-rtl-flip="true" />
          </ItemActions>
        </a>
      </Item>
      <div dir="rtl">
        <Item variant="muted">
          <ItemMedia>
            <RocketLaunchIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{"إشعارات النشر"}</ItemTitle>
            <ItemDescription>{"أخبرني عندما يصل الإصدار إلى الإنتاج."}</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    </div>
  )
}
