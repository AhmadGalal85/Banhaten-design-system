import * as React from "react"
import {
  Air as AirIcon,
  ArrowForward as ArrowForwardIcon,
  Check as CheckIcon,
  Flight as FlightIcon,
  LightMode as LightModeIcon,
  LocationOn as LocationOnIcon,
  Notifications as NotificationsIcon,
  PartlyCloudyDay as PartlyCloudyDayIcon,
  Schedule as ScheduleIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { WidgetCard, WidgetSwitch } from "./shared"
import artMoon from "../../../../../registry/assets/images/art-02.jpg"
import artCity from "../../../../../registry/assets/images/art-04.jpg"
import flower from "../../../../../registry/assets/images/nature-01.jpg"
import bloom from "../../../../../registry/assets/images/nature-03.jpg"
import { castPortrait } from "../../../lib/portraits"
import "./everyday.css"

function EverydayHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return <header className="bh-everyday__header"><h2>{title}</h2>{children}</header>
}

export function FlightWidget() {
  const [details, setDetails] = React.useState(false)
  const id = React.useId()
  return <WidgetCard label="Flight itinerary" tone="aqua">
    <EverydayHeader title="Your next flight"><Badge color="neutral" badgeStyle="outline">On time</Badge></EverydayHeader>
    <div className="bh-widget__body">
      <div className="bh-everyday__route"><div><strong>CAI</strong><span>Cairo</span></div><FlightIcon aria-hidden="true" /><div><strong>ASW</strong><span>Aswan</span></div></div>
      <div className="bh-everyday__flight-rule"><span>NONSTOP</span><span>1h 25m</span></div>
      <div className="bh-everyday__times"><div><strong>09:40</strong><span>Departure · EET</span></div><div><strong>11:05</strong><span>Arrival · EET</span></div></div>
      <div className="bh-everyday__bottom"><span className="bh-widget__muted">Nov 26 · BH 204 · Sample flight</span><Button size="md" variant="ghost" aria-expanded={details} aria-controls={id} onClick={() => setDetails(!details)}>{details ? "Hide details" : "Flight details"}<ArrowForwardIcon aria-hidden="true" /></Button></div>
      {details && <dl id={id} className="bh-everyday__details"><div><dt>Terminal</dt><dd>2</dd></div><div><dt>Gate</dt><dd>D12</dd></div><div><dt>Seat</dt><dd>14A</dd></div><div><dt>Boarding</dt><dd>09:00 EET</dd></div></dl>}
    </div>
  </WidgetCard>
}

const forecast = [
  { day: "Now", high: 19, low: 14, clear: false }, { day: "Mon", high: 21, low: 15, clear: true },
  { day: "Tue", high: 20, low: 14, clear: false }, { day: "Wed", high: 22, low: 16, clear: true }, { day: "Thu", high: 23, low: 16, clear: true },
]

export function WeatherWidget() {
  const [unit, setUnit] = React.useState("°C")
  const temperature = (value: number) => `${unit === "°C" ? value : Math.round(value * 9 / 5 + 32)}°`
  return <WidgetCard label="Local weather" tone="aqua">
    <EverydayHeader title="Banha"><WidgetSwitch label="Temperature unit" options={["°C", "°F"]} value={unit} onChange={setUnit} /></EverydayHeader>
    <div className="bh-widget__body">
      <div className="bh-everyday__weather"><div><strong className="bh-widget__number" aria-label={`Current temperature ${temperature(19)}${unit.slice(1)}`}>{temperature(19)}</strong><p className="bh-widget__muted">A little sun and a light breeze.</p></div><PartlyCloudyDayIcon aria-label="Partly cloudy" /></div>
      <div className="bh-everyday__bottom"><span>Partly cloudy</span><span className="bh-widget__muted"><AirIcon aria-hidden="true" />12 km/h</span></div>
      <ul className="bh-everyday__forecast" aria-label={`Five-day forecast in ${unit === "°C" ? "Celsius" : "Fahrenheit"}`}>
        {forecast.map(({ day, high, low, clear }) => <li key={day}><span>{day}</span>{clear ? <LightModeIcon aria-label="Sunny" /> : <PartlyCloudyDayIcon aria-label="Partly cloudy" />}<strong>{temperature(high)}</strong><span>{temperature(low)}</span></li>)}
      </ul>
      <p className="bh-widget__muted">Sample forecast</p>
    </div>
  </WidgetCard>
}

export function QuickNoteWidget() {
  const [note, setNote] = React.useState("Book Thursday’s train to Cairo.")
  const [saved, setSaved] = React.useState(note)
  const [notice, setNotice] = React.useState("")
  return <WidgetCard label="Quick note" tone="neutral">
    <EverydayHeader title="Quick note"><Badge color="neutral" badgeStyle="outline">Personal</Badge></EverydayHeader>
    <div className="bh-widget__body">
      <Textarea hasLabel={false} aria-label="Your quick note" className="bh-everyday__note" textareaClassName="bh-everyday__note-text" rows={4} maxLength={500} value={note} onChange={(event) => { setNote(event.target.value); setNotice("") }} />
      <div className="bh-everyday__bottom"><span className="bh-widget__muted">{note.length}/500 · {note !== saved ? "Unsaved changes" : "This preview"}</span><Button size="md" variant="outline" disabled={note === saved || !note.trim()} onClick={() => { setSaved(note); setNotice("Note saved for this preview.") }}><CheckIcon aria-hidden="true" />Save note</Button></div>
      {notice && <p className="bh-widget__muted" role="status">{notice}</p>}
    </div>
  </WidgetCard>
}

const inspirations = [
  { image: artMoon, title: "Moonlit architecture", type: "Art · 02" },
  { image: flower, title: "Soft light", type: "Nature · 01" },
  { image: artCity, title: "Warm geometry", type: "Art · 04" },
  { image: bloom, title: "After the rain", type: "Nature · 03" },
]

export function MoodBoardWidget() {
  const [selected, setSelected] = React.useState<number | null>(null)
  const id = React.useId()
  return <WidgetCard label="Mood board" tone="neutral">
    <EverydayHeader title="Collected inspiration"><span className="bh-widget__muted">4 references</span></EverydayHeader>
    <div className="bh-widget__body">
      <div className="bh-everyday__collage">{inspirations.map((item, index) => <Button key={item.title} className="bh-everyday__image-button" variant="ghost" aria-label={`Preview ${item.title}`} aria-expanded={selected === index} aria-controls={id} onClick={() => setSelected(selected === index ? null : index)}><img src={item.image} alt={item.title} loading="lazy" /></Button>)}</div>
      {selected !== null && <figure id={id} className="bh-everyday__selected"><img src={inspirations[selected].image} alt={inspirations[selected].title} /><figcaption><strong>{inspirations[selected].title}</strong><span className="bh-widget__muted">{inspirations[selected].type}</span><Button size="md" variant="ghost" onClick={() => setSelected(null)}>Close preview</Button></figcaption></figure>}
      <div><strong>Texture, light & a sense of place.</strong><p className="bh-widget__muted">From the Banhaten image library</p></div>
    </div>
  </WidgetCard>
}

export function UpNextWidget() {
  const [reminder, setReminder] = React.useState(false)
  const [details, setDetails] = React.useState(false)
  const id = React.useId()
  return <WidgetCard label="Upcoming event" tone="purple">
    <EverydayHeader title="Up next"><ScheduleIcon className="bh-everyday__small-icon" aria-hidden="true" /></EverydayHeader>
    <div className="bh-widget__body">
      <div className="bh-everyday__event-time"><strong className="bh-widget__number">7:30</strong><span>PM</span></div>
      <div className="bh-everyday__event-copy"><h3>Birthday dinner</h3><p className="bh-widget__muted">Nov 19 · 2 hours · With Salma</p></div>
      <div className="bh-everyday__bottom"><div className="bh-everyday__guest"><Avatar size="lg"><AvatarImage src={castPortrait("Salma Nabil")} alt="Salma" /><AvatarFallback>SN</AvatarFallback></Avatar><span className="bh-widget__muted">You + Salma</span></div><Button size="md" variant="outline" aria-pressed={reminder} onClick={() => setReminder(!reminder)}>{reminder ? <CheckIcon aria-hidden="true" /> : <NotificationsIcon aria-hidden="true" />}{reminder ? "Reminder on" : "Remind me"}</Button></div>
      <Button size="md" variant="ghost" className="bh-everyday__location" aria-expanded={details} aria-controls={id} onClick={() => setDetails(!details)}><LocationOnIcon aria-hidden="true" /><span>Nile corniche</span><ArrowForwardIcon aria-hidden="true" /></Button>
      {details && <div id={id} className="bh-everyday__event-details"><strong>Riverside terrace · Table 12</strong><p className="bh-widget__muted">Check in at the reception desk. Your table by the river is reserved for two.</p></div>}
      <p className="bh-widget__muted" role="status">{reminder ? "Demo reminder set for 7:15 PM · This preview only" : "Sample event · Local preview"}</p>
    </div>
  </WidgetCard>
}
