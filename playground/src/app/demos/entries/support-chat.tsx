import * as React from "react"
import {
  AttachFile as AttachFileIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { ChatBubble, ChatMessage } from "@/components/ui/chat-bubble"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Tag } from "@/components/ui/tag"

import { castPortrait } from "../../../lib/portraits"
import type { DemoDirection } from "../types"

// The agent and the customer each keep one library portrait.
const agentPortrait = castPortrait("Farida Mostafa")
const customerPortrait = castPortrait("Ahmed Galal")

type Message = {
  attachment?: string
  from: "agent" | "customer"
  id: string
  text: string
  time: string
}

const copy = {
  ltr: {
    agent: "Farida Mostafa",
    agentInitials: "FM",
    attachment: "checkout-error.png",
    customerInitials: "AG",
    messages: [
      { from: "agent", id: "m1", text: "Hi Ahmed, thanks for reaching out. How can I help?", time: "10:41 AM" },
      { from: "customer", id: "m2", text: "My card was declined on an EGP 640 order. My bank says all is fine.", time: "10:42 AM", attachment: "checkout-error.png" },
      { from: "agent", id: "m3", text: "Thanks for the screenshot. Our system blocked it by mistake. Please try again now.", time: "10:44 AM" },
    ] satisfies Message[],
    placeholder: "Write a message",
    role: "Support agent",
    send: "Send message",
    sentTime: "10:48 AM",
    thread: "Conversation with Farida Mostafa",
    today: "Today",
  },
  rtl: {
    agent: "فريدة مصطفى",
    agentInitials: "ف م",
    attachment: "خطأ-الدفع.png",
    customerInitials: "أ ج",
    messages: [
      { from: "agent", id: "m1", text: "مرحباً أحمد، شكراً لتواصلك معنا. كيف يمكنني مساعدتك؟", time: "10:41 ص" },
      { from: "customer", id: "m2", text: "رُفضت بطاقتي في طلب بقيمة 640 ج.م. البنك يقول إن كل شيء سليم.", time: "10:42 ص", attachment: "خطأ-الدفع.png" },
      { from: "agent", id: "m3", text: "شكراً على لقطة الشاشة. أوقف نظامنا الدفعة بالخطأ. يرجى المحاولة الآن.", time: "10:44 ص" },
    ] satisfies Message[],
    placeholder: "اكتب رسالة",
    role: "وكيل الدعم",
    send: "إرسال الرسالة",
    sentTime: "10:48 ص",
    thread: "المحادثة مع فريدة مصطفى",
    today: "اليوم",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [sent, setSent] = React.useState<Message[]>([])
  const [draft, setDraft] = React.useState("")
  const threadRef = React.useRef<HTMLDivElement>(null)
  const messages: Message[] = [...text.messages, ...sent]

  React.useEffect(() => {
    const thread = threadRef.current
    if (thread) thread.scrollTop = thread.scrollHeight
  }, [sent.length])

  function send(event: React.FormEvent) {
    event.preventDefault()
    const value = draft.trim()
    if (!value) return
    setSent((current) => [
      ...current,
      { from: "customer", id: `sent-${current.length}`, text: value, time: text.sentTime },
    ])
    setDraft("")
  }

  return (
    <CardSurface className="w-full max-w-md flex-col" dir={direction}>
      <header className="flex items-center gap-[var(--bh-space-xl-12)] border-b border-border p-[var(--bh-space-3xl-16)]">
        <Avatar size="md">
          <AvatarImage alt="" src={agentPortrait} />
          <AvatarFallback>{text.agentInitials}</AvatarFallback>
          <AvatarStatus size="small" status="available" />
        </Avatar>
        <div className="min-w-0">
          <p className="m-0 text-sm font-medium text-foreground">{text.agent}</p>
          <p className="m-0 text-xs text-muted-foreground">{text.role}</p>
        </div>
      </header>

      <div
        aria-label={text.thread}
        aria-live="polite"
        className="flex max-h-80 flex-col gap-[var(--bh-space-xl-12)] overflow-y-auto p-[var(--bh-space-3xl-16)]"
        ref={threadRef}
        role="log"
      >
        <div className="flex items-center gap-[var(--bh-space-xl-12)] text-xs text-muted-foreground">
          <Divider className="w-auto flex-1" decorative />
          {text.today}
          <Divider className="w-auto flex-1" decorative />
        </div>
        {messages.map((message) => {
          const mine = message.from === "customer"

          return (
            <ChatMessage
              avatar={
                <Avatar size="lg">
                  <AvatarImage alt="" src={mine ? customerPortrait : agentPortrait} />
                  <AvatarFallback>
                    {mine ? text.customerInitials : text.agentInitials}
                  </AvatarFallback>
                </Avatar>
              }
              from={mine ? "sent" : "received"}
              key={message.id}
              meta={message.time}
            >
              <ChatBubble>{message.text}</ChatBubble>
              {message.attachment ? (
                <Tag icon={<AttachFileIcon aria-hidden="true" />} type="icon">
                  {message.attachment}
                </Tag>
              ) : null}
            </ChatMessage>
          )
        })}
      </div>

      <form
        className="flex items-center gap-[var(--bh-space-md-8)] border-t border-border p-[var(--bh-space-3xl-16)]"
        onSubmit={send}
      >
        <Input
          aria-label={text.placeholder}
          autoComplete="off"
          className="w-full min-w-0 flex-1"
          dir={direction}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={text.placeholder}
          value={draft}
        />
        <Button aria-label={text.send} disabled={!draft.trim()} size="icon" type="submit">
          <SendIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </form>
    </CardSurface>
  )
}
