import type { ReactNode } from "react"
import {
  AddIcon,
  CalendarTodayIcon,
  CheckIcon,
  ContentCopyIcon,
  EditIcon,
  SendIcon,
  ShareIcon,
} from "@/components/ui/icons"

import { Avatar, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { CardSurface } from "@/components/ui/card"
import { ChatBubble, ChatMessage } from "@/components/ui/chat-bubble"
import { CheckboxField } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/date-picker"
import { Divider } from "@/components/ui/divider"
import { ActivityHeatmap, type ActivityHeatmapLevel } from "@/components/ui/expanded/ActivityHeatmap"
import { DataTable } from "@/components/ui/expanded/Table"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  ModalActions, ModalActionButton, ModalBody, ModalCloseButton, ModalDivider, ModalFooter,
  ModalHeader, ModalRoot, ModalSurface, ModalTitle,
} from "@/components/ui/modal"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { Tabs } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"
import { cast } from "@/lib/portraits"
import { ease, out, pop, unit } from "../ping/motion"

const today = new Date(2026, 11, 7)
const event = "Design night in Banha"

function CloseUp({ zoom, children }: { zoom: number; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex" style={{ transform: `scale(${zoom})` }}>{children}</div>
    </div>
  )
}

function People({ p }: { p: number }) {
  // Keep the whole group centred as each new face joins.
  const count = Math.min(4, 1 + Math.floor(p * 6))
  return (
    <AvatarGroup>
      {cast.slice(1, count + 1).map((person, i) => (
        <Avatar key={person.name} size="2xl" style={{ transform: `scale(${pop(p + 0.08, i / 6, 0.3)})` }}>
          <AvatarImage alt="" src={person.portrait} />
        </Avatar>
      ))}
      {p >= 0.67 && <AvatarGroupCount size="2xl">+4</AvatarGroupCount>}
    </AvatarGroup>
  )
}

function GuestList({ p, drafting = false }: { p: number; drafting?: boolean }) {
  const replies = drafting ? 0 : Math.min(8, Math.floor(p * 11))
  const rows = cast.slice(1, 9).map((person, i) => ({
    ...person, id: person.email, confirmed: i < replies, seat: "A0" + (i + 1),
  }))
  return (
    <CloseUp zoom={drafting ? 1.55 : 1.42 + 0.08 * ease(p, 0, 1)}>
      <div className="w-[calc(var(--bh-width-xl-576)*2)]">
        <DataTable
          title={drafting ? "Guest list" : event}
          description={drafting ? "Choose who to invite to your next event." : `Friday, 18 December  ·  ${replies} of 8 confirmed`}
          actions={[{ label: "Export", variant: "outline" }, { label: drafting ? "Send invitation" : "Add guest", variant: "default" }]}
          search={{ label: "Search guests", placeholder: "Search guests" }}
          selectedRowIds={drafting ? rows.map((row) => row.id) : []}
          rows={rows}
          columns={[
            { id: "selection", kind: "selection", width: parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bh-space-7xl-40")) },
            { id: "guest", header: "Guest", width: "fill", item: (row) => ({ type: "avatarText", name: row.name, src: row.portrait }) },
            { id: "email", header: "Email", width: "fill", item: (row) => ({ type: "text", value: row.email, tone: "subtle" }) },
            { id: "role", header: "Role", width: "fill", item: (row) => ({ type: "text", value: row.role }) },
            { id: "seat", header: "Seat", item: (row) => ({ type: "text", value: row.seat }) },
            { id: "reply", header: "RSVP", item: (row) => ({
              type: "badges", items: [{ dot: true, tone: row.confirmed ? "success" : "neutral", label: row.confirmed ? "Going" : drafting ? "Draft" : "Invited" }],
            }) },
          ]}
        />
      </div>
    </CloseUp>
  )
}

function Compose({ p }: { p: number }) {
  const typing = (text: string, start: number, span: number) => text.slice(0, Math.ceil(text.length * unit(p, start, span)))
  return (
    <>
      <GuestList p={0} drafting />
      <div className="absolute inset-0 bg-[var(--bh-bg-backdrop)]" style={{ opacity: out(p, 0, 0.12) }} />
      <CloseUp zoom={1.65 + 0.28 * pop(p, 0, 0.24)}>
        <ModalRoot>
          <ModalSurface size="md" style={{ opacity: out(p, 0, 0.12) }}>
            <ModalHeader><ModalTitle>Invite guests</ModalTitle><ModalCloseButton /></ModalHeader>
            <ModalBody className="flex-col gap-[var(--bh-space-3xl-16)]">
              <div className="flex items-center gap-[var(--bh-space-xl-12)]">
                <People p={1} />
                <span className="bh-text-body-sm-medium">8 guests</span>
              </div>
              <Input label="Subject" className="w-full" value={typing(event, 0.1, 0.25)} readOnly />
              <Textarea
                label="Message" className="w-full" readOnly
                value={typing("Join us by the Nile on Friday, 18 December at 6 pm. Bring a sketchbook!", 0.35, 0.48)}
              />
              <CheckboxField checked={p >= 0.72} label="Include a calendar invite" />
            </ModalBody>
            <ModalDivider />
            <ModalFooter>
              <ModalActions>
                <ModalActionButton variant="outline">Cancel</ModalActionButton>
                <ModalActionButton>
                  {p < 0.91 ? <SendIcon data-icon="inline-start" /> : <CheckIcon data-icon="inline-start" />}
                  {p < 0.91 ? "Send invitation" : "Sent"}
                </ModalActionButton>
              </ModalActions>
            </ModalFooter>
          </ModalSurface>
        </ModalRoot>
      </CloseUp>
    </>
  )
}

function Ticket({ p }: { p: number }) {
  const arabic = p >= 0.5
  return (
    <div className="absolute inset-0 bg-[var(--bh-bg-brand-default)]">
      <CloseUp zoom={3.4}>
        <CardSurface dir={arabic ? "rtl" : "ltr"} lang={arabic ? "ar" : "en"} className="w-[var(--bh-width-xs-320)] flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]">
          <div className="flex items-center justify-between">
            <Badge color="green" type="dot">{arabic ? "مؤكد" : "Confirmed"}</Badge>
            <span className="bh-text-code-xs-regular text-[var(--bh-content-muted)]">A01</span>
          </div>
          <div className="grid gap-[var(--bh-space-xs-4)]">
            <div className="bh-text-heading-md-semibold">{arabic ? "ليلة التصميم في بنها" : event}</div>
            <div className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{arabic ? "الجمعة ١٨ ديسمبر، ٦ مساءً" : "Friday, 18 December · 6 pm"}</div>
          </div>
          <Divider decorative type="dotted" className="w-full" />
          <Button><CalendarTodayIcon data-icon="inline-start" />{arabic ? "أضف إلى التقويم" : "Add to calendar"}</Button>
        </CardSurface>
      </CloseUp>
    </div>
  )
}

const replies = ["Where are we meeting?", "At the riverside studio.", "تمام، أشوفكم الساعة ٦"]
function Conversation({ p }: { p: number }) {
  return (
    <CloseUp zoom={3}>
      <div className="flex w-[var(--bh-width-lg-512)] flex-col gap-[var(--bh-space-3xl-16)]">
        {replies.map((message, i) => {
          const k = out(p + 0.08, i * 0.32, 0.28)
          return (
            <div key={message} style={{ opacity: k, transform: `translateY(${(1 - k) * 60}%)` }}>
              <ChatMessage
                from={i === 1 ? "sent" : "received"}
                meta={i === 1 ? "5:43 pm" : i ? "5:44 pm" : "5:42 pm"}
                avatar={<Avatar size="sm"><AvatarImage src={cast[i === 1 ? 0 : 1].portrait} alt="" /></Avatar>}
              >
                <ChatBubble><span dir="auto">{message}</span></ChatBubble>
              </ChatMessage>
            </div>
          )
        })}
      </div>
    </CloseUp>
  )
}

const settings = ["Email invitations", "Calendar reminders", "Guest replies", "Check-in alerts"]
function Notifications({ p }: { p: number }) {
  return (
    <CloseUp zoom={3}>
      <CardSurface className="w-[var(--bh-width-md-448)] flex-col gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)]">
        <span className="bh-text-heading-sm-semibold">Event notifications</span>
        <Divider decorative className="w-full" />
        {settings.map((label, i) => <ToggleField key={label} controlPosition="end" label={label} checked={p >= i * 0.2 + 0.1} />)}
      </CardSurface>
    </CloseUp>
  )
}

export function Invitation({ id, p }: { id: string; p: number }) {
  const press = 1 - 0.055 * Math.sin(Math.PI * unit(p, 0.16, 0.65))
  switch (id) {
    case "link":
      return <CloseUp zoom={12 * press}><Button inline variant="link">View invitation</Button></CloseUp>
    case "radio":
      return <CloseUp zoom={11}><RadioGroup value={p > 0.2 ? "private" : ""}><RadioGroupItem value="private" label="Private" /></RadioGroup></CloseUp>
    case "keys":
      return <CloseUp zoom={13 * press}><KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup></CloseUp>
    case "badge":
      return <CloseUp zoom={10 * (0.8 + 0.2 * pop(p, 0, 0.75))}><Badge color="green" type="dot">Going</Badge></CloseUp>
    case "quantity":
      return <CloseUp zoom={7 * press}><div className="w-[var(--bh-space-13xl-160)]"><Input className="w-full" kind="quantity" min={1} max={8} quantityLabel="Seats" value={p < 0.45 ? "1" : "2"} onChange={() => {}} /></div></CloseUp>
    case "checkbox":
      return <CloseUp zoom={6.6}><CheckboxField label="Email me a copy" checked={p > 0.24} /></CloseUp>
    case "actions":
      return (
        <CloseUp zoom={5}>
          <ButtonGroup aria-label="Invitation">
            <ButtonGroupItem><EditIcon data-icon="inline-start" />Edit</ButtonGroupItem>
            <ButtonGroupItem><ContentCopyIcon data-icon="inline-start" />Copy</ButtonGroupItem>
            <ButtonGroupItem><ShareIcon data-icon="inline-start" />Share</ButtonGroupItem>
          </ButtonGroup>
        </CloseUp>
      )
    case "spinner":
      return <CloseUp zoom={18}><div className="flex text-[var(--bh-content-brand-default)]"><Spinner /></div></CloseUp>
    case "tabs":
      return <CloseUp zoom={4}><Tabs ariaLabel="Event" variant="underline" items={["Overview", "Guests", "Schedule", "Settings"]} activeIndex={1} /></CloseUp>
    case "reminder":
      return <CloseUp zoom={6}><ToggleField checked label="Remind me" description="One hour before the event" /></CloseUp>
    case "add":
    case "arabic":
      return <CloseUp zoom={7}><Button dir={id === "add" ? "ltr" : "rtl"}><AddIcon data-icon="inline-start" />{id === "add" ? "Add guest" : "إضافة ضيف"}</Button></CloseUp>
    case "date":
    case "calendar":
      return (
        <CloseUp zoom={3.15}>
          <Calendar today={today} displayMonth={today} value={new Date(2026, 11, id === "date" || p > 0.46 ? 18 : 11)} />
        </CloseUp>
      )
    case "send":
      return <CloseUp zoom={7 * press}><Button><SendIcon data-icon="inline-start" />Send invite</Button></CloseUp>
    case "progress": {
      const value = Math.round(100 * [0, 1, 2, 3].reduce((v, i) => v + 0.25 * ease(p, i * 0.25, 0.18), 0))
      return <CloseUp zoom={4.7}><Progress className="w-[var(--bh-width-xs-320)]" aria-label="Sending" labelPosition="inline" value={value} indicator={value + "%"} /></CloseUp>
    }
    case "invite":
      return <Compose p={p} />
    case "themes":
      return <Ticket p={p} />
    case "people":
      return <CloseUp zoom={7.2}><People p={p} /></CloseUp>
    case "conversation":
      return <Conversation p={p} />
    case "guests":
      return <GuestList p={p} />
    case "heatmap":
      return (
        <CloseUp zoom={3}>
          <div className="grid gap-[var(--bh-space-3xl-16)]">
            <span className="bh-text-heading-sm-semibold">Guest activity</span>
            <ActivityHeatmap items={Array.from({ length: 28 * 7 }, (_, i) => ({
              level: (i < p * 240 ? 1 + Math.floor(Math.abs(Math.sin(i * i) * 3.99)) : 0) as ActivityHeatmapLevel,
            }))} />
          </div>
        </CloseUp>
      )
    case "settings":
      return <Notifications p={p} />
    default:
      throw Error("Unknown shot " + id)
  }
}
