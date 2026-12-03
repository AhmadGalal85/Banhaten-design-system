import * as React from "react"
import {
  Chat as ChatIcon,
  Lock as LockIcon,
  Mobile as MobileIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { ContentDivider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"

import { GapMarker } from "../../shared/gap-marker"

export const meta = {
  summary:
    "A clinic patient portal sign-in: phone and password, keep me signed in, Google or SMS code, beside a full-height photo.",
  components: ["Badge", "Input", "Checkbox", "Button", "Link Button", "Content divider"],
}

const photo = new URL("../../../../assets/images/nature-15.jpg", import.meta.url).href

export function Screen() {
  const [keepSignedIn, setKeepSignedIn] = React.useState<boolean | "indeterminate">(true)

  return (
    <div className="flex min-h-full flex-1 bg-[var(--bh-bg-default)]">
      <main className="flex flex-1 flex-col items-center justify-center">
        <div className="flex w-[384px] flex-col items-center gap-[var(--bh-space-5xl-24)]">
            <header className="flex flex-col items-center gap-[var(--bh-space-md-8)] text-center">
              <Badge badgeStyle="light" color="green" size="sm">
                Patient portal
              </Badge>
              <h1 className="m-0 bh-text-heading-xl-bold text-[var(--bh-content-default)]">Welcome back</h1>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                Sign in to see your visits and results.
              </p>
            </header>

            <form
              aria-label="Sign in"
              className="flex w-full flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] px-[var(--bh-space-5xl-24)] pt-[var(--bh-space-5xl-24)] pb-[var(--bh-space-xl-12)] shadow-[var(--elevation-01)]"
              onSubmit={(event) => event.preventDefault()}
            >
              <Input
                className="w-full"
                defaultValue="+20 100 123 4567"
                label="Phone number"
                leadingIcon={<MobileIcon aria-hidden="true" />}
                type="tel"
              />
              <Input
                className="w-full"
                defaultValue="clinic2027"
                label="Password"
                leadingIcon={<LockIcon aria-hidden="true" />}
                type="password"
              />
              <div className="flex items-center justify-between gap-[var(--bh-space-md-8)]">
                <CheckboxField
                  checked={keepSignedIn}
                  label="Keep me signed in"
                  onCheckedChange={setKeepSignedIn}
                />
                <Button inline size="default" type="button" variant="link">
                  Forgot password?
                </Button>
              </div>
              <Button className="w-full" size="lg" type="submit">
                Sign in
              </Button>
              <ContentDivider>or</ContentDivider>
              <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                <Button className="w-full" size="lg" type="button" variant="secondary">
                  <GapMarker height={20} name="Social Icon / Google" width={20} />
                  Continue with Google
                </Button>
                <Button className="w-full" size="lg" type="button" variant="ghost">
                  <ChatIcon aria-hidden="true" />
                  Get a one-time code by SMS
                </Button>
              </div>
            </form>

          <p className="m-0 flex items-center gap-[var(--bh-space-xs-4)] bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            New patient?
            <Button inline size="default" variant="link">
              Create an account
            </Button>
          </p>
        </div>
      </main>

      <div className="flex w-[576px] shrink-0 p-[var(--bh-space-5xl-24)]">
        <img
          alt="A dandelion in a field of tall grass"
          className="min-h-0 w-full flex-1 rounded-[var(--bh-radius-5xl-24)] object-cover"
          src={photo}
        />
      </div>
    </div>
  )
}
