import * as React from "react"
import {
  CalendarMonth as CalendarMonthIcon,
  Description as DescriptionIcon,
  Folder as FolderIcon,
  Image as ImageIcon,
  Movie as MovieIcon,
  Videocam as VideocamIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WidgetCard, WidgetFooter, WidgetHeader } from "./shared"

const week = [
  { day: "Sun", date: 15, events: [{ time: "09:30", title: "Weekly planning", detail: "Product team · 30 min", tone: "purple" }, { time: "14:00", title: "Design critique", detail: "Design studio · 45 min", tone: "blue" }] },
  { day: "Mon", date: 16, events: [{ time: "10:00", title: "Customer interviews", detail: "Research team · 60 min", tone: "aqua" }] },
  { day: "Tue", date: 17, events: [{ time: "11:00", title: "Prototype walkthrough", detail: "Product team · 45 min", tone: "purple" }, { time: "15:00", title: "Engineering sync", detail: "Platform team · 30 min", tone: "blue" }] },
  { day: "Wed", date: 18, events: [{ time: "13:00", title: "Client kickoff", detail: "New client · 90 min", tone: "aqua" }] },
  { day: "Thu", date: 19, events: [{ time: "16:00", title: "Weekly wins", detail: "Everyone · 30 min", tone: "purple" }] },
]

export function AgendaWidget() {
  const [day, setDay] = React.useState(0)
  const [selected, setSelected] = React.useState<string | null>(null)
  return <WidgetCard label="Weekly agenda" tone="amber">
    <WidgetHeader icon={<CalendarMonthIcon aria-hidden="true" />} title="A good week ahead" subtitle="November 15–19, 2026" action={<Badge color="neutral" badgeStyle="outline">UTC+2</Badge>} />
    <div className="bh-widget__body">
      <div className="bh-widget-week" role="group" aria-label="Agenda day">{week.map((item, index) => <Button variant={day === index ? "secondary" : "ghost"} key={item.day} aria-label={`${item.day}, November ${item.date}`} aria-pressed={day === index} onClick={() => { setDay(index); setSelected(null) }}><span>{item.day}</span><strong>{item.date}</strong><i aria-hidden="true" /></Button>)}</div>
      <div className="bh-widget__row"><strong>{week[day].day}, November {week[day].date}</strong><span className="bh-widget__muted">{week[day].events.length} events</span></div>
      <ul className="bh-widget-agenda">{week[day].events.map((event) => <li key={event.title}><time>{event.time}</time><div data-tone={event.tone}><strong>{event.title}</strong><p className="bh-widget__muted">{event.detail}</p><Button size="md" variant="ghost" onClick={() => setSelected(selected === event.title ? null : event.title)} aria-expanded={selected === event.title}><VideocamIcon aria-hidden="true" />{selected === event.title ? "Hide details" : "Meeting details"}</Button>{selected === event.title && <p className="bh-widget__muted">Sample meeting · Bring your latest work and one question for the team.</p>}</div></li>)}</ul>
      <p className="bh-widget-agenda__note">Leave a little space between the busy bits.</p>
    </div>
  </WidgetCard>
}

const storage = [
  { label: "Images", size: 42, icon: ImageIcon, tone: "blue" },
  { label: "Videos", size: 28, icon: MovieIcon, tone: "purple" },
  { label: "Documents", size: 14, icon: DescriptionIcon, tone: "aqua" },
]
export function StorageWidget() {
  const [expanded, setExpanded] = React.useState(false)
  const details = React.useId()
  return <WidgetCard label="Workspace storage" tone="blue">
    <WidgetHeader icon={<FolderIcon aria-hidden="true" />} title="Everything in its place" subtitle="Atrib Labs workspace" action={<Badge color="neutral" badgeStyle="light">Team plan</Badge>} />
    <div className="bh-widget__body">
      <div className="bh-widget-storage__hero"><span className="bh-widget__label">Storage used</span><strong className="bh-widget__number">84<span className="bh-widget__number-unit"> / 120 GB</span></strong><span className="bh-widget__muted">Room for the next great idea.</span></div>
      <div className="bh-widget-storage__bar" role="img" aria-label="Storage: 42 GB images, 28 GB videos, 14 GB documents, 36 GB available">{storage.map((item) => <span data-tone={item.tone} key={item.label} style={{ width: `${item.size / 120 * 100}%` }} />)}</div>
      <ul className="bh-widget-storage__list">{storage.map((item) => <li key={item.label}><span className="bh-widget__icon" data-tone={item.tone}><item.icon aria-hidden="true" /></span><strong>{item.label}</strong><span>{item.size} GB</span></li>)}</ul>
      <div className="bh-widget__insight"><FolderIcon aria-hidden="true" /><p><strong>36 GB of breathing room</strong>You’re using 70% of your workspace storage.</p></div>
      <div id={details} hidden={!expanded} className="bh-widget__detail-list"><div className="bh-widget__row"><span>Largest folder</span><strong>Client projects · 18 GB</strong></div><div className="bh-widget__row"><span>Shared with</span><strong>8 teammates</strong></div><p className="bh-widget__muted">Sample workspace · Files are not connected.</p></div>
    </div>
    <WidgetFooter expanded={expanded} controls={details} onAction={() => setExpanded(!expanded)} action={expanded ? "Hide details" : "Storage details"}>84 GB used · 120 GB total</WidgetFooter>
  </WidgetCard>
}
