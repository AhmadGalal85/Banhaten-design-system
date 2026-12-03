import * as React from "react"
import {
  Add as AddIcon,
  Check as CheckIcon,
  Event as EventIcon,
  Remove as RemoveIcon,
  Search as SearchIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChatBubble } from "@/components/ui/chat-bubble"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import { InputOTP } from "@/components/ui/input-otp"
import { MenuItemText, MenuItemTitle, MenuPreview, MenuRadioGroup, MenuRadioItem } from "@/components/ui/menu"
import { Progress } from "@/components/ui/progress"
import { RadioCard } from "@/components/ui/radio-card"
import { RollingCount } from "@/components/ui/rolling-count"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Tag } from "@/components/ui/tag"
import { ToggleField } from "@/components/ui/toggle"
import { castPortrait } from "../lib/portraits"
import { Caption, loop, typed, useStep } from "./kit"

/** One story for the whole wall: booking Friday's five-a-side at the youth club and splitting the pitch. */
export const PITCH_TOTAL = 720
const squad = ["Malek", "Laila", "Wesam", "Salma", "Seif"] as const
const noop = () => {}

const today = new Date(2026, 11, 2)
const kickOffs = [new Date(2026, 11, 4), new Date(2026, 11, 11), new Date(2026, 11, 18), new Date(2026, 11, 11)]
const dayLabel = new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short" })

function CalendarTile() {
  const date = loop(kickOffs, useStep(2600, 400))
  return (
    <>
      <Calendar
        className="[--bh-date-surface-width-calendar:100%]"
        displayMonth={today}
        onSelect={noop}
        today={today}
        value={date}
      />
      <span className="flex items-center gap-[var(--bh-space-md-8)] bh-text-body-xs-medium text-[var(--bh-content-default)]">
        <EventIcon aria-hidden="true" className="size-[16px] text-[var(--bh-content-subtle)]" />
        Kick-off {dayLabel.format(date)}, 8:00 PM
      </span>
    </>
  )
}

const views = ["pitch", "players", "chat"] as const

function ViewsTile() {
  const view = loop(views, useStep(2100, 900))
  return (
    <SegmentedControl aria-label="Match view" className="self-center" onValueChange={noop} value={view}>
      <SegmentedControlItem value="pitch">Pitch</SegmentedControlItem>
      <SegmentedControlItem value="players">Players</SegmentedControlItem>
      <SegmentedControlItem value="chat">Chat</SegmentedControlItem>
    </SegmentedControl>
  )
}

const headcounts = [8, 9, 10, 9] as const

function ShareTile() {
  const players = loop(headcounts, useStep(2400, 200))
  return (
    <div className="flex flex-col items-center gap-[var(--bh-space-xs-4)]">
      <Caption>Your share</Caption>
      <div className="flex w-full items-center justify-between">
        <Button aria-label="One player fewer" size="icon-sm" variant="secondary"><RemoveIcon aria-hidden="true" /></Button>
        <span className="flex items-baseline gap-[var(--bh-space-xs-4)] bh-text-heading-lg-semibold text-[var(--bh-content-default)]">
          <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">EGP</span>
          <RollingCount value={String(PITCH_TOTAL / players)} />
        </span>
        <Button aria-label="One player more" size="icon-sm" variant="secondary"><AddIcon aria-hidden="true" /></Button>
      </div>
      <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
        Split {players} ways · EGP {PITCH_TOTAL} for the pitch
      </span>
    </div>
  )
}

function SearchTile() {
  const value = typed("Banha Youth Club", useStep(110, 600), 22)
  return (
    <Input
      aria-label="Search pitches"
      className="w-full"
      leadingIcon={<SearchIcon aria-hidden="true" />}
      onChange={noop}
      placeholder="Search pitches"
      size="md"
      value={value}
    />
  )
}

function CodeTile() {
  const step = useStep(420, 1200) % 12
  return (
    <InputOTP
      aria-label="Code from the club"
      groupSize={4}
      length={4}
      message="We sent a code to the captain"
      onValueChange={noop}
      readOnly
      value={"4817".slice(0, Math.min(step, 4))}
    />
  )
}

function PayTile() {
  const phase = useStep(1300, 300) % 5
  return (
    <Button className="w-full" size="lg">
      {phase < 2 ? "Pay EGP 80" : phase === 2 ? (
        <><Spinner aria-hidden="true" data-icon="inline-start" />Paying</>
      ) : (
        <><CheckIcon aria-hidden="true" data-icon="inline-start" />Paid</>
      )}
    </Button>
  )
}

const turnout = [2, 3, 4, 5, 4, 3] as const

function WhoTile() {
  const count = loop(turnout, useStep(1500, 500))
  return (
    <>
      <div className="flex flex-col">
        <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">Who’s in?</span>
        <Caption className="bh-text-body-xs-regular">{count} of {squad.length} said yes</Caption>
      </div>
      <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-md-8)] p-0">
        {squad.map((name, index) => (
          <li key={name} className="flex items-center gap-[var(--bh-space-md-8)]">
            <Avatar size="sm"><AvatarImage alt="" src={castPortrait(name)} /></Avatar>
            <span className="flex-1 bh-text-body-sm-regular text-[var(--bh-content-default)]">{name}</span>
            <Checkbox aria-label={`${name} is in`} checked={index < count} onCheckedChange={noop} />
          </li>
        ))}
      </ul>
    </>
  )
}

function UploadTile() {
  const value = Math.min(100, (useStep(260, 800) % 34) * 4)
  return (
    <>
      <div className="flex items-baseline justify-between gap-[var(--bh-space-md-8)]">
        <span className="truncate bh-text-body-sm-medium text-[var(--bh-content-default)]">pitch-receipt.pdf</span>
        <span className="bh-text-body-xs-regular tabular-nums text-[var(--bh-content-subtle)]">
          {value === 100 ? "Uploaded" : `${value}%`}
        </span>
      </div>
      <Progress aria-label="Receipt upload" labelPosition="none" size="sm" tone={value === 100 ? "green" : "default"} value={value} />
    </>
  )
}

function SquadTile() {
  return (
    <div className="flex items-center gap-[var(--bh-space-xl-12)]">
      <AvatarGroup>
        {squad.slice(0, 4).map((name) => (
          <Avatar key={name} size="sm"><AvatarImage alt={name} src={castPortrait(name)} /></Avatar>
        ))}
      </AvatarGroup>
      <div className="flex min-w-0 flex-col">
        <span className="truncate bh-text-body-sm-semibold text-[var(--bh-content-default)]">Friday five-a-side</span>
        <Caption className="bh-text-body-xs-regular">Every week, 8 PM</Caption>
      </div>
    </div>
  )
}

const thread = [
  { from: "received", text: "Who’s bringing the ball?" },
  { from: "sent", text: "I am. Bibs too." },
  { from: "received", text: "Then you pick first." },
] as const

function ChatTile() {
  const count = loop([1, 2, 3, 3, 3], useStep(1400, 700))
  return (
    <div className="flex h-[148px] flex-col justify-end gap-[var(--bh-space-md-8)]">
      {thread.slice(0, count).map((message) => (
        <div key={message.text} className={message.from === "sent" ? "bh-wall__bubble flex justify-end" : "bh-wall__bubble flex"}>
          <ChatBubble variant={message.from}>{message.text}</ChatBubble>
        </div>
      ))}
    </div>
  )
}

function ComposeTile() {
  const value = typed("On my way, ten minutes", useStep(95, 1500), 24)
  return (
    <div className="flex items-center gap-[var(--bh-space-md-8)]">
      <Input aria-label="Message" className="min-w-0 flex-1" onChange={noop} placeholder="Message the squad" size="md" value={value} />
      <Button aria-label="Send" size="icon-md"><SendIcon aria-hidden="true" /></Button>
    </div>
  )
}

const splits = [
  { value: "evenly", label: "Evenly" },
  { value: "minutes", label: "By minutes played" },
  { value: "loser", label: "Losing side pays" },
  { value: "custom", label: "Custom" },
] as const

function SplitTile() {
  const split = loop(splits, useStep(1900, 1100))
  return (
    <>
      <Caption>Split by</Caption>
      <MenuPreview aria-label="Split by" className="w-full">
        <MenuRadioGroup value={split.value}>
          {splits.map((item) => (
            <MenuRadioItem key={item.value} value={item.value}>
              <MenuItemText><MenuItemTitle>{item.label}</MenuItemTitle></MenuItemText>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuPreview>
    </>
  )
}

/** Seconds as m:ss. */
export function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

function HoldTile() {
  const left = 899 - (useStep(1000) % 900)
  return (
    <div className="flex flex-col items-center gap-[var(--bh-space-xs-4)]">
      <Caption>Pitch 2 held for</Caption>
      <RollingCount className="bh-text-heading-lg-semibold text-[var(--bh-content-default)]" value={clock(left)} />
    </div>
  )
}

function ConfirmedTile() {
  const confirmed = loop([6, 7, 8, 9, 10, 10], useStep(1700, 900))
  return (
    <div className="flex flex-col items-center gap-[var(--bh-space-xs-4)]">
      <RollingCount className="bh-text-heading-lg-semibold" value={`${confirmed}/10`} />
      <span className="bh-text-body-xs-medium opacity-80">{confirmed === 10 ? "Full squad" : "Confirmed"}</span>
    </div>
  )
}

function CollectedTile() {
  const paid = loop([5, 6, 7, 8, 9], useStep(2200, 1300))
  return (
    <div className="flex flex-col gap-[var(--bh-space-md-8)]">
      <Caption>Collected so far</Caption>
      <span className="flex items-baseline gap-[var(--bh-space-xs-4)] bh-text-heading-sm-semibold text-[var(--bh-content-default)]">
        <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">EGP</span>
        <RollingCount value={String(paid * 80)} />
      </span>
      <Badge badgeStyle="light" className="self-start" color="green" size="sm">{`${paid} of 9 paid`}</Badge>
    </div>
  )
}

const positions = ["Keeper", "Defence", "Midfield", "Striker"] as const

function PositionsTile() {
  const picked = useStep(1600, 400) % positions.length
  return (
    <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
      {positions.map((position, index) => (
        <Tag key={position} size="md" state={index === picked ? "active" : "default"}>{position}</Tag>
      ))}
    </div>
  )
}

function LengthTile() {
  const minutes = loop([60, 70, 80, 90, 80, 70], useStep(1500, 1000))
  return (
    <>
      <div className="flex items-baseline justify-between">
        <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">Match length</span>
        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]"><RollingCount value={String(minutes)} /> min</span>
      </div>
      <Slider aria-label="Match length" className="[--bh-slider-width:100%]" max={120} min={30} onValueChange={noop} step={10} value={[minutes]} />
    </>
  )
}

const questions = [
  { id: "rain", question: "What if it rains?", answer: "The club moves you indoors or to next week." },
  { id: "bibs", question: "Do we get bibs?", answer: "Two sets come with every booking." },
] as const

function QuestionsTile() {
  const open = loop(questions, useStep(2800, 1600))
  return (
    <div className="h-[212px] overflow-hidden">
      <Accordion collapsible onValueChange={noop} type="single" value={open.id}>
        {questions.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

function RemindersTile() {
  const step = useStep(1250, 600) % 4
  return (
    <>
      <ToggleField checked={step !== 0} className="w-full" controlPosition="end" description="The evening before" label="Remind the squad" onCheckedChange={noop} size="md" />
      <ToggleField checked={step >= 2} className="w-full" controlPosition="end" description="When the pitch is booked" label="Collect shares" onCheckedChange={noop} size="md" />
    </>
  )
}

const pitches = [
  { id: "five", label: "Five-a-side", description: "EGP 720 an hour" },
  { id: "seven", label: "Seven-a-side", description: "EGP 960 an hour" },
] as const

function PitchTile() {
  const picked = loop(pitches, useStep(2300, 1400))
  return (
    <div className="flex flex-col gap-[var(--bh-space-md-8)]">
      {pitches.map((pitch) => (
        <RadioCard
          key={pitch.id}
          checked={pitch.id === picked.id}
          className="w-full"
          description={pitch.description}
          inputProps={{ name: "wall-pitch", onChange: noop, value: pitch.id }}
          label={pitch.label}
          type="radio-label"
        />
      ))}
    </div>
  )
}

function PlayersTile() {
  const players = loop(headcounts, useStep(2400, 200))
  return (
    <Input className="w-full" kind="quantity" label="Players" max={14} min={6} onChange={noop} quantityLabel="Players" step={1} value={String(players)} />
  )
}

function BookedTile() {
  const booked = useStep(2000, 500) % 3 !== 0
  return booked
    ? <Alert status="success" title="Pitch 2 is yours for Friday" />
    : <Alert status="info" title="Asking the club for pitch 2" />
}

export type WallTile = { id: string; label: string; tone?: "brand"; render: () => React.ReactNode }

/** The wall, column by column. Every tile is a live Banhaten component fed by its own step counter. */
export const wallColumns: WallTile[][] = [
  [
    { id: "calendar", label: "Kick-off date", render: () => <CalendarTile /> },
    { id: "views", label: "Match view", render: () => <ViewsTile /> },
    { id: "share", label: "Your share", render: () => <ShareTile /> },
    { id: "search", label: "Search pitches", render: () => <SearchTile /> },
  ],
  [
    { id: "pay", label: "Pay your share", render: () => <PayTile /> },
    { id: "who", label: "Who is in", render: () => <WhoTile /> },
    { id: "upload", label: "Receipt upload", render: () => <UploadTile /> },
    { id: "squad", label: "The squad", render: () => <SquadTile /> },
    { id: "code", label: "Club code", render: () => <CodeTile /> },
  ],
  [
    { id: "chat", label: "Squad chat", render: () => <ChatTile /> },
    { id: "compose", label: "Write a message", render: () => <ComposeTile /> },
    { id: "split", label: "Split by", render: () => <SplitTile /> },
    { id: "hold", label: "Pitch hold timer", render: () => <HoldTile /> },
  ],
  [
    { id: "confirmed", label: "Players confirmed", tone: "brand", render: () => <ConfirmedTile /> },
    { id: "collected", label: "Collected so far", render: () => <CollectedTile /> },
    { id: "positions", label: "Positions", render: () => <PositionsTile /> },
    { id: "length", label: "Match length", render: () => <LengthTile /> },
    { id: "questions", label: "Questions", render: () => <QuestionsTile /> },
  ],
  [
    { id: "reminders", label: "Reminders", render: () => <RemindersTile /> },
    { id: "pitch", label: "Pitch size", render: () => <PitchTile /> },
    { id: "players", label: "Players", render: () => <PlayersTile /> },
    { id: "booked", label: "Booking status", render: () => <BookedTile /> },
  ],
]

export const wallTileCount = wallColumns.reduce((sum, column) => sum + column.length, 0)
