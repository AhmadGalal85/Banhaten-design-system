import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { CheckboxField } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { ToggleField } from "@/components/ui/toggle"
import type { BrandTheme } from "../app/types"
import { Scene } from "../craft/kit"
import {
  AlignTile, AvatarsTile, BadgesTile, ButtonsTile, CalendarTile, CheckboxTile, DeliveryTile, FormTile, NoteTile,
  NoticeTile, PaginationTile, PersonTile, SegmentTile, ShortcutsTile, SlidersTile, SwitchesTile, TabsTile, TagsTile, UploadTile,
} from "../landing/CompactTiles"
import { lookBrands } from "../landing/home-look"
import { ProfileWidget } from "../landing/PeopleWidgets"
import {
  CourseCard, DeliveryCard, InvoiceCard, JobCard, LeaveRequestCard, PodcastCard, RoomCard, TicketCard, TripCard,
} from "../landing/ShowcaseCards"
import { BalanceCard, CodeCard, ContactCard, FocusCard, LunchPollCard, PayslipAlert, SearchCard } from "../landing/SmallCards"
import { castPortrait } from "../lib/portraits"
import { Canvas, COVER_WIDTH, coverFacts, type CoverProps, FactBadges, Mark, Wordmark } from "./parts"

const headline = "text-[132px] font-semibold leading-[0.95] tracking-[-0.035em]"

/* ------------------------------------------------------------------ */
/* A · Wall: every card at once, tilted, with the name on a glass plate */
/* ------------------------------------------------------------------ */

const wallColumns: React.ComponentType[][] = [
  [ProfileWidget, SearchCard, CodeCard, TabsTile],
  [TripCard, LunchPollCard, SwitchesTile],
  [CourseCard, PayslipAlert, BadgesTile, NoteTile],
  [LeaveRequestCard, ContactCard, AvatarsTile],
  [TicketCard, FocusCard, CalendarTile],
  [InvoiceCard, BalanceCard, SlidersTile],
  [RoomCard, PodcastCard, CheckboxTile],
  [JobCard, DeliveryCard, ButtonsTile],
]

export function WallCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="bg-[var(--bh-bg-subtle)]">
      <div
        className="absolute left-1/2 top-1/2 flex items-start gap-[var(--bh-space-5xl-24)]"
        style={{ transform: "translate(-50%, -50%) rotate(-12deg)" }}
      >
        {wallColumns.map((column, index) => (
          <div key={index} className="flex w-[352px] flex-col gap-[var(--bh-space-5xl-24)]" style={{ marginTop: index % 2 ? -220 : 40 }}>
            {column.map((Card, cardIndex) => <Card key={cardIndex} />)}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_48%_at_50%_50%,var(--bh-bg-subtle)_0%,transparent_100%)] opacity-80" />
      <div className="absolute left-1/2 top-1/2 flex w-[1040px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[var(--bh-space-6xl-32)] rounded-[40px] bg-[color-mix(in_srgb,var(--bh-bg-default)_86%,transparent)] px-[var(--bh-space-10xl-80)] py-[var(--bh-space-9xl-64)] text-center shadow-[var(--elevation-07)] backdrop-blur-2xl">
        <Mark size={104} />
        <div className="flex flex-col items-center gap-[var(--bh-space-3xl-16)]">
          <h2 className={headline}>Banhaten</h2>
          <p className="text-[34px] leading-[1.3] text-[var(--bh-content-muted)]">The design system built for Arabic and English</p>
        </div>
        <FactBadges className="justify-center" />
      </div>
    </Canvas>
  )
}

/* ------------------------------------------------------------------ */
/* B · Mirror: English on the left, Arabic on the right, one component */
/* ------------------------------------------------------------------ */

function MirrorHalf({ brand, direction }: CoverProps & { direction: "ltr" | "rtl" }) {
  const arabic = direction === "rtl"
  return (
    <Scene
      brand={brand}
      direction={direction}
      className={`relative flex h-full w-1/2 flex-col gap-[var(--bh-space-8xl-48)] px-[var(--bh-space-10xl-80)] pt-[var(--bh-space-10xl-80)] ${arabic ? "bg-[var(--bh-bg-brand-subtle)]" : "bg-[var(--bh-bg-default)]"}`}
    >
      <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
        <span className="text-[24px] font-medium text-[var(--bh-content-brand-default)]">{arabic ? "العربية · من اليمين لليسار" : "English · left to right"}</span>
        <h2 className={arabic ? "text-[140px] font-bold leading-[1.1]" : headline}>{arabic ? "بنهاتن" : "Banhaten"}</h2>
        <p className="text-[30px] leading-[1.35] text-[var(--bh-content-muted)]">
          {arabic ? "مكوّن واحد، بلغتين، في الاتجاهين." : "One component, two languages, both directions."}
        </p>
      </div>
      <div className="flex items-start gap-[var(--bh-space-6xl-32)]">
        <div className="w-[380px] shrink-0"><LeaveRequestCard /></div>
        <div className="flex w-[300px] shrink-0 flex-col gap-[var(--bh-space-5xl-24)]">
          <BalanceCard />
          <SwitchesTile />
        </div>
      </div>
    </Scene>
  )
}

export function MirrorCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="flex bg-[var(--bh-bg-default)]">
      <MirrorHalf brand={brand} direction="ltr" />
      <MirrorHalf brand={brand} direction="rtl" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--bh-border-default)]" />
      <div className="absolute bottom-[var(--bh-space-9xl-64)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-05)]">
        <Mark size={72} />
      </div>
    </Canvas>
  )
}

/* ------------------------------------------------------------------ */
/* C · Brands: the same parts in all ten themes, side by side          */
/* ------------------------------------------------------------------ */

const stripePeople = ["Menna Hassan", "Malek Adel", "Laila Mansour", "Wesam Tarek", "Salma Nabil", "Naguib Fawzy", "Zeina Farouk", "Seif Mahmoud", "Farida Mostafa", "Ahmed Galal"]

function BrandStripe({ brand, index }: { brand: BrandTheme; index: number }) {
  const label = lookBrands.find((item) => item.id === brand)?.label ?? brand
  const name = stripePeople[index] ?? stripePeople[0]
  return (
    <Scene brand={brand} className="flex h-full flex-col justify-center gap-[var(--bh-space-3xl-16)] bg-[var(--bh-bg-brand-subtle)] px-[var(--bh-space-3xl-16)]">
      <span className="text-[22px] font-semibold text-[var(--bh-content-brand-strong)]">{label}</span>
      <CardSurface className="w-full max-w-none flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-3xl-16)]">
        <Avatar size="lg"><AvatarImage src={castPortrait(name, index)} alt="" /><AvatarFallback>{name[0]}</AvatarFallback><AvatarStatus status="available" /></Avatar>
        <Progress aria-label="Done" labelPosition="none" size="sm" value={38 + index * 6} />
        <Slider aria-label="Level" defaultValue={[30 + index * 5]} />
        <ToggleField defaultChecked label="Alerts" controlPosition="end" />
        <CheckboxField defaultChecked label="Done" />
        <Button size="sm" className="w-full">Join</Button>
      </CardSurface>
    </Scene>
  )
}

export function BrandsCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="flex flex-col bg-[var(--bh-bg-default)]">
      <div className="flex shrink-0 flex-col gap-[var(--bh-space-6xl-32)] px-[var(--bh-space-10xl-80)] pb-[var(--bh-space-8xl-48)] pt-[var(--bh-space-9xl-64)]">
        <Wordmark />
        <h2 className={headline}>One system. Ten brands.</h2>
        <FactBadges />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-10">
        {lookBrands.map((item, index) => <BrandStripe key={item.id} brand={item.id} index={index} />)}
      </div>
    </Canvas>
  )
}

/* ------------------------------------------------------------------ */
/* E · Parts: a bento of single components around a brand title card   */
/* ------------------------------------------------------------------ */

const partsColumns: React.ComponentType[][] = [
  [ButtonsTile, CheckboxTile, AvatarsTile, PaginationTile, TabsTile, NoteTile],
  [FormTile, TagsTile, SegmentTile, NoticeTile, SlidersTile, UploadTile],
  [CalendarTile, BadgesTile, PersonTile, SwitchesTile, ShortcutsTile, DeliveryTile, AlignTile],
]

/** Tiles are drawn larger than life so a few columns fill the frame. */
const PARTS_SCALE = 1.3
const PARTS_LEFT = 640

export function PartsCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="bg-[var(--bh-bg-muted)]">
      <div
        className="absolute top-0 grid grid-cols-3 items-start gap-[var(--bh-space-5xl-24)] pt-[var(--bh-space-8xl-48)]"
        style={{ left: PARTS_LEFT, width: (COVER_WIDTH - PARTS_LEFT - 48) / PARTS_SCALE, transform: `scale(${PARTS_SCALE})`, transformOrigin: "top left" }}
      >
        {partsColumns.map((column, index) => (
          <div key={index} className="flex min-w-0 flex-col gap-[var(--bh-space-5xl-24)]" style={{ marginTop: index === 1 ? -72 : 0 }}>
            {column.map((Tile, tileIndex) => <Tile key={tileIndex} />)}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 h-[160px] bg-[linear-gradient(to_top,var(--bh-bg-muted),transparent)]" style={{ left: PARTS_LEFT - 40 }} />
      <div className="absolute inset-y-[var(--bh-space-8xl-48)] left-[var(--bh-space-8xl-48)] flex w-[544px]">
        <div className="flex flex-1 flex-col justify-between rounded-[32px] bg-[var(--bh-bg-brand-default)] p-[var(--bh-space-8xl-48)] text-[var(--bh-content-on-brand)]">
          <Wordmark inverse />
          <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
            <h2 className="text-[96px] font-semibold leading-[0.95] tracking-[-0.035em]">{coverFacts.components} parts. One&nbsp;kit.</h2>
            <p className="text-[26px] leading-[1.4] opacity-85">Buttons to agents, in Arabic and English, ready for code and Figma.</p>
          </div>
          <span className="text-[22px] font-medium opacity-85">v{coverFacts.version} · {coverFacts.brands} brands · light and dark</span>
        </div>
      </div>
    </Canvas>
  )
}

/* ------------------------------------------------------------------ */
/* F · Type: the name, big, in both scripts, on the brand colour        */
/* ------------------------------------------------------------------ */

export function TypeCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="bg-[var(--bh-bg-brand-default)] text-[var(--bh-content-on-brand)]">
      <div className="absolute left-[var(--bh-space-10xl-80)] top-[var(--bh-space-10xl-80)] flex items-center gap-[var(--bh-space-3xl-16)]">
        <Wordmark inverse />
        <Badge size="lg" color="neutral" badgeStyle="solid">v{coverFacts.version}</Badge>
      </div>
      <p dir="rtl" lang="ar" className="absolute right-[var(--bh-space-10xl-80)] top-[24px] text-[200px] font-bold leading-[1.3] opacity-95">بنهاتن</p>
      <p className="absolute left-[var(--bh-space-10xl-80)] top-[420px] max-w-[640px] text-[32px] leading-[1.35] opacity-90">
        A design system that reads both ways. {coverFacts.components} components, {coverFacts.screens} screens, {coverFacts.brands} brands.
      </p>
      <h2 className="absolute bottom-[56px] left-[68px] text-[300px] font-semibold leading-[0.85] tracking-[-0.05em]">Banhaten</h2>
      <div className="absolute bottom-[440px] right-[440px] w-[300px] -rotate-3 rounded-[var(--bh-radius-5xl-24)] shadow-[var(--elevation-07)]"><FocusCard /></div>
      <div className="absolute bottom-[80px] right-[var(--bh-space-10xl-80)] w-[360px] rotate-2 rounded-[var(--bh-radius-5xl-24)] shadow-[var(--elevation-07)]"><ProfileWidget /></div>
    </Canvas>
  )
}

/** The first round of directions, kept on the page under "Earlier options". */
export const earlierCovers = [
  { id: "wall", letter: "A", name: "Wall", idea: "Every card at once, tilted behind the name on a glass plate.", Cover: WallCover },
  { id: "mirror", letter: "B", name: "Mirror", idea: "The same cards in English and Arabic, split down the middle.", Cover: MirrorCover },
  { id: "brands", letter: "C", name: "Ten brands", idea: "One stack of parts in all ten themes, side by side.", Cover: BrandsCover },
  { id: "parts", letter: "E", name: "Parts", idea: "A bento of single components around a brand title card.", Cover: PartsCover },
  { id: "type", letter: "F", name: "Type", idea: "The name in both scripts, large, on the brand colour.", Cover: TypeCover },
] as const
