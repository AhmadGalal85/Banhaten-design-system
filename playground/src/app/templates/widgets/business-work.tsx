import * as React from "react"
import {
  ArrowBack as ArrowBackIcon,
  ChatBubble as ChatBubbleIcon,
  CheckCircle as CheckCircleIcon,
  ChevronRight as ChevronRightIcon,
  Mail as MailIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Circle as CircleFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { castPortrait } from "../../../lib/portraits"
import { WidgetCard, WidgetSwitch } from "./shared"

const initialActions = [
  { id: "invoice", title: "EGP 2,400 invoice overdue", detail: "INV-1042 · Fast Freight · 5 days overdue", action: "Remind", complete: false, result: "Reminder draft saved" },
  { id: "job", title: "Assign a teammate to JOB-2455", detail: "Client demo · Nov 17, 9:00 AM", action: "Assign", complete: false, result: "Teammate assigned" },
  { id: "estimate", title: "Estimate awaiting approval", detail: "EST-0824 · Naguib Fawzy · EGP 48,000", action: "Review", complete: false, result: "Estimate approved" },
  { id: "followup", title: "Post-launch follow-up prepared", detail: "JOB-2448 · Zeina Farouk", action: "View", complete: true, result: "Follow-up draft saved" },
]

export function ActionCenterWidget() {
  const [actions, setActions] = React.useState(initialActions)
  const [view, setView] = React.useState("pending")
  const [active, setActive] = React.useState<string | null>(null)
  const [technician, setTechnician] = React.useState("")
  const [reminder, setReminder] = React.useState("Hi, a quick reminder that invoice INV-1042 for EGP 2,400 is now due.")
  const [notice, setNotice] = React.useState("")
  const pending = actions.filter((item) => !item.complete).length
  const options = [`Needs attention ${pending}`, `Completed ${actions.length - pending}`]
  function complete(id: string) {
    const item = actions.find((action) => action.id === id)
    setActions((items) => items.map((action) => action.id === id ? { ...action, complete: true, result: id === "job" ? `Assigned to ${technician}` : action.result } : action))
    setNotice(id === "job" ? `JOB-2455 assigned to ${technician}.` : `${item?.result}.`)
    setActive(null)
  }
  return <WidgetCard label="Action center" tone="blue">
    <header className="bh-business__header"><h2>Action center</h2><Badge color="neutral" badgeStyle="outline">{pending} to do</Badge></header>
    <div className="bh-widget__body">
      <WidgetSwitch label="Action status" options={options} value={view === "pending" ? options[0] : options[1]} onChange={(value) => { setView(value === options[0] ? "pending" : "complete"); setActive(null) }} />
      <ul className="bh-business-actions">{actions.filter((item) => item.complete === (view === "complete")).map((item) => <li key={item.id}>
        <div className="bh-business-actions__row"><div><strong>{item.title}</strong><p className="bh-widget__muted">{item.detail}</p></div>{item.complete ? <CheckCircleIcon aria-label={item.result} className="bh-business__success" /> : <Button size="md" variant="ghost-primary" aria-expanded={active === item.id} onClick={() => setActive(active === item.id ? null : item.id)}>{item.action}</Button>}</div>
        {item.complete && <p className="bh-widget__muted">{item.result}</p>}
        {active === item.id && <div className="bh-business__panel">
          {item.id === "invoice" && <><Input hasLabel={false} aria-label="Reminder draft" value={reminder} onChange={(event) => setReminder(event.target.value)} /><Button size="md" disabled={!reminder.trim()} onClick={() => complete(item.id)}>Save reminder draft</Button></>}
          {item.id === "job" && <><Select aria-label="Teammate" hasLabel={false} placeholder="Choose a teammate" selectValue={technician} value={technician} onValueChange={setTechnician}>{["Salma Nabil", "Wesam Tarek", "Malek Adel"].map((name) => <SelectMenuItem key={name} label={name} value={name} />)}</Select><Button size="md" disabled={!technician} onClick={() => complete(item.id)}>Confirm assignment</Button></>}
          {item.id === "estimate" && <><dl className="bh-business__facts"><div><dt>Discovery workshop</dt><dd>EGP 12,000</dd></div><div><dt>Clickable prototype</dt><dd>EGP 36,000</dd></div><div><dt>Total estimate</dt><dd>EGP 48,000</dd></div></dl><Button size="md" onClick={() => complete(item.id)}>Approve demo estimate</Button></>}
        </div>}
      </li>)}</ul>
      {view === "pending" && pending === 0 && <div className="bh-business__empty"><CheckCircleIcon aria-hidden="true" /><strong>You’re all caught up</strong><p className="bh-widget__muted">Your completed actions are one tab away.</p></div>}
      {notice && <p className="bh-business__notice" role="status">{notice}</p>}
    </div>
    <footer className="bh-business__footnote">Sample workspace · Actions stay in this preview</footer>
  </WidgetCard>
}

const initialMessages = [
  { name: "Menna Hassan", time: "3h ago", text: "That works for me. Can you send the estimate?", channel: "Email", unread: true },
  { name: "Naguib Fawzy", time: "Yesterday", text: "Thanks for the update. Is Thursday morning still free for the clinic review?", channel: "Email", unread: true },
  { name: "Farida Mostafa", time: "Nov 12", text: "The clinic loves the new booking flow. Thank you to the whole team!", channel: "Chat", unread: false },
  { name: "Zeina Farouk", time: "Nov 11", text: "Could you share the launch copy for the app?", channel: "Chat", unread: false },
  { name: "Malek Adel", time: "Nov 10", text: "I’ve uploaded the screenshots for tomorrow’s demo.", channel: "Email", unread: false },
  { name: "Seif Mahmoud", time: "Nov 9", text: "All confirmed for next week. See you then!", channel: "Chat", unread: false },
].map((message) => ({ ...message, avatar: castPortrait(message.name) }))

export function MessagesWidget() {
  const [messages, setMessages] = React.useState(initialMessages)
  const [expanded, setExpanded] = React.useState(false)
  const [selected, setSelected] = React.useState<number | null>(null)
  const unread = messages.filter((message) => message.unread).length
  const message = selected === null ? null : messages[selected]
  return <WidgetCard label="New messages" tone="blue">
    <header className="bh-business__header"><div className="bh-widget__identity"><h2>New messages</h2><Badge aria-label={`${unread} unread messages`} color="neutral" badgeStyle="light">{unread} unread</Badge></div><Button variant="ghost" size="md" onClick={() => { setExpanded(!expanded); setSelected(null) }} aria-expanded={expanded}>{expanded ? "Show less" : "View all"}<ChevronRightIcon aria-hidden="true" data-rtl-flip="true" /></Button></header>
    {message ? <div className="bh-widget__body"><Button variant="ghost" size="md" className="bh-business__back" onClick={() => setSelected(null)}><ArrowBackIcon aria-hidden="true" data-rtl-flip="true" />Back to messages</Button><div className="bh-widget__identity"><Avatar size="lg"><AvatarImage src={message.avatar} alt="" /><AvatarFallback>{message.name.split(" ").map((part) => part[0]).join("")}</AvatarFallback></Avatar><div><strong>{message.name}</strong><p className="bh-widget__muted">{message.channel} · {message.time}</p></div></div><p className="bh-business__message-detail">{message.text}</p><Button variant="outline" size="md" onClick={() => { setMessages((items) => items.map((item, i) => i === selected ? { ...item, unread: true } : item)); setSelected(null) }}>Mark as unread</Button></div> : <ul className="bh-business-messages">{messages.slice(0, expanded ? messages.length : 4).map((item, index) => <li key={item.name}><Button variant="ghost" className="bh-business-message" aria-label={`Read message from ${item.name}`} onClick={() => { setSelected(index); setMessages((items) => items.map((entry, i) => i === index ? { ...entry, unread: false } : entry)) }}>
      <CircleFilledIcon className="bh-business-message__unread" aria-hidden="true" data-unread={item.unread} />
      <Avatar size="lg"><AvatarImage src={item.avatar} alt="" /><AvatarFallback>{item.name.split(" ").map((part) => part[0]).join("")}</AvatarFallback></Avatar>
      <span className="bh-business-message__copy"><span className="bh-business-message__meta"><strong>{item.name}</strong><span>{item.time}</span></span><span className="bh-business-message__preview">{item.text}</span><span className="bh-business-message__channel">{item.channel === "Email" ? <MailIcon aria-hidden="true" /> : <ChatBubbleIcon aria-hidden="true" />}{item.channel}</span></span>
    </Button></li>)}</ul>}
    <footer className="bh-business__footnote">{selected === null ? `${expanded ? messages.length : 4} of ${messages.length} conversations` : "Sample conversation"}</footer>
  </WidgetCard>
}
