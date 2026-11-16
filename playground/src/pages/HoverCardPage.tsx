import { CalendarIcon, MapPinIcon, UsersIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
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
            A product studio on Farid Nada Street, Banha.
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
    <div className="grid gap-[var(--bh-space-md-8)]">
      <div className="grid gap-1">
        <strong>Menna Hassan</strong>
        <span className="text-sm text-[var(--bh-content-subtle)]">
          Engineering manager at Atrib Labs, leading the web team.
        </span>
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

const triggerCode = `<div className="flex flex-wrap items-center gap-6">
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

  <HoverCard>
    <HoverCardTrigger asChild>
      <Badge asChild color="blue">
        <a href="#hover-card">Beta</a>
      </Badge>
    </HoverCardTrigger>
    <HoverCardContent>
      <div className="grid gap-1">
        <strong>Arabic payslips</strong>
        <span className="text-sm text-[var(--bh-content-subtle)]">
          Laila’s team is testing them before November payroll.
        </span>
      </div>
    </HoverCardContent>
  </HoverCard>
</div>`

const placementCode = `<div className="flex flex-wrap items-center gap-6">
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">
      Top / center
    </HoverCardTrigger>
    <HoverCardContent side="top">
      Opens above the trigger.
    </HoverCardContent>
  </HoverCard>

  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">
      Bottom / start
    </HoverCardTrigger>
    <HoverCardContent align="start" side="bottom">
      Aligned to the inline start edge.
    </HoverCardContent>
  </HoverCard>

  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">
      Bottom / end + offset
    </HoverCardTrigger>
    <HoverCardContent align="end" side="bottom" sideOffset={16}>
      Aligned to the inline end edge with a larger offset.
    </HoverCardContent>
  </HoverCard>
</div>`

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
        Adds Arabic booking to the Atrib Clinics app and lets patients in
        Banha pay their visit fees online.
      </p>
    </div>
  </HoverCardContent>
</HoverCard>`

const rtlCode = `<div dir="rtl" className="flex flex-wrap items-center gap-6">
  <HoverCard>
    <HoverCardTrigger className="underline underline-offset-4">
      ملف المساحة
    </HoverCardTrigger>
    <HoverCardContent dir="rtl">
      <div className="grid gap-1">
        <strong>أتريب لابز</strong>
        <span className="text-sm text-[var(--bh-content-subtle)]">
          استوديو منتجات في شارع فريد ندا ببنها.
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
      description="Radix HoverCard-backed preview surface: rich profile content, text and component triggers, side and align placement, open and close delays, a wider content surface, and bilingual RTL previews."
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
                  A product studio on Farid Nada Street, Banha.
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

const hoverCardAlternatives: DocAlternative[] = [
  {
    id: "profile",
    title: "Profile preview",
    description:
      "The canonical use: a title, a supporting line, and metadata rows inside the fixed content width.",
    code: profileCode,
    children: (
      <HoverCard>
        <HoverCardTrigger className="underline underline-offset-4">
          @menna
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="grid gap-[var(--bh-space-md-8)]">
            <div className="grid gap-1">
              <strong>Menna Hassan</strong>
              <span className="text-sm text-[var(--bh-content-subtle)]">
                Engineering manager at Atrib Labs, leading the web team.
              </span>
            </div>
            <div className="grid gap-1 text-sm text-[var(--bh-content-subtle)]">
              <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
                <UsersIcon
                  aria-hidden="true"
                  className="size-[var(--bh-space-3xl-16)]"
                />
                Leads 10 engineers
              </span>
              <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
                <MapPinIcon
                  aria-hidden="true"
                  className="size-[var(--bh-space-3xl-16)]"
                />
                Banha, Egypt
              </span>
              <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
                <CalendarIcon
                  aria-hidden="true"
                  className="size-[var(--bh-space-3xl-16)]"
                />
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
    title: "Component triggers",
    description:
      "`asChild` hands the trigger behavior to any focusable component, so a button or a badge link can open the card.",
    code: triggerCode,
    children: (
      <div className="flex flex-wrap items-center gap-6">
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

        <HoverCard>
          <HoverCardTrigger asChild>
            <Badge asChild color="blue">
              <a href="#hover-card">Beta</a>
            </Badge>
          </HoverCardTrigger>
          <HoverCardContent>
            <div className="grid gap-1">
              <strong>Arabic payslips</strong>
              <span className="text-sm text-[var(--bh-content-subtle)]">
                Laila’s team is testing them before November payroll.
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    ),
  },
  {
    id: "placement",
    title: "Placement",
    description:
      "`side`, `align`, and `sideOffset` position the surface; alignment is logical, so start and end follow the document direction.",
    code: placementCode,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">
            Top / center
          </HoverCardTrigger>
          <HoverCardContent side="top">Opens above the trigger.</HoverCardContent>
        </HoverCard>

        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">
            Bottom / start
          </HoverCardTrigger>
          <HoverCardContent align="start" side="bottom">
            Aligned to the inline start edge.
          </HoverCardContent>
        </HoverCard>

        <HoverCard>
          <HoverCardTrigger className="underline underline-offset-4">
            Bottom / end + offset
          </HoverCardTrigger>
          <HoverCardContent align="end" side="bottom" sideOffset={16}>
            Aligned to the inline end edge with a larger offset.
          </HoverCardContent>
        </HoverCard>
      </div>
    ),
  },
  {
    id: "delays",
    title: "Open and close delays",
    description:
      "`openDelay` and `closeDelay` tune intent: instant for dense tables, deliberate for links inside running prose.",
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
    title: "Wider surface",
    description:
      "The content width is a token, so overriding it with another spacing token keeps the surface on the same scale.",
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
              Adds Arabic booking to the Atrib Clinics app and lets patients in
              Banha pay their visit fees online.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content inherits the direction on the portalled surface, so text alignment and logical alignment both mirror.",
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
                استوديو منتجات في شارع فريد ندا ببنها.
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
