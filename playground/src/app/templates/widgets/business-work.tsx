import * as React from "react"
import { ArrowLeftIcon, CheckCircle2Icon, ChevronRightIcon, CircleIcon, MailIcon, MessageCircleIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"
import avatar1 from "../../../../../registry/assets/avatars/avatar-03.jpg"
import avatar2 from "../../../../../registry/assets/avatars/avatar-04.jpg"
import avatar3 from "../../../../../registry/assets/avatars/avatar-05.jpg"
import avatar4 from "../../../../../registry/assets/avatars/avatar-06.jpg"
import { WidgetCard, WidgetSwitch } from "./shared"

const initialActions = [
  { id: "invoice", title: "$2,400 invoice overdue", detail: "INV-1042 · Maya Chen · 5 days overdue", action: "Remind", complete: false, result: "Reminder draft saved" },
  { id: "job", title: "Assign technician to JOB-2451", detail: "Ceramic coating · Sep 8, 9:00 AM", action: "Assign", complete: false, result: "Technician assigned" },
  { id: "estimate", title: "Estimate awaiting approval", detail: "EST-0824 · Andre Williams · $1,280", action: "Review", complete: false, result: "Estimate approved" },
  { id: "followup", title: "Post-service follow-up prepared", detail: "JOB-2448 · Elena Rossi", action: "View", complete: true, result: "Follow-up draft saved" },
]

export function ActionCenterWidget() {
  const [actions, setActions] = React.useState(initialActions)
  const [view, setView] = React.useState("pending")
  const [active, setActive] = React.useState<string | null>(null)
  const [technician, setTechnician] = React.useState("")
  const [reminder, setReminder] = React.useState("Hi Maya, a quick reminder that invoice INV-1042 for $2,400 is ready for payment.")
  const [notice, setNotice] = React.useState("")
  const pending = actions.filter((item) => !item.complete).length
  const options = [`Needs attention ${pending}`, `Completed ${actions.length - pending}`]
  function complete(id: string) {
    const item = actions.find((action) => action.id === id)
    setActions((items) => items.map((action) => action.id === id ? { ...action, complete: true, result: id === "job" ? `Assigned to ${technician}` : action.result } : action))
    setNotice(id === "job" ? `JOB-2451 assigned to ${technician}.` : `${item?.result}.`)
    setActive(null)
  }
  return <WidgetCard label="Action center" tone="blue">
    <header className="bh-business__header"><h2>Action center</h2><Badge color="neutral" badgeStyle="outline">{pending} to do</Badge></header>
    <div className="bh-widget__body">
      <WidgetSwitch label="Action status" options={options} value={view === "pending" ? options[0] : options[1]} onChange={(value) => { setView(value === options[0] ? "pending" : "complete"); setActive(null) }} />
      <ul className="bh-business-actions">{actions.filter((item) => item.complete === (view === "complete")).map((item) => <li key={item.id}>
        <div className="bh-business-actions__row"><div><strong>{item.title}</strong><p className="bh-widget__muted">{item.detail}</p></div>{item.complete ? <CheckCircle2Icon aria-label={item.result} className="bh-business__success" /> : <Button size="sm" variant="ghost-primary" aria-expanded={active === item.id} onClick={() => setActive(active === item.id ? null : item.id)}>{item.action}</Button>}</div>
        {item.complete && <p className="bh-widget__muted">{item.result}</p>}
        {active === item.id && <div className="bh-business__panel">
          {item.id === "invoice" && <><Input hasLabel={false} aria-label="Reminder draft" value={reminder} onChange={(event) => setReminder(event.target.value)} /><Button size="sm" disabled={!reminder.trim()} onClick={() => complete(item.id)}>Save reminder draft</Button></>}
          {item.id === "job" && <><Select aria-label="Technician" hasLabel={false} placeholder="Choose a technician" selectValue={technician} value={technician} onValueChange={setTechnician}>{["Sara Miller", "Alex Rivera", "Jordan Lee"].map((name) => <SelectMenuItem key={name} label={name} value={name} />)}</Select><Button size="sm" disabled={!technician} onClick={() => complete(item.id)}>Confirm assignment</Button></>}
          {item.id === "estimate" && <><dl className="bh-business__facts"><div><dt>Paint correction</dt><dd>$480</dd></div><div><dt>Ceramic coating</dt><dd>$800</dd></div><div><dt>Total estimate</dt><dd>$1,280</dd></div></dl><Button size="sm" onClick={() => complete(item.id)}>Approve demo estimate</Button></>}
        </div>}
      </li>)}</ul>
      {view === "pending" && pending === 0 && <div className="bh-business__empty"><CheckCircle2Icon aria-hidden="true" /><strong>You’re all caught up</strong><p className="bh-widget__muted">Your completed actions are one tab away.</p></div>}
      {notice && <p className="bh-business__notice" role="status">{notice}</p>}
    </div>
    <footer className="bh-business__footnote">Sample workspace · Actions stay in this preview</footer>
  </WidgetCard>
}

const initialMessages = [
  { name: "Maya Chen", time: "3h ago", text: "That works for me — can you send the estimate for the ceramic coating?", channel: "Email", avatar: avatar1, unread: true },
  { name: "Andre Williams", time: "Yesterday", text: "Thanks for the update. Is Friday morning still available for drop-off?", channel: "Email", avatar: avatar2, unread: true },
  { name: "Priya Patel", time: "Aug 29", text: "The car looks incredible. Thank you to the whole team!", channel: "Chat", avatar: avatar3, unread: false },
  { name: "Elena Rossi", time: "Aug 28", text: "Could you share the care instructions for the paint protection film?", channel: "Chat", avatar: avatar4, unread: false },
  { name: "Jordan Lee", time: "Aug 27", text: "I’ve uploaded the photos for tomorrow’s appointment.", channel: "Email", avatar: avatar2, unread: false },
  { name: "Sam Taylor", time: "Aug 26", text: "All confirmed for next week. See you then!", channel: "Chat", avatar: avatar1, unread: false },
]

export function MessagesWidget() {
  const [messages, setMessages] = React.useState(initialMessages)
  const [expanded, setExpanded] = React.useState(false)
  const [selected, setSelected] = React.useState<number | null>(null)
  const unread = messages.filter((message) => message.unread).length
  const message = selected === null ? null : messages[selected]
  return <WidgetCard label="New messages" tone="blue">
    <header className="bh-business__header"><div className="bh-widget__identity"><h2>New messages</h2><Badge aria-label={`${unread} unread messages`} color="neutral" badgeStyle="light">{unread} unread</Badge></div><Button variant="ghost" size="sm" onClick={() => { setExpanded(!expanded); setSelected(null) }} aria-expanded={expanded}>{expanded ? "Show less" : "View all"}<ChevronRightIcon aria-hidden="true" data-rtl-flip="true" /></Button></header>
    {message ? <div className="bh-widget__body"><Button variant="ghost" size="sm" className="bh-business__back" onClick={() => setSelected(null)}><ArrowLeftIcon aria-hidden="true" data-rtl-flip="true" />Back to messages</Button><div className="bh-widget__identity"><Avatar size="lg"><AvatarImage src={message.avatar} alt="" /><AvatarFallback>{message.name.split(" ").map((part) => part[0]).join("")}</AvatarFallback></Avatar><div><strong>{message.name}</strong><p className="bh-widget__muted">{message.channel} · {message.time}</p></div></div><p className="bh-business__message-detail">{message.text}</p><Button variant="outline" size="sm" onClick={() => { setMessages((items) => items.map((item, i) => i === selected ? { ...item, unread: true } : item)); setSelected(null) }}>Mark as unread</Button></div> : <ul className="bh-business-messages">{messages.slice(0, expanded ? messages.length : 4).map((item, index) => <li key={item.name}><Button variant="ghost" className="bh-business-message" aria-label={`Read message from ${item.name}`} onClick={() => { setSelected(index); setMessages((items) => items.map((entry, i) => i === index ? { ...entry, unread: false } : entry)) }}>
      <CircleIcon className="bh-business-message__unread" aria-hidden="true" data-unread={item.unread} />
      <Avatar size="lg"><AvatarImage src={item.avatar} alt="" /><AvatarFallback>{item.name.split(" ").map((part) => part[0]).join("")}</AvatarFallback></Avatar>
      <span className="bh-business-message__copy"><span className="bh-business-message__meta"><strong>{item.name}</strong><span>{item.time}</span></span><span className="bh-business-message__preview">{item.text}</span><span className="bh-business-message__channel">{item.channel === "Email" ? <MailIcon aria-hidden="true" /> : <MessageCircleIcon aria-hidden="true" />}{item.channel}</span></span>
    </Button></li>)}</ul>}
    <footer className="bh-business__footnote">{selected === null ? `${expanded ? messages.length : 4} of ${messages.length} conversations` : "Sample conversation"}</footer>
  </WidgetCard>
}
