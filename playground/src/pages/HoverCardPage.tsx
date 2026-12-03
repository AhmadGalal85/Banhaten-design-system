import * as React from "react"
import {
  Check as CheckIcon,
  Group as GroupIcon,
  LocationOn as LocationOnIcon,
  Schedule as ScheduleIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { castPortrait, castPortraitPath } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardDescription,
  HoverCardFooter,
  HoverCardHeader,
  HoverCardHeading,
  HoverCardMeta,
  HoverCardMetaItem,
  HoverCardSubtitle,
  HoverCardTitle,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

/* ------------------------------------------------------------------ */
/* Shared live pieces                                                  */
/* ------------------------------------------------------------------ */

// A text trigger is an inline, underlined Link Button.
function LinkTrigger({ children }: { children: React.ReactNode }) {
  return (
    <HoverCardTrigger asChild>
      <Button inline size="lg" underline variant="link">
        {children}
      </Button>
    </HoverCardTrigger>
  )
}

function FooterLink({ children }: { children: React.ReactNode }) {
  return (
    <Button asChild inline size="sm" variant="link">
      <a href="#hover-card">{children}</a>
    </Button>
  )
}

function SimpleCard({
  children,
  label,
  ...props
}: React.ComponentProps<typeof HoverCardContent> & { label: string }) {
  return (
    <HoverCard>
      <LinkTrigger>{label}</LinkTrigger>
      <HoverCardContent {...props}>
        <HoverCardDescription>{children}</HoverCardDescription>
      </HoverCardContent>
    </HoverCard>
  )
}

/* ------------------------------------------------------------------ */
/* Code samples                                                        */
/* ------------------------------------------------------------------ */

const baseCode = `import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardDescription,
  HoverCardTitle,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export function HoverCardBase() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button inline size="lg" underline variant="link">
          Workspace profile
        </Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="grid gap-[var(--bh-space-xxs-2)]">
          <HoverCardTitle>Atrib Labs</HoverCardTitle>
          <HoverCardDescription>A small product studio in Banha.</HoverCardDescription>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}`

const profileCode = `<HoverCard>
  <HoverCardTrigger asChild>
    <Button inline size="lg" underline variant="link">@menna</Button>
  </HoverCardTrigger>
  <HoverCardContent>
    <HoverCardHeader>
      <Avatar size="xl">
        <AvatarImage alt="" src="${castPortraitPath("Menna")}" />
        <AvatarFallback>MH</AvatarFallback>
      </Avatar>
      <HoverCardHeading>
        <HoverCardTitle>Menna Hassan</HoverCardTitle>
        <HoverCardSubtitle>Engineering manager · Web team</HoverCardSubtitle>
      </HoverCardHeading>
    </HoverCardHeader>
    <HoverCardMeta>
      <HoverCardMetaItem><GroupIcon aria-hidden="true" />Leads 10 engineers</HoverCardMetaItem>
      <HoverCardMetaItem><LocationOnIcon aria-hidden="true" />Banha, Egypt</HoverCardMetaItem>
      <HoverCardMetaItem><ScheduleIcon aria-hidden="true" />3:42 PM local time</HoverCardMetaItem>
    </HoverCardMeta>
    <HoverCardFooter>
      <Button asChild inline size="sm" variant="link">
        <a href="/people/menna">View profile</a>
      </Button>
    </HoverCardFooter>
  </HoverCardContent>
</HoverCard>`

const statsCode = `<HoverCard>
  <HoverCardTrigger asChild>
    <Button inline size="lg" underline variant="link">@malek</Button>
  </HoverCardTrigger>
  <HoverCardContent>
    <HoverCardHeader>
      <Avatar size="xl">
        <AvatarImage alt="" src="${castPortraitPath("Malek")}" />
        <AvatarFallback>MA</AvatarFallback>
      </Avatar>
      <HoverCardHeading>
        <HoverCardTitle>Malek Adel</HoverCardTitle>
        <HoverCardSubtitle>Frontend engineer · Booking app</HoverCardSubtitle>
      </HoverCardHeading>
    </HoverCardHeader>
    <AttributeList
      className="grid-cols-2 gap-x-[var(--bh-space-xl-12)]"
      density="comfortable"
      layout="two-column"
    >
      <AttributeItem label="Following" value="180" />
      <AttributeItem label="Followers" value="2,400" />
    </AttributeList>
    <HoverCardFooter>
      <Button asChild inline size="sm" variant="link">
        <a href="/people/malek">View profile</a>
      </Button>
    </HoverCardFooter>
  </HoverCardContent>
</HoverCard>`

const linkPreviewCode = `<HoverCard>
  <HoverCardTrigger asChild>
    <Button inline size="lg" underline variant="link">the booking guide</Button>
  </HoverCardTrigger>
  <HoverCardContent size="lg">
    <HoverCardHeading>
      <HoverCardTitle>How to book a clinic visit online</HoverCardTitle>
      <HoverCardSubtitle>help.atriblabs.com</HoverCardSubtitle>
    </HoverCardHeading>
    <HoverCardDescription>
      Pick a clinic, choose a free slot and pay by card or at the desk.
      You get a reminder the day before your visit.
    </HoverCardDescription>
  </HoverCardContent>
</HoverCard>`

const triggerCode = `<HoverCard>
  <HoverCardTrigger asChild>
    <Button variant="secondary">Plan details</Button>
  </HoverCardTrigger>
  <HoverCardContent>
    <HoverCardHeading>
      <HoverCardTitle>Team plan</HoverCardTitle>
      <HoverCardSubtitle>EGP 2,400 a month</HoverCardSubtitle>
    </HoverCardHeading>
    <HoverCardMeta>
      <HoverCardMetaItem><CheckIcon aria-hidden="true" />25 people</HoverCardMetaItem>
      <HoverCardMetaItem><CheckIcon aria-hidden="true" />Unlimited projects</HoverCardMetaItem>
      <HoverCardMetaItem><CheckIcon aria-hidden="true" />Arabic and English</HoverCardMetaItem>
    </HoverCardMeta>
  </HoverCardContent>
</HoverCard>`

const sizesCode = `<HoverCardContent size="sm">…</HoverCardContent>  {/* 224 */}
<HoverCardContent>…</HoverCardContent>             {/* md 288, the default */}
<HoverCardContent size="lg">…</HoverCardContent>  {/* 384 */}`

const arrowCode = `<HoverCard>
  <HoverCardTrigger asChild>
    <Button inline size="lg" underline variant="link">Delivery address</Button>
  </HoverCardTrigger>
  <HoverCardContent showArrow>
    <HoverCardDescription>12 Farid Nada Street, Banha.</HoverCardDescription>
  </HoverCardContent>
</HoverCard>`

const sideCode = `<HoverCardContent side="top">…</HoverCardContent>
<HoverCardContent side="right">…</HoverCardContent>
<HoverCardContent side="bottom">…</HoverCardContent>
<HoverCardContent side="left">…</HoverCardContent>`

const alignCode = `<HoverCardContent align="start">…</HoverCardContent>
<HoverCardContent align="center">…</HoverCardContent>
<HoverCardContent align="end">…</HoverCardContent>`

const offsetCode = `<HoverCardContent sideOffset={16}>
  <HoverCardDescription>12 Farid Nada Street, Banha.</HoverCardDescription>
</HoverCardContent>`

const delaysCode = `<HoverCard closeDelay={0} openDelay={0}>…</HoverCard>
<HoverCard closeDelay={300} openDelay={700}>…</HoverCard>`

const controlledCode = `const [open, setOpen] = React.useState(false)

return (
  <div className="grid justify-items-start gap-3">
    <HoverCard onOpenChange={setOpen} open={open}>
      <HoverCardTrigger asChild>
        <Button inline size="lg" underline variant="link">Delivery window</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <HoverCardDescription>Between 2:00 and 4:00 PM today.</HoverCardDescription>
      </HoverCardContent>
    </HoverCard>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Preview is {open ? "open" : "closed"}.
    </p>
  </div>
)`

const rtlCode = `<div dir="rtl">
  <HoverCard>
    <HoverCardTrigger asChild>
      <Button inline size="lg" underline variant="link">@منة</Button>
    </HoverCardTrigger>
    <HoverCardContent dir="rtl">
      <HoverCardHeader>
        <Avatar size="xl">
          <AvatarImage alt="" src="${castPortraitPath("Menna")}" />
          <AvatarFallback>مح</AvatarFallback>
        </Avatar>
        <HoverCardHeading>
          <HoverCardTitle>منة حسن</HoverCardTitle>
          <HoverCardSubtitle>مديرة هندسة · فريق الويب</HoverCardSubtitle>
        </HoverCardHeading>
      </HoverCardHeader>
      <HoverCardMeta>
        <HoverCardMetaItem><LocationOnIcon aria-hidden="true" />بنها، مصر</HoverCardMetaItem>
      </HoverCardMeta>
    </HoverCardContent>
  </HoverCard>
</div>`

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function HoverCardPage() {
  return (
    <ComponentDocPage
      componentId="hover-card"
      title="Hover Card"
      description="A preview card that appears when people hover over or focus a link or a name."
      base={{
        children: (
          <HoverCard>
            <LinkTrigger>Workspace profile</LinkTrigger>
            <HoverCardContent>
              <div className="grid gap-[var(--bh-space-xxs-2)]">
                <HoverCardTitle>Atrib Labs</HoverCardTitle>
                <HoverCardDescription>A small product studio in Banha.</HoverCardDescription>
              </div>
            </HoverCardContent>
          </HoverCard>
        ),
        code: baseCode,
        description:
          "The canonical hover card: Popover's surface at the default md width. Hover or focus the trigger to open it; every example below varies one axis of it.",
      }}
      alternatives={hoverCardAlternatives}
    />
  )
}

function ControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid justify-items-start gap-3">
      <HoverCard onOpenChange={setOpen} open={open}>
        <LinkTrigger>Delivery window</LinkTrigger>
        <HoverCardContent>
          <HoverCardDescription>Between 2:00 and 4:00 PM today.</HoverCardDescription>
        </HoverCardContent>
      </HoverCard>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Preview is {open ? "open" : "closed"}.
      </p>
    </div>
  )
}

const rowClassName = "flex flex-wrap items-center gap-6"

const hoverCardAlternatives: DocAlternative[] = [
  {
    id: "profile",
    title: "Profile preview",
    code: profileCode,
    children: (
      <HoverCard>
        <LinkTrigger>@menna</LinkTrigger>
        <HoverCardContent>
          <HoverCardHeader>
            <Avatar size="xl">
              <AvatarImage alt="" src={castPortrait("Menna")} />
              <AvatarFallback>MH</AvatarFallback>
            </Avatar>
            <HoverCardHeading>
              <HoverCardTitle>Menna Hassan</HoverCardTitle>
              <HoverCardSubtitle>Engineering manager · Web team</HoverCardSubtitle>
            </HoverCardHeading>
          </HoverCardHeader>
          <HoverCardMeta>
            <HoverCardMetaItem>
              <GroupIcon aria-hidden="true" />
              Leads 10 engineers
            </HoverCardMetaItem>
            <HoverCardMetaItem>
              <LocationOnIcon aria-hidden="true" />
              Banha, Egypt
            </HoverCardMetaItem>
            <HoverCardMetaItem>
              <ScheduleIcon aria-hidden="true" />
              3:42 PM local time
            </HoverCardMetaItem>
          </HoverCardMeta>
          <HoverCardFooter>
            <FooterLink>View profile</FooterLink>
          </HoverCardFooter>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "stats",
    title: "Profile with stats",
    code: statsCode,
    children: (
      <HoverCard>
        <LinkTrigger>@malek</LinkTrigger>
        <HoverCardContent>
          <HoverCardHeader>
            <Avatar size="xl">
              <AvatarImage alt="" src={castPortrait("Malek")} />
              <AvatarFallback>MA</AvatarFallback>
            </Avatar>
            <HoverCardHeading>
              <HoverCardTitle>Malek Adel</HoverCardTitle>
              <HoverCardSubtitle>Frontend engineer · Booking app</HoverCardSubtitle>
            </HoverCardHeading>
          </HoverCardHeader>
          <AttributeList
            className="grid-cols-2 gap-x-[var(--bh-space-xl-12)]"
            density="comfortable"
            layout="two-column"
          >
            <AttributeItem label="Following" value="180" />
            <AttributeItem label="Followers" value="2,400" />
          </AttributeList>
          <HoverCardFooter>
            <FooterLink>View profile</FooterLink>
          </HoverCardFooter>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "link-preview",
    title: "Link preview",
    code: linkPreviewCode,
    children: (
      <HoverCard>
        <LinkTrigger>the booking guide</LinkTrigger>
        <HoverCardContent size="lg">
          <HoverCardHeading>
            <HoverCardTitle>How to book a clinic visit online</HoverCardTitle>
            <HoverCardSubtitle>help.atriblabs.com</HoverCardSubtitle>
          </HoverCardHeading>
          <HoverCardDescription>
            Pick a clinic, choose a free slot and pay by card or at the desk. You get a
            reminder the day before your visit.
          </HoverCardDescription>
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
          <HoverCardHeading>
            <HoverCardTitle>Team plan</HoverCardTitle>
            <HoverCardSubtitle>EGP 2,400 a month</HoverCardSubtitle>
          </HoverCardHeading>
          <HoverCardMeta>
            <HoverCardMetaItem>
              <CheckIcon aria-hidden="true" />
              25 people
            </HoverCardMetaItem>
            <HoverCardMetaItem>
              <CheckIcon aria-hidden="true" />
              Unlimited projects
            </HoverCardMetaItem>
            <HoverCardMetaItem>
              <CheckIcon aria-hidden="true" />
              Arabic and English
            </HoverCardMetaItem>
          </HoverCardMeta>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <div className={rowClassName}>
        <SimpleCard label="Small" size="sm">
          224 wide, for a name and one line.
        </SimpleCard>
        <SimpleCard label="Medium">
          288 wide, the default for people and records.
        </SimpleCard>
        <SimpleCard label="Large" size="lg">
          384 wide, for link and document previews with a longer summary.
        </SimpleCard>
      </div>
    ),
  },
  {
    id: "arrow",
    title: "Arrow",
    code: arrowCode,
    children: (
      <SimpleCard label="Delivery address" showArrow>
        12 Farid Nada Street, Banha.
      </SimpleCard>
    ),
  },
  {
    id: "placement",
    title: "Placement",
    code: sideCode,
    children: (
      <div className={rowClassName}>
        <SimpleCard label="Top" side="top">Opens above the link.</SimpleCard>
        <SimpleCard label="Right" side="right">Opens to the right.</SimpleCard>
        <SimpleCard label="Bottom" side="bottom">Opens below the link.</SimpleCard>
        <SimpleCard label="Left" side="left">Opens to the left.</SimpleCard>
      </div>
    ),
  },
  {
    id: "align",
    title: "Alignment",
    code: alignCode,
    children: (
      <div className={rowClassName}>
        <SimpleCard align="start" label="Start">Lines up with the start edge.</SimpleCard>
        <SimpleCard align="center" label="Center">Centered under the link.</SimpleCard>
        <SimpleCard align="end" label="End">Lines up with the end edge.</SimpleCard>
      </div>
    ),
  },
  {
    id: "offset",
    title: "Offset",
    code: offsetCode,
    children: (
      <SimpleCard label="Delivery address" sideOffset={16}>
        12 Farid Nada Street, Banha.
      </SimpleCard>
    ),
  },
  {
    id: "delays",
    title: "Delays",
    code: delaysCode,
    children: (
      <div className={rowClassName}>
        <HoverCard closeDelay={0} openDelay={0}>
          <LinkTrigger>Instant</LinkTrigger>
          <HoverCardContent>
            <HoverCardDescription>Opens with no delay.</HoverCardDescription>
          </HoverCardContent>
        </HoverCard>
        <HoverCard closeDelay={300} openDelay={700}>
          <LinkTrigger>Deliberate</LinkTrigger>
          <HoverCardContent>
            <HoverCardDescription>
              Waits 700ms so a passing cursor never opens it.
            </HoverCardDescription>
          </HoverCardContent>
        </HoverCard>
      </div>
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
      <div dir="rtl" className={rowClassName}>
        <HoverCard>
          <LinkTrigger>@منة</LinkTrigger>
          <HoverCardContent dir="rtl">
            <HoverCardHeader>
              <Avatar size="xl">
                <AvatarImage alt="" src={castPortrait("Menna")} />
                <AvatarFallback>مح</AvatarFallback>
              </Avatar>
              <HoverCardHeading>
                <HoverCardTitle>منة حسن</HoverCardTitle>
                <HoverCardSubtitle>مديرة هندسة · فريق الويب</HoverCardSubtitle>
              </HoverCardHeading>
            </HoverCardHeader>
            <HoverCardMeta>
              <HoverCardMetaItem>
                <LocationOnIcon aria-hidden="true" />
                بنها، مصر
              </HoverCardMetaItem>
            </HoverCardMeta>
          </HoverCardContent>
        </HoverCard>
      </div>
    ),
  },
]
