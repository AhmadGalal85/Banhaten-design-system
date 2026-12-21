import * as React from "react"
import {
  Bedtime as BedtimeIcon,
  Language as LanguageIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { ToggleField } from "@/components/ui/toggle"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A reminder preferences panel: channel toggles, when to remind, digest day, quiet hours and language, with save actions.",
  components: ["Divider", "Toggle", "Tabs", "Select", "Button"],
}

const channels = [
  { id: "email", label: "Email reminders", on: true },
  { id: "push", label: "Push notifications", on: true },
  { id: "sms", label: "SMS for urgent tasks", on: false },
]

function SettingRow({
  control,
  description,
  label,
}: {
  control: React.ReactNode
  description?: string
  label: string
}) {
  return (
    <div className="flex items-center justify-between gap-[var(--bh-space-3xl-16)] @max-md/block:flex-col @max-md/block:items-start @max-md/block:gap-2">
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
        <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{label}</span>
        {description ? (
          <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{description}</span>
        ) : null}
      </div>
      {control}
    </div>
  )
}

export function Screen() {
  const [values, setValues] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(channels.map((channel) => [channel.id, channel.on]))
  )
  const [remind, setRemind] = React.useState("3h")
  const [digest, setDigest] = React.useState("sunday")

  return (
    <section
      aria-label="Reminders"
      className={`${blockClass} flex w-full max-w-[512px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-01)]`}
    >
      <header className="flex flex-col gap-[var(--bh-space-xxs-2)]">
        <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Reminders</h2>
        <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">How and when we nudge you about tasks.</p>
      </header>

      <Divider className="w-full" />

      <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
        {channels.map((channel) => (
          <ToggleField
            key={channel.id}
            checked={values[channel.id]}
            className="w-full"
            controlPosition="end"
            label={channel.label}
            onCheckedChange={(checked) => setValues((current) => ({ ...current, [channel.id]: checked }))}
            size="md"
          />
        ))}
      </div>

      <Divider className="w-full" />

      <SettingRow
        control={
          <TabsRoot onValueChange={setRemind} value={remind}>
            <TabsList aria-label="Remind me" size="sm" variant="segment">
              <TabsTrigger value="1d">1 day</TabsTrigger>
              <TabsTrigger value="3h">3 hours</TabsTrigger>
              <TabsTrigger value="1h">1 hour</TabsTrigger>
            </TabsList>
          </TabsRoot>
        }
        description="Before a task is due"
        label="Remind me"
      />
      <SettingRow
        control={
          <TabsRoot onValueChange={setDigest} value={digest}>
            <TabsList aria-label="Weekly digest" size="sm" variant="segment">
              <TabsTrigger value="sunday">Sunday</TabsTrigger>
              <TabsTrigger value="thursday">Thursday</TabsTrigger>
            </TabsList>
          </TabsRoot>
        }
        description="A summary of open tasks"
        label="Weekly digest"
      />
      <SettingRow
        control={
          <Select
            aria-label="Quiet hours"
            className="w-[224px] max-w-full"
            defaultSelectValue="10-7"
            leadingIcon={<BedtimeIcon aria-hidden="true" />}
            size="sm"
            state="filled"
          >
            <SelectMenuItem label="10 PM – 7 AM" value="10-7" />
            <SelectMenuItem label="11 PM – 8 AM" value="11-8" />
            <SelectMenuItem label="Off" value="off" />
          </Select>
        }
        description="No reminders during this time"
        label="Quiet hours"
      />
      <SettingRow
        control={
          <Select
            aria-label="Language"
            className="w-[224px] max-w-full"
            defaultSelectValue="en"
            leadingIcon={<LanguageIcon aria-hidden="true" />}
            size="sm"
            state="filled"
          >
            <SelectMenuItem label="English" value="en" />
            <SelectMenuItem label="العربية" value="ar" />
          </Select>
        }
        label="Language"
      />

      <Divider className="w-full" />

      <div className="flex items-center justify-end gap-[var(--bh-space-md-8)]">
        <Button size="md" variant="ghost">
          Cancel
        </Button>
        <Button size="md">Save changes</Button>
      </div>
    </section>
  )
}
