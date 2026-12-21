import * as React from "react"
import { Delete as DeleteIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Account settings on the Profile tab: profile photo, display name and email, then password and two-step verification.",
  components: ["Tabs", "Avatar", "Button", "Input", "Divider"],
}

const tabs = ["Profile", "Notifications", "Billing", "Members", "Other"]

function FieldHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex flex-col">
      <p className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{title}</p>
      {description && (
        <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{description}</p>
      )}
    </div>
  )
}

function InputWithUpdate({
  label,
  defaultValue,
  placeholder,
}: {
  label: string
  defaultValue?: string
  placeholder?: string
}) {
  return (
    <div className="flex items-center gap-[var(--bh-space-md-8)]">
      <Input
        aria-label={label}
        className="min-w-0 flex-1"
        defaultValue={defaultValue}
        hasHelperText={false}
        hasLabel={false}
        placeholder={placeholder}
        size="md"
        variant="soft"
      />
      <Button size="md" variant="secondary">
        Update
      </Button>
    </div>
  )
}

export function Screen() {
  const [tab, setTab] = React.useState("Profile")

  return (
    <div className={`${blockClass} flex flex-1 flex-col items-center bg-[var(--bh-bg-default)] py-[var(--bh-space-9xl-64)]`}>
      <main className="flex w-[700px] flex-col gap-[var(--bh-space-7xl-40)] max-w-full @max-4xl/block:px-6 @max-[640px]/block:px-4">
        <header className="flex flex-col gap-[var(--bh-space-5xl-24)]">
          <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Settings</h1>
          <TabsRoot onValueChange={setTab} value={tab}>
            <TabsList aria-label="Settings sections" size="lg" variant="underline">
              {tabs.map((label) => (
                <TabsTrigger key={label} value={label}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </TabsRoot>
        </header>

        <section aria-label="Profile" className="flex w-[500px] flex-col gap-[var(--bh-space-7xl-40)] max-w-full">
          <div className="flex flex-col gap-[var(--bh-space-4xl-20)]">
            <FieldHeading description="Shown next to your comments and tasks." title="Profile photo" />
            {/* Figma FileUploadImage (Uploaded, Horizontal): no code component, built from its library parts. */}
            <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
              <Avatar shape="rounded" size="xl">
                <AvatarImage alt="Ahmed Galal" src={castPortrait("Ahmed Galal")} />
              </Avatar>
              <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                <div className="flex items-center gap-[var(--bh-space-sm-6)]">
                  <Button size="sm" variant="secondary">
                    Upload
                  </Button>
                  <Button aria-label="Remove photo" size="icon-sm" variant="secondary">
                    <DeleteIcon aria-hidden="true" />
                  </Button>
                </div>
                <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                  JPG, GIF or PNG. 1MB Max.
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[var(--bh-space-4xl-20)]">
            <FieldHeading description="How your name appears to your teammates." title="Display name" />
            <InputWithUpdate defaultValue="Ahmed Galal" label="Display name" />
          </div>

          <div className="flex flex-col gap-[var(--bh-space-4xl-20)]">
            <FieldHeading
              description="Used to sign in and to get updates from Banha Labs."
              title="Email address"
            />
            <InputWithUpdate label="Email address" placeholder="a****@banhalabs.com" />
          </div>
        </section>

        <Divider className="w-full" decorative />

        <section aria-label="Sign-in and security" className="flex w-[500px] flex-col gap-[var(--bh-space-7xl-40)] max-w-full">
          <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
            <h2 className="m-0 bh-text-body-xl-medium text-[var(--bh-content-default)]">Sign-in &amp; security</h2>
            <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
              Keep your account safe on every device.
            </p>
          </div>

          <div className="flex flex-col gap-[var(--bh-space-7xl-40)]">
            <div className="flex flex-col gap-[var(--bh-space-md-8)]">
              <FieldHeading title="Password" />
              <InputWithUpdate label="Password" placeholder="••••••••••••••" />
            </div>

            <div className="flex flex-col gap-[var(--bh-space-md-8)]">
              <FieldHeading title="Two-step verification" />
              <div className="flex flex-col items-start gap-[var(--bh-space-xl-12)]">
                <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
                  <span className="bh-text-body-md-regular text-[var(--bh-content-success-default)]">Enabled</span>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    We ask for a code when you sign in on a new device
                  </span>
                </div>
                <Button size="md" variant="secondary">
                  Manage
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
