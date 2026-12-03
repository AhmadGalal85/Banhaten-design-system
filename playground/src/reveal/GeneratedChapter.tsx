import * as React from "react"
import { WandStars as WandStarsIcon } from "@nine-thirty-five/material-symbols-react/rounded"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"
import { Screen as ApproveLeaveRequest } from "../app/examples/screens/elements/approve-leave-request"
import { Screen as BoardDisplaySettings } from "../app/examples/screens/elements/board-display-settings"
import { Screen as ConnectYourCalendar } from "../app/examples/screens/elements/connect-your-calendar"
import { Screen as DeliverySlotPicker } from "../app/examples/screens/elements/delivery-slot-picker"
import { Screen as DocumentActionsMenu } from "../app/examples/screens/elements/document-actions-menu"
import { Screen as DocumentUpload } from "../app/examples/screens/elements/document-upload"
import { Screen as NotificationsPanel } from "../app/examples/screens/elements/notifications-panel"
import { Screen as OrderTrackingCard } from "../app/examples/screens/elements/order-tracking-card"
import { Screen as OverdueInvoice } from "../app/examples/screens/elements/overdue-invoice"
import { Screen as ProfileMenuStatus } from "../app/examples/screens/elements/profile-menu-status"
import { Screen as ShiftSwapRequest } from "../app/examples/screens/elements/shift-swap-request"
import { Screen as SignInSecurity } from "../app/examples/screens/elements/sign-in-security"
import { Screen as TeamGoals } from "../app/examples/screens/elements/team-goals"
import { Screen as TeamInvite } from "../app/examples/screens/elements/team-invite"
import { Screen as UpcomingCallCard } from "../app/examples/screens/elements/upcoming-call-card"
import { Screen as WeeklyGroceryBudget } from "../app/examples/screens/elements/weekly-grocery-budget"
import { Screen as DailyWaterGoal } from "../app/examples/screens/mobile/daily-water-goal"
import { Screen as PharmacyDeliveryTracker } from "../app/examples/screens/mobile/pharmacy-delivery-tracker"
import { Screen as VirtualTravelCard } from "../app/examples/screens/mobile/virtual-travel-card"
import { Chapter, Control, Scene, stageClass } from "../craft/kit"
import { PhotoStoryCard, TripCard } from "../landing/ShowcaseCards"
// The runtime is transitions.dev's own, unchanged (see vendor/LICENSE.txt).
import { generate, type GenerateOptions, type GenerateRun } from "./vendor/ui-generation.js"
import "./vendor/ui-generation.css"
import "./vendor/text-image-generation.css"

type Piece = { id: string; label: string; Screen: React.ComponentType }

/** One component at a time, with the agent log and the styles being written beside it. */
export const spotlightPieces: Piece[] = [
  { id: "shift-swap-request", label: "Shift swap", Screen: ShiftSwapRequest },
  { id: "order-tracking-card", label: "Order tracking", Screen: OrderTrackingCard },
  { id: "sign-in-security", label: "Sign-in security", Screen: SignInSecurity },
  { id: "team-goals", label: "Team goals", Screen: TeamGoals },
  { id: "approve-leave-request", label: "Leave request", Screen: ApproveLeaveRequest },
  { id: "notifications-panel", label: "Notifications", Screen: NotificationsPanel },
]

export const spotlightModes = [
  { id: "skeleton-texts", label: "With the agent log" },
  { id: "skeleton", label: "Wireframe only" },
] as const

/** A wall of results, generated one after another. */
export const wallPieces: Piece[] = [
  { id: "upcoming-call-card", label: "Upcoming call", Screen: UpcomingCallCard },
  { id: "weekly-grocery-budget", label: "Weekly grocery budget", Screen: WeeklyGroceryBudget },
  { id: "profile-menu-status", label: "Profile menu", Screen: ProfileMenuStatus },
  { id: "document-actions-menu", label: "Document actions", Screen: DocumentActionsMenu },
  { id: "delivery-slot-picker", label: "Delivery slot", Screen: DeliverySlotPicker },
  { id: "board-display-settings", label: "Board display", Screen: BoardDisplaySettings },
  { id: "team-invite", label: "Team invite", Screen: TeamInvite },
  { id: "overdue-invoice", label: "Overdue invoice", Screen: OverdueInvoice },
  { id: "document-upload", label: "Document upload", Screen: DocumentUpload },
  { id: "connect-your-calendar", label: "Connect your calendar", Screen: ConnectYourCalendar },
]

/** Whole phone screens, at their real size. */
export const phonePieces: Piece[] = [
  { id: "virtual-travel-card", label: "Travel card", Screen: VirtualTravelCard },
  { id: "pharmacy-delivery-tracker", label: "Pharmacy delivery", Screen: PharmacyDeliveryTracker },
  { id: "daily-water-goal", label: "Water goal", Screen: DailyWaterGoal },
]

/** Time between two cards of the wall, as the runtime's guide recommends. */
export const WALL_STAGGER_MS = 260

export const agentSteps = ["Reading the tokens", "Placing the components", "Checking the spacing", "Adding motion"]

/** Calls `onEnter` the first time the element is mostly on screen. */
function useFirstView(ref: React.RefObject<HTMLElement | null>, onEnter: () => void, threshold = 0.4) {
  const latest = React.useRef(onEnter)
  React.useEffect(() => { latest.current = onEnter })
  React.useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver !== "function") return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      latest.current()
    }, { threshold })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold])
}

/** The runtime reads an image's own pixels, so every image has to be decoded first. */
function imagesReady(targets: Element[]) {
  const images = targets.flatMap((target) => (target instanceof HTMLImageElement ? [target] : Array.from(target.querySelectorAll("img"))))
  return Promise.all(images.map((image) => (typeof image.decode === "function" ? image.decode().catch(() => undefined) : undefined)))
}

/** Runs the generation on the given elements once fonts and images are in; cancels the previous run. */
function useGenerator() {
  const runs = React.useRef<GenerateRun[]>([])
  const ticket = React.useRef(0)
  const cancel = React.useCallback(() => {
    ticket.current += 1
    for (const run of runs.current) run.cancel()
    runs.current = []
  }, [])
  React.useEffect(() => cancel, [cancel])
  return React.useCallback((targets: (Element | null | undefined)[], options: (index: number) => GenerateOptions) => {
    cancel()
    const mine = ticket.current
    const present = targets.filter((target): target is Element => Boolean(target))
    const fonts = document.fonts?.ready ?? Promise.resolve()
    void Promise.all([fonts, imagesReady(present)]).then(() => {
      // A newer run, or leaving the page, makes this one stale.
      if (mine !== ticket.current) return
      runs.current = present.map((target, index) => generate(target, options(index)))
    })
  }, [cancel])
}

function GenerateButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button variant="secondary" size="sm" className="ms-auto" onClick={onClick}>
      <WandStarsIcon aria-hidden="true" data-icon="inline-start" />
      {label}
    </Button>
  )
}

function Spotlight() {
  const [pieceId, setPieceId] = React.useState(spotlightPieces[0].id)
  const [mode, setMode] = React.useState<(typeof spotlightModes)[number]["id"]>("skeleton-texts")
  const piece = spotlightPieces.find((item) => item.id === pieceId) ?? spotlightPieces[0]
  const stage = React.useRef<HTMLDivElement>(null)
  const target = React.useRef<HTMLDivElement>(null)
  const run = useGenerator()
  const seen = React.useRef(false)

  const start = React.useCallback(() => {
    run([target.current?.firstElementChild], () => ({
      mode,
      duration: 3200,
      steps: agentSteps,
      done: `${piece.label} ready`,
      title: piece.label,
    }))
  }, [mode, piece.label, run])

  useFirstView(stage, () => { seen.current = true; start() })
  // A newly picked component or mode generates straight away.
  React.useEffect(() => { if (seen.current) start() }, [start])

  return (
    <Chapter
      id="generated"
      number="02"
      title="Generated by an agent"
      claim="The same parts, drawn the way an agent would build them: a dotted wireframe traced from the component's own structure, a log of every part it reaches, the styles being written, then the real UI behind a scan line."
      controls={
        <>
          <Control label="Component">
            <SegmentedControl aria-label="Component" density="compact" value={pieceId} onValueChange={(value) => { if (typeof value === "string" && value) setPieceId(value) }}>
              {spotlightPieces.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <Control label="Show">
            <SegmentedControl aria-label="Show" density="compact" value={mode} onValueChange={(value) => { const next = spotlightModes.find((item) => item.id === value); if (next) setMode(next.id) }}>
              {spotlightModes.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <GenerateButton label="Generate again" onClick={start} />
        </>
      }
      note="The effect is the open UI generation runtime from transitions.dev, used unchanged and coloured with Banhaten tokens. It reads the element on the page, so it works on any component without preparing anything."
    >
      <Scene ref={stage} brand="gray" mode="light" data-slot="reveal-spotlight" className={cn(stageClass, "grid min-h-[820px] place-items-center pb-[var(--bh-space-11xl-96)]")}>
        <div ref={target} key={piece.id}>
          <piece.Screen />
        </div>
      </Scene>
    </Chapter>
  )
}

function Wall() {
  const stage = React.useRef<HTMLDivElement>(null)
  const run = useGenerator()

  const start = React.useCallback(() => {
    const targets = Array.from(stage.current?.querySelectorAll<HTMLElement>("[data-reveal-piece] > *") ?? [])
    run(targets, (index) => ({ mode: "skeleton", delay: index * WALL_STAGGER_MS }))
  }, [run])

  useFirstView(stage, start, 0.15)

  return (
    <Chapter
      id="wall"
      number="03"
      title="A wall of results"
      claim="Ten cards and menus arriving one after another, the way a page of generated results would fill in. Each one is traced from its own shape, so no two drawings are the same."
      controls={<GenerateButton label="Generate all" onClick={start} />}
    >
      <Scene ref={stage} brand="gray" mode="light" data-slot="reveal-wall" className={cn(stageClass, "flex flex-wrap items-start justify-center gap-[var(--bh-space-7xl-40)] py-[var(--bh-space-9xl-64)]")}>
        {wallPieces.map((piece) => (
          <div key={piece.id} data-reveal-piece={piece.id}>
            <piece.Screen />
          </div>
        ))}
      </Scene>
    </Chapter>
  )
}

function Phone() {
  const [pieceId, setPieceId] = React.useState(phonePieces[0].id)
  const piece = phonePieces.find((item) => item.id === pieceId) ?? phonePieces[0]
  const stage = React.useRef<HTMLDivElement>(null)
  const target = React.useRef<HTMLDivElement>(null)
  const run = useGenerator()
  const seen = React.useRef(false)

  const start = React.useCallback(() => {
    run([target.current?.firstElementChild], () => ({
      mode: "skeleton-texts",
      duration: 3600,
      maxParts: 90,
      steps: ["Reading the screen", "Laying out the sections", "Placing the components", "Adding motion"],
      done: `${piece.label} screen ready`,
      title: piece.label,
    }))
  }, [piece.label, run])

  useFirstView(stage, () => { seen.current = true; start() }, 0.25)
  React.useEffect(() => { if (seen.current) start() }, [start])

  return (
    <Chapter
      id="screen"
      number="04"
      title="A whole screen"
      claim="Not only single cards: a full phone screen built from the same components, traced part by part and handed over in one pass."
      controls={
        <>
          <Control label="Screen">
            <SegmentedControl aria-label="Screen" density="compact" value={pieceId} onValueChange={(value) => { if (typeof value === "string" && value) setPieceId(value) }}>
              {phonePieces.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <GenerateButton label="Generate again" onClick={start} />
        </>
      }
    >
      <Scene ref={stage} brand="gray" mode="light" data-slot="reveal-screen" className={cn(stageClass, "grid place-items-center py-[var(--bh-space-9xl-64)] pb-[var(--bh-space-11xl-96)]")}>
        {/* The phone screens fill a 402 × 874 frame, as on the Examples page. */}
        <div ref={target} key={piece.id} className="flex h-[874px] w-[402px]">
          <piece.Screen />
        </div>
      </Scene>
    </Chapter>
  )
}

function Photos() {
  const stage = React.useRef<HTMLDivElement>(null)
  const run = useGenerator()

  const start = React.useCallback(() => {
    const targets = Array.from(stage.current?.querySelectorAll<HTMLElement>("[data-reveal-photo] > *") ?? [])
    run(targets, (index) => ({ variant: "auto", duration: 3400, delay: index * 500 }))
  }, [run])

  useFirstView(stage, start)

  return (
    <Chapter
      id="photos"
      number="05"
      title="Photos, from their own pixels"
      claim="Cards with pictures get a different drawing: the photo is sketched from its tones, screened into dots in its own colours, then shown, while the text is written line by line."
      controls={<GenerateButton label="Develop again" onClick={start} />}
    >
      <Scene ref={stage} brand="gray" mode="light" data-slot="reveal-photos" className={cn(stageClass, "flex flex-wrap items-start justify-center gap-[var(--bh-space-7xl-40)] py-[var(--bh-space-9xl-64)]")}>
        <div data-reveal-photo="story" className="w-[360px]"><PhotoStoryCard /></div>
        <div data-reveal-photo="trip" className="w-[360px]"><TripCard /></div>
      </Scene>
    </Chapter>
  )
}

function Headline() {
  const stage = React.useRef<HTMLDivElement>(null)
  const title = React.useRef<HTMLParagraphElement>(null)
  const caption = React.useRef<HTMLParagraphElement>(null)
  const run = useGenerator()

  const start = React.useCallback(() => {
    run([title.current, caption.current], (index) => (index === 0
      ? { variant: "text", duration: 3000 }
      : { variant: "small-text", delay: 900 }))
  }, [run])

  useFirstView(stage, start)

  return (
    <Chapter
      id="headline"
      number="06"
      title="A headline, letter by letter"
      claim="For a cover or the first second of a video: every letter is traced along its real outline in dots, then inked in."
      controls={<GenerateButton label="Write it again" onClick={start} />}
    >
      <Scene ref={stage} brand="gray" mode="light" data-slot="reveal-headline" className={cn(stageClass, "grid min-h-[360px] place-items-center text-center")}>
        <div className="grid max-w-[760px] gap-[var(--bh-space-3xl-16)]">
          <p ref={title} className="bh-generated__headline text-balance text-[var(--bh-content-default)]">Built from tokens, not pictures.</p>
          <p ref={caption} className="bh-text-body-lg-regular text-[var(--bh-content-muted)]">Banhaten · a design system for Arabic and English</p>
        </div>
      </Scene>
    </Chapter>
  )
}

export function GeneratedChapters() {
  return (
    <>
      <Spotlight />
      <Wall />
      <Phone />
      <Photos />
      <Headline />
    </>
  )
}
