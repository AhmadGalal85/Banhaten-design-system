import * as React from "react"
import {
  Computer as ComputerIcon,
  Lock as LockIcon,
  Mobile as MobileIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { ToggleField } from "@/components/ui/toggle"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A sign-in and security card: three security toggles, the active sessions list and a sign-out-everywhere action.",
  components: ["Featured icon", "Toggle", "Divider", "Item", "Badge", "Button"],
}

const settings = [
  { id: "two-step", label: "Two-step verification", on: true },
  { id: "email", label: "Email me about new sign-ins", on: true },
  { id: "remember", label: "Remember this device for 30 days", on: false },
]

export function Screen() {
  const [values, setValues] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(settings.map((setting) => [setting.id, setting.on]))
  )

  return (
    <section
      aria-label="Sign-in & security"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <header className="flex items-start gap-[var(--bh-space-xl-12)]">
        <FeaturedIcon color="brand" size="sm" variant="circle-light">
          <LockIcon aria-hidden="true" />
        </FeaturedIcon>
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Sign-in &amp; security</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Keep your Banha Labs account safe</p>
        </div>
      </header>

      <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
        {settings.map((setting) => (
          <ToggleField
            key={setting.id}
            checked={values[setting.id]}
            className="w-full"
            controlPosition="end"
            label={setting.label}
            onCheckedChange={(checked) => setValues((current) => ({ ...current, [setting.id]: checked }))}
            size="sm"
          />
        ))}
      </div>

      <Divider className="w-full" />

      <div className="flex flex-col gap-[var(--bh-space-md-8)]">
        <h3 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-subtle)]">Active sessions</h3>
        <ItemGroup dividers={false} size="sm">
          <Item role="listitem">
            <ItemMedia variant="tile">
              <ComputerIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Chrome on Windows</ItemTitle>
              <ItemDescription>Banha · active now</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge badgeStyle="light" color="green" size="sm">
                This device
              </Badge>
            </ItemActions>
          </Item>
          <Item role="listitem">
            <ItemMedia variant="tile">
              <MobileIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Banhaten app on iPhone</ItemTitle>
              <ItemDescription>Cairo · 2 hours ago</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button inline linkStyle="danger" size="default" variant="link">
                Sign out
              </Button>
            </ItemActions>
          </Item>
        </ItemGroup>
      </div>

      <Button className="w-full" size="md" variant="soft-danger">
        Sign out of all other sessions
      </Button>
    </section>
  )
}
