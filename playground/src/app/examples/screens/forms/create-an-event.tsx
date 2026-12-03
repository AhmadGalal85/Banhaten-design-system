import * as React from "react"
import {
  CalendarMonth as CalendarMonthIcon,
  Event as EventIcon,
  Group as GroupIcon,
  Mail as MailIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { Button, CloseButton } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Shortcut } from "@/components/ui/kbd"
import { RadioCard } from "@/components/ui/radio-card"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export const meta = {
  summary:
    "A full-page form to create an event: name, price, online or in-person location with a tip, date, note and guests.",
  components: [
    "Close Button",
    "Kbd",
    "Input",
    "Radio Card",
    "Alert",
    "Textarea",
    "Select",
    "Divider",
    "Button",
  ],
}

function SectionIntro({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex w-[426px] shrink-0 flex-col gap-[var(--bh-space-xxs-2)]">
      <h2 className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{title}</h2>
      <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">{description}</p>
    </div>
  )
}

export function Screen() {
  const [location, setLocation] = React.useState("in-person")
  const [team, setTeam] = React.useState("design")

  return (
    <div className="flex min-h-full flex-1 flex-col bg-[var(--bh-bg-default)]">
      <header className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-3xl-16)]">
        <CloseButton label="Close" size="md" />
        <Shortcut>ESC</Shortcut>
      </header>

      <main className="flex flex-1 justify-center py-[var(--bh-space-6xl-32)]">
        <form
          className="flex w-[840px] flex-col gap-[var(--bh-space-5xl-24)]"
          onSubmit={(event) => event.preventDefault()}
        >
          <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Create an event</h1>
          <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
            <section className="flex gap-[var(--bh-space-9xl-64)]">
              <SectionIntro description="What people see on the invite." title="Event details" />
              <div className="flex w-[350px] flex-col gap-[var(--bh-space-3xl-16)]">
                <Input
                  className="w-full"
                  defaultValue="Spring team breakfast"
                  label="Event name"
                  leadingIcon={<EventIcon aria-hidden="true" />}
                />
                <Input
                  buttonLabel="EGP"
                  className="w-full"
                  defaultValue="150.00"
                  inputMode="decimal"
                  kind="trailing-dropdown"
                  label="Price per person"
                />
                <fieldset className="m-0 flex flex-col gap-[var(--bh-space-md-8)] border-0 p-0">
                  <legend className="mb-[var(--bh-space-md-8)] p-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">
                    Location
                  </legend>
                  <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
                    <RadioCard
                      checked={location === "online"}
                      className="w-full"
                      inputProps={{ name: "location", onChange: () => setLocation("online"), value: "online" }}
                      label="Online call"
                      type="radio-label"
                    />
                    <RadioCard
                      checked={location === "in-person"}
                      className="w-full"
                      inputProps={{ name: "location", onChange: () => setLocation("in-person"), value: "in-person" }}
                      label="In person"
                      type="radio-label"
                    />
                  </div>
                </fieldset>
                <Alert
                  className="w-full"
                  status="neutral"
                  title="Tip: add the full address and a map pin so guests find the place easily."
                />
                <Input
                  className="w-full"
                  defaultValue="18/04/2027"
                  label="Date"
                  leadingIcon={<CalendarMonthIcon aria-hidden="true" />}
                />
                <Textarea
                  className="w-full"
                  hasHelperIcon
                  hasInformationIcon={false}
                  label="Note"
                  message="Guests see this note on the invite."
                  placeholder="Type text here"
                />
              </div>
            </section>

            <Divider className="w-full" decorative type="dotted" />

            <section className="flex gap-[var(--bh-space-9xl-64)]">
              <SectionIntro
                description="Invite a whole team or single people. Everyone gets an email with the time and place."
                title="Guests"
              />
              <div className="flex w-[350px] flex-col gap-[var(--bh-space-3xl-16)]">
                <Select
                  className="w-full"
                  label="Invite a team"
                  leadingIcon={<GroupIcon aria-hidden="true" />}
                  onValueChange={setTeam}
                  selectValue={team}
                >
                  <SelectMenuItem label="Design team" value="design" />
                  <SelectMenuItem label="Engineering team" value="engineering" />
                  <SelectMenuItem label="Marketing team" value="marketing" />
                </Select>
                <Input
                  className="w-full"
                  defaultValue="nour.hany@mail.com"
                  label="Extra guest"
                  leadingIcon={<MailIcon aria-hidden="true" />}
                  type="email"
                />
              </div>
            </section>
          </div>
        </form>
      </main>

      <footer className="flex items-center justify-end gap-[var(--bh-space-md-8)] border-t border-[var(--bh-border-subtle)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-3xl-16)]">
        <Button size="md" variant="secondary">
          Cancel
        </Button>
        <Button size="md">Create event</Button>
      </footer>
    </div>
  )
}
