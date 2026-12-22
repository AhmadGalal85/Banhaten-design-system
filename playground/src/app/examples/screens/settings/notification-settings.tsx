import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { CheckboxField } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { ToggleField } from "@/components/ui/toggle"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Team notification settings: email, text, push and team chat channels, each with a switch and the updates it sends.",
  components: ["Toggle", "Checkbox", "Badge", "Divider"],
}

type Option = { label: string; description?: string; checked: boolean }

function ChannelRow({
  title,
  description,
  badge,
  children,
}: {
  title: string
  description: string
  badge?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-6xl-32)] @max-3xl/block:flex-col @max-3xl/block:p-5 @max-md/block:p-4">
      <div className="flex flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
        <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
          <h2 className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{title}</h2>
          {badge}
        </div>
        <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{description}</p>
      </div>
      <div className="flex flex-1 flex-col gap-[var(--bh-space-3xl-16)] min-w-0">{children}</div>
    </div>
  )
}

function Options({ options, disabled }: { options: Option[]; disabled?: boolean }) {
  return (
    <div className="flex flex-col gap-[var(--bh-space-3xl-16)] ps-[var(--bh-space-7xl-40)] @max-md/block:ps-5">
      {options.map((option) => (
        <CheckboxField
          defaultChecked={option.checked}
          description={option.description}
          disabled={disabled}
          key={option.label}
          label={option.label}
        />
      ))}
    </div>
  )
}

/** A channel switch whose label follows its state, with the channel's options under it. */
function ChannelSwitch({ defaultOn, options }: { defaultOn: boolean; options?: Option[] }) {
  const [on, setOn] = React.useState(defaultOn)
  return (
    <>
      <ToggleField checked={on} label={on ? "Enabled" : "Disabled"} onCheckedChange={setOn} size="sm" />
      {options && <Options disabled={!on} options={options} />}
    </>
  )
}

export function Screen() {
  return (
    <div className={`${blockClass} flex flex-1 flex-col items-center bg-[var(--bh-bg-default)] p-[clamp(12px,4%,64px)]`}>
      <section
        aria-labelledby="notifications-title"
        className="flex w-[1238px] flex-col rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-xs-4)] max-w-full"
      >
        <header className="flex flex-col gap-[var(--bh-space-xs-4)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-4xl-20)] @max-md/block:p-4">
          <h1
            className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]"
            id="notifications-title"
          >
            Notifications
          </h1>
          <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
            Choose which updates your team gets, and how they get them.
          </p>
        </header>

        <div className="flex flex-col rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
          <ChannelRow description="Send updates to each person’s work inbox." title="Email">
            <ChannelSwitch
              defaultOn
              options={[
                {
                  label: "Daily summary",
                  description: "One email each morning with everything that changed yesterday.",
                  checked: true,
                },
                { label: "Mentions and replies", checked: true },
                { label: "Tasks due soon", description: "A reminder one day before a task is due.", checked: true },
                { label: "Weekly report", description: "Sent to team leads every Sunday at 9:00 AM.", checked: true },
              ]}
            />
          </ChannelRow>
          <Divider className="w-full" decorative />
          <ChannelRow
            badge={
              <Badge badgeStyle="solid" className="text-[var(--bh-content-on-color)]" color="sky" size="sm">
                Pro
              </Badge>
            }
            description="Send a text when something urgent happens."
            title="Text messages"
          >
            <ChannelSwitch defaultOn={false} />
          </ChannelRow>
          <Divider className="w-full" decorative />
          <ChannelRow description="Alerts in the Banha Labs app on phones and laptops." title="Push notifications">
            <ChannelSwitch
              defaultOn
              options={[
                { label: "Quiet hours", description: "No alerts between 10:00 PM and 7:00 AM.", checked: false },
                { label: "Let urgent alerts through", checked: true },
              ]}
            />
          </ChannelRow>
          <Divider className="w-full" decorative />
          <ChannelRow description="Post updates in the team chat app you already use." title="Team chat">
            <ToggleField
              defaultChecked
              description="You pick the channel in the next step."
              label="Post updates in a channel"
              size="sm"
            />
            <Options
              options={[
                {
                  label: "Only admins can change the channel",
                  description: "Everyone else can still read the updates.",
                  checked: false,
                },
              ]}
            />
          </ChannelRow>
        </div>
      </section>
    </div>
  )
}
