import * as React from "react"
import { CalendarIcon, MapPinIcon, UsersIcon } from "lucide-react"

import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

const baseCode = `import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export function HoverCardBase() {
  return (
    <HoverCard>
      <HoverCardTrigger className="underline underline-offset-4">
        Workspace profile
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="grid gap-1">
          <strong>Atrib Labs</strong>
          <span className="text-sm text-[var(--bh-content-subtle)]">
            A small product studio in Banha.
          </span>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}`

const profileCode = `<HoverCard>
  <HoverCardTrigger className="underline underline-offset-4">
    @menna
  </HoverCardTrigger>
  <HoverCardContent>
    <div className="grid gap-[var(--bh-space-xl-12)]">
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <Avatar>
          <AvatarImage alt="Menna Hassan" src="/avatars/avatar-02.jpg" />
          <AvatarFallback>MH</AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <strong>Menna Hassan</strong>
          <span className="text-sm text-[var(--bh-content-subtle)]">
            Engineering manager on the web team.
          </span>
        </div>
      </div>
      <div className="grid gap-1 text-sm text-[var(--bh-content-subtle)]">
        <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
          <UsersIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
          Leads 10 engineers
        </span>
        <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
          <MapPinIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
          Banha, Egypt
        </span>
        <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
          <CalendarIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
          Joined in March 2024
        </span>
      </div>
    </div>
  </HoverCardContent>
</HoverCard>`

const triggerCode = `<HoverCard>
  <HoverCardTrigger asChild>
    <Button variant="secondary">Plan details</Button>
  </HoverCardTrigger>
  <HoverCardContent>
    <div className="grid gap-1">
      <strong>Team plan</strong>
      <span className="text-sm text-[var(--bh-content-subtle)]">
        Unlimited projects for 25 people, EGP 2,400 a month.
      </span>
    </div>
  </HoverCardContent>
</HoverCard>`

const sideCode = `<div className="flex flex-wrap items-center gap-6">
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">Top</HoverCardTrigger>
    <HoverCardContent side="top">Opens above the link.</HoverCardContent>
  </HoverCard>
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">Right</HoverCardTrigger>
    <HoverCardContent side="right">Opens to the right.</HoverCardContent>
  </HoverCard>
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">Bottom</HoverCardTrigger>
    <HoverCardContent side="bottom">Opens below the link.</HoverCardContent>
  </HoverCard>
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">Left</HoverCardTrigger>
    <HoverCardContent side="left">Opens to the left.</HoverCardContent>
  </HoverCard>
</div>`

const alignCode = `<div className="flex flex-wrap items-center gap-6">
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">Start</HoverCardTrigger>
    <HoverCardContent align="start">Lines up with the start edge.</HoverCardContent>
  </HoverCard>
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">Center</HoverCardTrigger>
    <HoverCardContent align="center">Centered under the link.</HoverCardContent>
  </HoverCard>
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">End</HoverCardTrigger>
    <HoverCardContent align="end">Lines up with the end edge.</HoverCardContent>
  </HoverCard>
</div>`

const offsetCode = `<HoverCard>
  <HoverCardTrigger className="underline underline-offset-4">
    Delivery address
  </HoverCardTrigger>
  <HoverCardContent sideOffset={16}>
    12 Farid Nada Street, Banha.
  </HoverCardContent>
</HoverCard>`

const delaysCode = `<div className="flex flex-wrap items-center gap-6">
  <HoverCard closeDelay={0} openDelay={0}>
    <HoverCardTrigger className="underline underline-offset-4">
      Instant
    </HoverCardTrigger>
    <HoverCardContent>Opens with no delay.</HoverCardContent>
  </HoverCard>

  <HoverCard closeDelay={300} openDelay={700}>
    <HoverCardTrigger className="underline underline-offset-4">
      Deliberate
    </HoverCardTrigger>
    <HoverCardContent>
      Waits 700ms so a passing cursor never opens it.
    </HoverCardContent>
  </HoverCard>
</div>`

const widthCode = `<HoverCard>
  <HoverCardTrigger className="underline underline-offset-4">
    Release notes
  </HoverCardTrigger>
  <HoverCardContent className="w-[var(--bh-space-19xl-384)]">
    <div className="grid gap-[var(--bh-space-md-8)]">
      <div className="flex items-center justify-between gap-3">
        <strong>v2.4.0</strong>
        <Badge color="green">Stable</Badge>
      </div>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Adds Arabic booking and online payment for clinic visits.
      </p>
    </div>
  </HoverCardContent>
</HoverCard>`

const controlledCode = `const [open, setOpen] = React.useState(false)

return (
  <div className="grid justify-items-start gap-3">
    <HoverCard onOpenChange={setOpen} open={open}>
      <HoverCardTrigger className="underline underline-offset-4">
        Delivery window
      </HoverCardTrigger>
      <HoverCardContent>Between 2:00 and 4:00 PM today.</HoverCardContent>
    </HoverCard>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Preview is {open ? "open" : "closed"}.
    </p>
  </div>
)`

const rtlCode = `<div dir="rtl" className="flex flex-wrap items-center gap-6">
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">
      ملف المساحة
    </HoverCardTrigger>
    <HoverCardContent dir="rtl">
      <div className="grid gap-1">
        <strong>أتريب لابز</strong>
        <span className="text-sm text-[var(--bh-content-subtle)]">
          استوديو منتجات صغير في بنها.
        </span>
      </div>
    </HoverCardContent>
  </HoverCard>

  <HoverCard>
    <HoverCardTrigger asChild>
      <Button variant="secondary">تفاصيل الخطة</Button>
    </HoverCardTrigger>
    <HoverCardContent align="start" dir="rtl">
      <div className="grid gap-1">
        <strong>خطة الفريق</strong>
        <span className="text-sm text-[var(--bh-content-subtle)]">
          مشاريع غير محدودة لـ25 شخصًا، 2,400 ج.م شهريًا.
        </span>
      </div>
    </HoverCardContent>
  </HoverCard>
</div>`

export function HoverCardPage() {
  return (
    <ComponentDocPage
      componentId="hover-card"
      title="Hover Card"
      description="A preview card that appears when people hover over a link or a name."
      base={{
        children: (
          <HoverCard>
            <HoverCardTrigger className="underline underline-offset-4">
              Workspace profile
            </HoverCardTrigger>
            <HoverCardContent>
              <div className="grid gap-1">
                <strong>Atrib Labs</strong>
                <span className="text-sm text-[var(--bh-content-subtle)]">
                  A small product studio in Banha.
                </span>
              </div>
            </HoverCardContent>
          </HoverCard>
        ),
        code: baseCode,
        description:
          "The canonical hover card with no options applied. Hover or focus the trigger to reveal the raised surface; every alternative below varies one axis of it.",
      }}
      alternatives={hoverCardAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid justify-items-start gap-3">
      <HoverCard onOpenChange={setOpen} open={open}>
        <HoverCardTrigger className="underline underline-offset-4">
          Delivery window
        </HoverCardTrigger>
        <HoverCardContent>Between 2:00 and 4:00 PM today.</HoverCardContent>
      </HoverCard>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Preview is {open ? "open" : "closed"}.
      </p>
    </div>
  )
}

const metaRowClassName = "inline-flex items-center gap-[var(--bh-space-xs-4)]"
const metaIconClassName = "size-[var(--bh-space-3xl-16)]"

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const hoverCardAlternatives: DocAlternative[] = [
  {
    id: "profile",
    title: "Profile preview",
    code: profileCode,
    children: (
      <HoverCard>
        <HoverCardTrigger className="underline underline-offset-4">
          @menna
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="grid gap-[var(--bh-space-xl-12)]">
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <Avatar>
                <AvatarImage alt="Menna Hassan" src={castPortrait("Menna")} />
                <AvatarFallback>MH</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <strong>Menna Hassan</strong>
                <span className="text-sm text-[var(--bh-content-subtle)]">
                  Engineering manager on the web team.
                </span>
              </div>
            </div>
            <div className="grid gap-1 text-sm text-[var(--bh-content-subtle)]">
              <span className={metaRowClassName}>
                <UsersIcon aria-hidden="true" className={metaIconClassName} />
                Leads 10 engineers
              </span>
              <span className={metaRowClassName}>
                <MapPinIcon aria-hidden="true" className={metaIconClassName} />
                Banha, Egypt
              </span>
              <span className={metaRowClassName}>
                <CalendarIcon aria-hidden="true" className={metaIconClassName} />
                Joined in March 2024
              </span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "triggers",
    title: "Custom trigger",
    code: triggerCode,
    children: (
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="secondary">Plan details</Button>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="grid gap-1">
            <strong>Team plan</strong>
            <span className="text-sm text-[var(--bh-content-subtle)]">
              Unlimited projects for 25 people, EGP 2,400 a month.
            </span>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "placement",
    title: "Placement",
    code: sideCode,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">Top</HoverCardTrigger>
          <HoverCardContent side="top">Opens above the link.</HoverCardContent>
        </HoverCard>
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">Right</HoverCardTrigger>
          <HoverCardContent side="right">Opens to the right.</HoverCardContent>
        </HoverCard>
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">Bottom</HoverCardTrigger>
          <HoverCardContent side="bottom">Opens below the link.</HoverCardContent>
        </HoverCard>
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">Left</HoverCardTrigger>
          <HoverCardContent side="left">Opens to the left.</HoverCardContent>
        </HoverCard>
      </div>
    ),
  },
  {
    id: "align",
    title: "Alignment",
    code: alignCode,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">Start</HoverCardTrigger>
          <HoverCardContent align="start">Lines up with the start edge.</HoverCardContent>
        </HoverCard>
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">Center</HoverCardTrigger>
          <HoverCardContent align="center">Centered under the link.</HoverCardContent>
        </HoverCard>
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">End</HoverCardTrigger>
          <HoverCardContent align="end">Lines up with the end edge.</HoverCardContent>
        </HoverCard>
      </div>
    ),
  },
  {
    id: "offset",
    title: "Offset",
    code: offsetCode,
    children: (
      <HoverCard>
        <HoverCardTrigger className="underline underline-offset-4">
          Delivery address
        </HoverCardTrigger>
        <HoverCardContent sideOffset={16}>
          12 Farid Nada Street, Banha.
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "delays",
    title: "Delays",
    code: delaysCode,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <HoverCard closeDelay={0} openDelay={0}>
          <HoverCardTrigger className="underline underline-offset-4">
            Instant
          </HoverCardTrigger>
          <HoverCardContent>Opens with no delay.</HoverCardContent>
        </HoverCard>

        <HoverCard closeDelay={300} openDelay={700}>
          <HoverCardTrigger className="underline underline-offset-4">
            Deliberate
          </HoverCardTrigger>
          <HoverCardContent>
            Waits 700ms so a passing cursor never opens it.
          </HoverCardContent>
        </HoverCard>
      </div>
    ),
  },
  {
    id: "wide",
    title: "Custom width",
    code: widthCode,
    children: (
      <HoverCard>
        <HoverCardTrigger className="underline underline-offset-4">
          Release notes
        </HoverCardTrigger>
        <HoverCardContent className="w-[var(--bh-space-19xl-384)]">
          <div className="grid gap-[var(--bh-space-md-8)]">
            <div className="flex items-center justify-between gap-3">
              <strong>v2.4.0</strong>
              <Badge color="green">Stable</Badge>
            </div>
            <p className="text-sm text-[var(--bh-content-subtle)]">
              Adds Arabic booking and online payment for clinic visits.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-6">
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">
            ملف المساحة
          </HoverCardTrigger>
          <HoverCardContent dir="rtl">
            <div className="grid gap-1">
              <strong>أتريب لابز</strong>
              <span className="text-sm text-[var(--bh-content-subtle)]">
                استوديو منتجات صغير في بنها.
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>

        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="secondary">تفاصيل الخطة</Button>
          </HoverCardTrigger>
          <HoverCardContent align="start" dir="rtl">
            <div className="grid gap-1">
              <strong>خطة الفريق</strong>
              <span className="text-sm text-[var(--bh-content-subtle)]">
                مشاريع غير محدودة لـ25 شخصًا، 2,400 ج.م شهريًا.
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    ),
  },
]
