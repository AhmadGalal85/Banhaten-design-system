import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Calendar } from "@/components/ui/date-picker"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { ToggleField } from "@/components/ui/toggle"
import { useEffect, useState } from "react"
import {
  ArrowBackIcon,
  PauseIcon,
  PlayArrowIcon,
  ReplayIcon,
} from "@/components/ui/icons"
import { useDocumentMode } from "@/app/app-mode"
import { portraits } from "@/landing/portraits"
import "./split.css"

const names = ["Maya", "Omar", "Lina", "Sam", "Noor"]
const tips = [0, 10, 15, 20]
const money = (amount: number) => "$" + amount.toFixed(2)
const avatar = (i: number, size: "xs" | "sm" = "xs") => (
  <Avatar key={i} size={size}>
    <AvatarImage src={portraits[i]} alt="" />
    <AvatarFallback>{names[i][0]}</AvatarFallback>
  </Avatar>
)

export default function SplitPage() {
  useDocumentMode("light", "ltr", "green", "default", "geist-sans", "noto-sans-arabic")
  const [playing, play] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [step, seek] = useState(0)
  const [manual, edit] = useState<{ guests: number[], tip: number, paid: number }>()
  const [remind, toggle] = useState(true)
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => seek(s => (s + 1) % 12), 1000)
    return () => clearInterval(timer)
  }, [playing])
  const state = manual ?? {
    guests: step < 2 ? [0,1,2] : step === 2 ? [0,1,2,3,4] : [0,1,2,3],
    tip: step < 3 ? 10 : step === 3 ? 15 : 20,
    paid: Math.max(0, Math.min(step - 4, 4)),
  }
  const { guests, tip, paid } = state
  const total = 80 + .8 * tip
  const share = total / guests.length
  const done = paid === guests.length
  function change(next: Partial<typeof state>) {
    play(false)
    edit({ ...state, paid: 0, ...next })
  }
  function restart() {
    edit(undefined)
    pick(undefined)
    seek(0)
    play(true)
  }
  const [picked, pick] = useState<Date>()
  const date = picked ?? new Date(2026, 10, 11 + Math.min(step, 4))
  const day = String(date.getDate()).padStart(2, "0")
  return <main className="split-demo bh-text-body-sm-medium" dir="ltr" lang="en">
    <header>
      <Button variant="outline" size="icon" aria-label="Back to showcase" onClick={() => { location.hash = "showcase-all" }}><ArrowBackIcon /></Button>
      Dinner club
      <Button variant="outline" size="icon" aria-label="Replay" onClick={restart}><ReplayIcon /></Button>
      <Button variant="outline" size="icon" aria-label={playing ? "Pause" : "Play"} onClick={() => { edit(undefined); play(!playing) }}>
        {playing ? <PauseIcon /> : <PlayArrowIcon />}
      </Button>
    </header>
    <div className="split-grid">
      <CardSurface className="split-calendar">
        <Calendar className="[--bh-date-surface-width-calendar:100%]" value={date} today={new Date(2026,10,11)}
          onSelect={next => { play(false); pick(next) }} />
        <aside>Table for {guests.length} · {date.toLocaleDateString("en-US", { month:"short", day:"numeric" })}, 7 PM</aside>
      </CardSurface>
      <CardSurface className="split-list">
        <strong>Who’s in?</strong>
        {names.map((name,i) => {
          const on = guests.includes(i)
          return <label key={name}>
            {avatar(i, "sm")}{name}
            <Checkbox checked={on} disabled={on && guests.length === 1}
              onCheckedChange={() => change({guests:on ? guests.filter(g => g !== i) : [...guests,i].sort()})} />
          </label>
        })}
      </CardSurface>
      <CardSurface>
        <strong>{done ? "All settled" : "Request from " + names[guests[paid]]}</strong>
        <aside>Olive Kitchen <b>{money(total)}</b></aside>
        <Button onClick={() => done ? change({paid:0}) : change({paid:paid+1})}>
          {done ? "Split again" : "Mark " + money(share) + " paid"}
        </Button>
      </CardSurface>
      <CardSurface className="split-dark split-progress">
        <div style={{background:"conic-gradient(var(--bh-bg-accent-lime-subtle) "+paid/guests.length*360+"deg,var(--bh-content-muted) 0)"}}>
          <b>{paid}/{guests.length}</b>
        </div>
        Payments
      </CardSurface>
      <CardSurface className="split-dark">
        <strong>{avatar(0)} Maya <small className="bh-text-body-sm-regular">Voice note</small></strong>
        <div className="split-wave">
          {Array.from({length:39},(_,i) => <i key={i} style={{height:10+75*Math.sin(i*8.3)**4+"%",background:i<step*4?"var(--bh-bg-accent-lime-subtle)":"var(--bh-content-muted)"}} />)}
        </div>
      </CardSurface>
      <CardSurface>
        <small className="bh-text-body-sm-regular">Collected</small><em className="bh-text-heading-xl-medium tabular-nums not-italic">{money(share*paid)}</em>
        <div className="split-bars">{guests.map((g,i) => <i key={g} style={{height:i<paid?"100%":"20%"}} />)}</div>
      </CardSurface>
      <CardSurface className="split-share">
        <small className="bh-text-body-sm-regular">Per person</small><em className="bh-text-heading-xl-medium tabular-nums not-italic" key={share}>{money(share)}</em>
        <AvatarGroup>{guests.map(i => avatar(i, "sm"))}</AvatarGroup>
      </CardSurface>
      <CardSurface className="split-chat">
        <aside>{avatar(1)} Dinner at Olive?</aside>
        <aside>Table booked for {guests.length}!</aside>
        <aside>{avatar(0)}{done ? "All paid. Thanks!" : paid ? "Just sent my share." : "See you at seven!"}</aside>
      </CardSurface>
      <CardSurface>
        <strong>Tip <b>{money(.8*tip)}</b></strong>
        <SegmentedControl density="compact" aria-label="Tip" value={String(tip)}
          onValueChange={v => { if (typeof v === "string" && v) change({tip:Number(v)}) }}>
          {tips.map(t => <SegmentedControlItem className="flex-1" key={t} value={String(t)}>{t}%</SegmentedControlItem>)}
        </SegmentedControl>
        <Progress size="sm" labelPosition="none" max={20} value={tip} aria-label="Tip percentage"/>
      </CardSurface>
      <CardSurface>
        <ToggleField controlPosition="end" label="Reminders" checked={remind} onCheckedChange={toggle}
          description={remind ? "One hour before dinner" : "Notifications off"} />
      </CardSurface>
      <CardSurface className="split-code"><small className="bh-text-body-sm-regular">Booking code</small><div>{"4817".concat(day).split("").map((n,i) => <b key={i}>{n}</b>)}</div></CardSurface>
      <CardSurface><strong>Outstanding <b>{money(total-share*paid)}</b></strong>
        <Progress size="sm" labelPosition="none" aria-label="Payments received" value={paid} max={guests.length}/>
      </CardSurface>
      <CardSurface className="split-total"><small className="bh-text-body-sm-regular">Receipt · incl. tip</small><em className="bh-text-heading-xl-medium tabular-nums not-italic">{money(total)}</em></CardSurface>
    </div>
  </main>
}


