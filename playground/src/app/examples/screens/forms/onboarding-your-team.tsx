import {
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  CalendarToday as CalendarTodayIcon,
  Delete as DeleteIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { blockClass } from "../../shared/block"

const teamPicture = new URL("../../../../assets/images/art-01.jpg", import.meta.url).href

export const meta = {
  summary:
    "Step two of five in a workspace sign-up: team picture, name and link, with a live preview of the app showing the new team.",
  components: ["Breadcrumbs", "Button", "Avatar", "Input", "Skeleton"],
}

const steps = ["Personal details", "Team", "Habits", "Invite people", "Apps"]

function OnboardingHeader() {
  return (
    <header className="flex min-h-16 shrink-0 flex-wrap items-center @max-6xl/block:px-5 @max-4xl/block:py-3 @max-4xl/block:gap-3 gap-[var(--bh-space-5xl-24)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-7xl-40)]">
      <p className="m-0 w-[358px] shrink-0 @max-6xl/block:w-auto bh-text-body-xl-semibold text-[var(--bh-content-default)]">Banha Labs</p>
      <div className="flex min-w-0 flex-1 @max-4xl/block:order-last @max-4xl/block:basis-full @max-4xl/block:overflow-x-auto @max-lg/block:hidden">
        <Breadcrumbs
          aria-label="Sign-up steps"
          items={steps.map((label, index) => ({ label, current: index === 1 }))}
          separator="chevron"
        />
      </div>
      <div className="flex w-[358px] shrink-0 @max-6xl/block:w-auto justify-end @max-4xl/block:ms-auto">
        <Button size="md" variant="ghost">
          Log out
        </Button>
      </div>
    </header>
  )
}

function SkeletonNavGroup({ widths }: { widths: number[] }) {
  return (
    <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
      <Skeleton className="h-3 w-[68px]" shape="text" />
      {widths.map((width) => (
        <div key={width} className="flex items-center gap-[var(--bh-space-md-8)]">
          <Skeleton className="w-4" shape="circle" />
          <Skeleton className="h-3" shape="text" style={{ width }} />
        </div>
      ))}
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="flex w-[377px] flex-col gap-[var(--bh-space-5xl-24)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)]">
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Skeleton className="size-8 [--bh-skeleton-radius:var(--bh-radius-lg-8)]" />
        <div className="flex flex-col gap-[var(--bh-space-sm-6)]">
          <Skeleton className="h-3 w-[112px]" shape="text" />
          <Skeleton className="h-3 w-[112px]" shape="text" />
        </div>
      </div>
      <Skeleton className="h-3 w-[300px]" shape="text" />
      <Skeleton className="h-3 w-[300px]" shape="text" />
      <Skeleton className="h-3 w-[180px]" shape="text" />
    </div>
  )
}

export function Screen() {
  return (
    <div className={`${blockClass} flex min-h-full flex-1 flex-col bg-[var(--bh-bg-default)]`}>
      <OnboardingHeader />
      <div className="flex flex-1">
        <main className="flex w-[720px] shrink-0 flex-col @max-5xl/block:mx-auto @max-5xl/block:w-full @max-5xl/block:max-w-[680px]">
          <div className="flex flex-1 flex-col justify-center @max-[40rem]/block:p-5 pt-[var(--bh-space-7xl-40)] pr-[var(--bh-space-8xl-48)] pb-[var(--bh-space-7xl-40)] pl-[var(--bh-space-7xl-40)]">
            <div className="flex flex-col gap-[var(--bh-space-7xl-40)]">
              <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
                <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">2/5</p>
                <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">
                  Set up your team
                </h1>
                <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
                  Give your team a name and a link. Everyone you invite will see them in the sidebar and in emails.
                </p>
              </div>
              <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
                <div aria-label="Team picture" className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]" role="group">
                  <Avatar shape="rounded" size="xl">
                    <AvatarImage alt="" src={teamPicture} />
                  </Avatar>
                  <Button size="sm" variant="secondary">
                    Upload
                  </Button>
                  <Button aria-label="Remove picture" size="icon-sm" variant="secondary">
                    <DeleteIcon aria-hidden="true" />
                  </Button>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    JPG, GIF or PNG. 1MB Max.
                  </span>
                </div>
                <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
                  <Input className="w-full" defaultValue="Sales team" isRequired label="Team name" state="filled" />
                  <Input
                    className="w-full"
                    defaultValue="sales"
                    isRequired
                    kind="add-on"
                    label="Team link"
                    leadingAddon="https://"
                    state="filled"
                    trailingAddon=".com"
                  />
                </div>
              </div>
            </div>
          </div>
          <nav
            aria-label="Sign-up steps"
            className="flex flex-wrap items-center justify-between gap-2 @max-[40rem]/block:px-5 @max-[40rem]/block:pb-5 pr-[var(--bh-space-8xl-48)] pb-[var(--bh-space-7xl-40)] pl-[var(--bh-space-7xl-40)]"
          >
            <Button size="lg" variant="secondary">
              <ArrowBackIcon aria-hidden="true" data-icon="inline-start" />
              Back
            </Button>
            <Button size="lg">
              Continue
              <ArrowForwardIcon aria-hidden="true" data-icon="inline-end" />
            </Button>
          </nav>
        </main>

        <aside
          aria-label="Preview"
          className="flex min-w-0 flex-1 p-[var(--bh-space-7xl-40)] pl-0 @max-5xl/block:hidden"
        >
          <div className="relative flex-1 overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-muted)]">
            <div className="absolute top-[-24px] left-[69px] flex h-[736px] w-[666px] bg-[var(--bh-bg-subtle)] shadow-[var(--elevation-02)]">
              <div className="flex w-[280px] shrink-0 flex-col gap-[var(--bh-space-6xl-32)] border-r border-[var(--bh-border-subtle)] px-[var(--bh-space-4xl-20)] pt-[var(--bh-space-8xl-48)] pb-[var(--bh-space-4xl-20)]">
                <p className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">Sales team</p>
                <SkeletonNavGroup widths={[96, 116, 104]} />
                <SkeletonNavGroup widths={[110, 108, 124]} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col pt-[var(--bh-space-5xl-24)]">
                <div className="flex h-[60px] items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-4xl-20)]">
                  <CalendarTodayIcon aria-hidden="true" className="size-4 text-[var(--bh-content-subtle)]" />
                  <p className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">Today, Mar 8</p>
                </div>
                <div className="flex flex-col gap-[var(--bh-space-4xl-20)] pt-[var(--bh-space-6xl-32)] pl-[var(--bh-space-10xl-80)]">
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
