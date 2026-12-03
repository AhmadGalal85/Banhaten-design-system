import * as React from "react"
import {
  ArrowForward as ArrowForwardIcon,
  Check as CheckIcon,
  ContentCopy as ContentCopyIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Menu, MenuContent, MenuPortal, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/components/ui/menu"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DirectionProvider } from "@/hooks/use-direction"
import { cn } from "@/lib/utils"
import { useDocumentMode } from "../app/app-mode"
import { staticPageDefinitions } from "../app/page-definitions"
import { ProfileWidget } from "./PeopleWidgets"
import { CourseCard, DeliveryCard, FarmCard, InvoiceCard, JobCard, LeaveRequestCard, PhotoStoryCard, PodcastCard, RoomCard, TicketCard, TripCard } from "./ShowcaseCards"
import { BalanceCard, CodeCard, ContactCard, FocusCard, LunchPollCard, PayslipAlert, SearchCard } from "./SmallCards"
import {
  AlignTile, AvatarsTile, BadgesTile, ButtonsTile, CalendarTile, CheckboxTile, DeliveryTile, FormTile, NoteTile,
  NoticeTile, PaginationTile, PersonTile, SegmentTile, ShortcutsTile, SlidersTile, SwitchesTile, TabsTile, TagsTile, UploadTile,
} from "./CompactTiles"
import { LanguageProvider } from "./widget"
import {
  initialLook,
  lookBeats,
  lookBrands,
  lookFontStyle,
  lookRadii,
  nextLook,
  type Look,
} from "./home-look"
import "./home.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

/** How long each look holds before the next axis changes: one steady beat. */
export const LOOK_INTERVAL_MS = 2000

const componentCount = staticPageDefinitions.filter((page) => page.group === "Components").length

const installCommands = [
  { id: "npm", command: "npx banhaten init" },
  { id: "pnpm", command: "pnpm dlx banhaten init" },
  { id: "yarn", command: "yarn dlx banhaten init" },
  { id: "bun", command: "bunx banhaten init" },
] as const

type PackageManager = (typeof installCommands)[number]["id"]

// Library cards: image, badges, details, attributes and actions in different mixes,
// with small single-purpose cards between the big ones. CSS columns fill in list
// order, so the list is three runs of near-equal height (measured at 1440px).
const stageWidgets = [
  // Column one, about 2,320px.
  ProfileWidget, SearchCard, TripCard, LunchPollCard, PayslipAlert, JobCard, ContactCard, CodeCard,
  // Column two, about 2,380px.
  CourseCard, LeaveRequestCard, TicketCard, RoomCard, PhotoStoryCard,
  // Column three, about 2,270px.
  BalanceCard, FarmCard, FocusCard, InvoiceCard, PodcastCard, DeliveryCard,
]

// One component per tile, for the smaller view. Same column-run ordering as above.
const stageTiles = [
  ButtonsTile, CheckboxTile, AvatarsTile, NoteTile,
  CalendarTile, BadgesTile, TagsTile,
  SwitchesTile, FormTile, ShortcutsTile, NoticeTile,
  SegmentTile, SlidersTile, PersonTile, DeliveryTile, TabsTile, UploadTile, AlignTile, PaginationTile,
]

type StageView = "cards" | "components"

export default function HomePage() {
  // The page itself stays one calm look; only the stage changes.
  useDocumentMode("light", "ltr", "gray", "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Arabic and English-first design system" }, [])
  React.useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="min-h-screen bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]" dir="ltr" lang="en">
      <DirectionProvider dir="ltr">
        <HomeHeader />
        <main id="home-main" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <LivingStage />
        </main>
        <footer className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-[var(--bh-space-xl-12)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-8xl-48)] bh-text-body-sm-regular text-[var(--bh-content-muted)] md:px-[var(--bh-space-6xl-32)]">
          <span>Banhaten · made in Banha, for Arabic and English</span>
          <Button asChild variant="link" size="sm">
            <a href="#overview">Open the playground</a>
          </Button>
        </footer>
      </DirectionProvider>
    </div>
  )
}

function HomeHeader() {
  return (
    <AppHeader dir="ltr" lang="en" className="sticky top-0 z-40">
      <AppHeaderStart className="min-w-0">
        <a href="#welcome" className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring)] focus-visible:outline-none">
          <img src={logo} alt="" width={28} height={28} className="size-[28px] rounded-[var(--bh-radius-md-6)]" />
          <span className="bh-text-body-md-semibold">Banhaten</span>
        </a>
      </AppHeaderStart>
      <AppHeaderEnd className="ms-auto">
        <nav aria-label="Site" className="flex items-center gap-[var(--bh-space-xs-4)] max-sm:hidden">
          <Button asChild variant="ghost" size="sm"><a href="#button">Components</a></Button>
          <Button asChild variant="ghost" size="sm"><a href="#themes">Themes</a></Button>
          <Button asChild variant="ghost" size="sm"><a href="#landing">Gallery</a></Button>
        </nav>
        <Button asChild size="sm">
          <a href="#overview">Playground<ArrowForwardIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" /></a>
        </Button>
      </AppHeaderEnd>
    </AppHeader>
  )
}

function Hero() {
  return (
    <section aria-labelledby="home-title" className="mx-auto grid w-full max-w-[880px] justify-items-center gap-[var(--bh-space-6xl-32)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-8xl-48)] pt-[var(--bh-space-8xl-48)] text-center md:pt-[var(--bh-space-9xl-64)]">
      <div className="grid justify-items-center gap-[var(--bh-space-3xl-16)]">
        <img src={logo} alt="" width={56} height={56} className="size-[48px] rounded-[var(--bh-radius-2xl-12)] shadow-[var(--elevation-02)] md:size-[56px] md:rounded-[var(--bh-radius-3xl-16)]" />
        {/* The wordmark is a display lockup, a step above the type scale's top heading on purpose. */}
        <h1 id="home-title" className="font-[var(--bh-font-weight-semibold)] text-[length:clamp(40px,6vw,64px)] leading-[1] tracking-[-0.035em] text-[var(--bh-content-default)]">
          Banhaten
        </h1>
        <div className="grid gap-[var(--bh-space-xxs-2)]">
          <p className="bh-text-body-lg-regular text-balance text-[var(--bh-content-muted)]">
            An Arabic and English-first React design system.
          </p>
        </div>
      </div>

      <div className="flex w-full flex-wrap items-center justify-center gap-[var(--bh-space-xl-12)]">
        <InstallCommand />
        <Button asChild size="lg" variant="secondary">
          <a href="#button">Browse {componentCount} components</a>
        </Button>
      </div>
    </section>
  )
}

function InstallCommand() {
  const [manager, setManager] = React.useState<PackageManager>("npm")
  const [copied, setCopied] = React.useState(false)
  const command = installCommands.find((item) => item.id === manager)!.command

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await window.navigator.clipboard?.writeText(command)
      setCopied(true)
    } catch {
      // Clipboard can be blocked; the command stays selectable.
    }
  }

  return (
    <div className="flex h-[var(--bh-button-lg-height)] w-full max-w-[340px] items-center gap-[var(--bh-space-xs-4)] rounded-[var(--bh-control-default)] bg-[var(--bh-bg-muted)] px-[var(--bh-space-xs-4)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)] sm:w-auto sm:min-w-[300px]">
      <Menu>
        <MenuTrigger asChild>
          <Button variant="ghost" size="sm" aria-label={`Package manager: ${manager}`} className="shrink-0 gap-[var(--bh-space-xxs-2)] px-[var(--bh-space-md-8)]">
            {manager}
            <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent align="start" sideOffset={6} width="auto" aria-label="Package manager">
            <MenuRadioGroup value={manager} onValueChange={(value) => { const next = installCommands.find((item) => item.id === value); if (next) setManager(next.id) }}>
              {installCommands.map((item) => <MenuRadioItem key={item.id} value={item.id}>{item.id}</MenuRadioItem>)}
            </MenuRadioGroup>
          </MenuContent>
        </MenuPortal>
      </Menu>
      <Divider direction="vertical" decorative className="h-[var(--bh-space-4xl-20)] shrink-0" />
      <code dir="ltr" className="min-w-0 flex-1 truncate ps-[var(--bh-space-xs-4)] text-start font-[family-name:var(--bh-font-family-mono)] text-[14px] leading-[24px] text-[var(--bh-content-default)]">{command}</code>
      <Button variant="ghost" size="icon-sm" aria-label={copied ? "Command copied" : "Copy command"} onClick={copy}>
        {copied ? <CheckIcon aria-hidden="true" /> : <ContentCopyIcon aria-hidden="true" />}
      </Button>
      <span role="status" className="sr-only">{copied ? "Copied to clipboard" : ""}</span>
    </div>
  )
}

type StageState = { look: Look; beat: number }

function stageReducer(state: StageState): StageState {
  const axis = lookBeats[state.beat % lookBeats.length]
  return { look: nextLook(state.look, axis), beat: state.beat + 1 }
}

function useDocumentHidden() {
  return React.useSyncExternalStore(
    (onChange) => {
      document.addEventListener("visibilitychange", onChange)
      return () => document.removeEventListener("visibilitychange", onChange)
    },
    () => document.hidden
  )
}

/** Fields someone types into; a flip of direction or font mid-word would be jarring. */
function isTextEntry(target: EventTarget) {
  return target instanceof HTMLElement && target.matches("textarea, select, [contenteditable='true'], input:not([type='checkbox'], [type='radio'], [type='range'], [type='button'])")
}

function LivingStage() {
  const hidden = useDocumentHidden()
  // Reduced motion starts still; the play button is always there.
  const [userPaused, setUserPaused] = React.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [typing, setTyping] = React.useState(false)
  const [pressed, setPressed] = React.useState(false)
  const [view, setView] = React.useState<StageView>("cards")
  const [{ look }, tick] = React.useReducer(stageReducer, { look: initialLook, beat: 0 })

  // Keeps a steady beat, even under the pointer. It only holds while someone
  // types in a field or holds the pointer down, so a flip never lands mid-task.
  const playing = !userPaused && !typing && !pressed && !hidden

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(tick, LOOK_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [playing])

  const arabic = look.direction === "rtl"

  return (
    <section aria-label="Component showcase" className="mx-auto grid w-full max-w-[1440px] gap-[var(--bh-space-xl-12)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] md:px-[var(--bh-space-6xl-32)]">
      <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
        <SegmentedControl aria-label="Showcase size" density="compact" value={view} onValueChange={(value) => { if (value === "cards" || value === "components") setView(value) }}>
          <SegmentedControlItem value="cards">Cards</SegmentedControlItem>
          <SegmentedControlItem value="components">Components</SegmentedControlItem>
        </SegmentedControl>
        {/* Anything that changes on its own needs a way to stop it (WCAG 2.2.2); kept to one quiet icon. */}
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-[var(--bh-content-muted)]"
          aria-label={userPaused ? "Play the showcase" : "Pause the showcase"}
          aria-pressed={userPaused}
          onClick={() => setUserPaused((value) => !value)}
        >
          {userPaused ? <PlayArrowIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}
        </Button>
      </div>
      <div
        data-slot="home-stage"
        data-theme={lookBrands[look.brand].id}
        data-radius={lookRadii[look.radius].id}
        data-cycling={playing ? "true" : undefined}
        dir={look.direction}
        lang={arabic ? "ar" : "en"}
        className={cn("bh-home-stage relative min-w-0 rounded-[var(--bh-radius-6xl-28)] bg-[var(--bh-bg-muted)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-default)] md:p-[var(--bh-space-6xl-32)]", look.mode === "dark" && "dark")}
        style={lookFontStyle(look.font) as React.CSSProperties}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onFocus={(event) => setTyping(isTextEntry(event.target))}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setTyping(false) }}
      >
        <DirectionProvider dir={look.direction}>
          <LanguageProvider arabic={arabic}>
            {view === "cards" ? (
              <div className="columns-1 gap-[var(--bh-space-5xl-24)] md:columns-2 xl:columns-3">
                {stageWidgets.map((StageWidget, index) => (
                  <div key={index} className="mb-[var(--bh-space-5xl-24)] break-inside-avoid">
                    <StageWidget />
                  </div>
                ))}
              </div>
            ) : (
              <div className="columns-1 gap-[var(--bh-space-3xl-16)] sm:columns-2 lg:columns-3 xl:columns-4">
                {stageTiles.map((StageTile, index) => (
                  <div key={index} className="mb-[var(--bh-space-3xl-16)] break-inside-avoid">
                    <StageTile />
                  </div>
                ))}
              </div>
            )}
          </LanguageProvider>
        </DirectionProvider>
      </div>
    </section>
  )
}
