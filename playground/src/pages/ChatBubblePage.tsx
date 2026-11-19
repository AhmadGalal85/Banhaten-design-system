import { PaperclipIcon } from "lucide-react"

import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChatBubble, ChatMessage } from "@/components/ui/chat-bubble"
import { Tag } from "@/components/ui/tag"

const agentPortrait = castPortrait("Menna Hassan")
const customerPortrait = castPortrait("Malek Adel")

function AgentAvatar() {
  return (
    <Avatar size="sm">
      <AvatarImage alt="Menna" src={agentPortrait} />
      <AvatarFallback>MH</AvatarFallback>
    </Avatar>
  )
}

function CustomerAvatar() {
  return (
    <Avatar size="sm">
      <AvatarImage alt="Malek" src={customerPortrait} />
      <AvatarFallback>MA</AvatarFallback>
    </Avatar>
  )
}

const avatarCode = `<Avatar size="sm">
  <AvatarImage alt="Menna" src="/avatars/avatar-02.jpg" />
  <AvatarFallback>MH</AvatarFallback>
</Avatar>`

const baseCode = `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChatBubble, ChatMessage } from "@/components/ui/chat-bubble"

export function ChatBubbleBase() {
  return (
    <ChatMessage
      avatar={
        ${avatarCode.replace(/\n/g, "\n        ")}
      }
      meta="10:41 AM"
    >
      <ChatBubble>Hi Malek, how can I help today?</ChatBubble>
    </ChatMessage>
  )
}`

export function ChatBubblePage() {
  return (
    <ComponentDocPage
      componentId="chat-bubble"
      title="Chat Bubble"
      description="One message in a chat thread, from either side of the conversation."
      base={{
        children: (
          <div className="w-full max-w-md">
            <ChatMessage avatar={<AgentAvatar />} meta="10:41 AM">
              <ChatBubble>Hi Malek, how can I help today?</ChatBubble>
            </ChatMessage>
          </div>
        ),
        code: baseCode,
        description:
          "A received message with an avatar and the time. Every example below changes one thing about it.",
      }}
      anatomy={{
        options: [
          {
            id: "from",
            label: "From",
            values: [
              { id: "received", label: "received" },
              { id: "sent", label: "sent" },
            ],
          },
        ],
        render: (selection) => (
          <div className="w-full max-w-md">
            <ChatMessage
              avatar={selection.from === "sent" ? <CustomerAvatar /> : <AgentAvatar />}
              from={selection.from as "received" | "sent"}
              meta="10:42 AM"
            >
              <ChatBubble>The payslip for October is ready.</ChatBubble>
            </ChatMessage>
          </div>
        ),
      }}
      alternatives={chatBubbleAlternatives}
    />
  )
}

const chatBubbleAlternatives: DocAlternative[] = [
  {
    id: "conversation",
    title: "Conversation",
    code: `<div aria-label="Chat with Menna" className="flex w-full max-w-md flex-col gap-[var(--bh-space-xl-12)]" role="log">
  <ChatMessage avatar={<AgentAvatar />} meta="10:41 AM">
    <ChatBubble>Hi Malek, how can I help today?</ChatBubble>
  </ChatMessage>
  <ChatMessage avatar={<CustomerAvatar />} from="sent" meta="10:42 AM">
    <ChatBubble>My leave request still says pending.</ChatBubble>
  </ChatMessage>
  <ChatMessage avatar={<AgentAvatar />} meta="10:43 AM">
    <ChatBubble>I can see it. I’ll ask your manager to approve it today.</ChatBubble>
  </ChatMessage>
</div>`,
    children: (
      <div
        aria-label="Chat with Menna"
        className="flex w-full max-w-md flex-col gap-[var(--bh-space-xl-12)]"
        role="log"
      >
        <ChatMessage avatar={<AgentAvatar />} meta="10:41 AM">
          <ChatBubble>Hi Malek, how can I help today?</ChatBubble>
        </ChatMessage>
        <ChatMessage avatar={<CustomerAvatar />} from="sent" meta="10:42 AM">
          <ChatBubble>My leave request still says pending.</ChatBubble>
        </ChatMessage>
        <ChatMessage avatar={<AgentAvatar />} meta="10:43 AM">
          <ChatBubble>I can see it. I’ll ask your manager to approve it today.</ChatBubble>
        </ChatMessage>
      </div>
    ),
  },
  {
    id: "grouped",
    title: "Several bubbles",
    code: `<ChatMessage avatar={<CustomerAvatar />} from="sent" meta="Seen">
  <ChatBubble>Quick question about my contract.</ChatBubble>
  <ChatBubble>Does the new notice period start this month?</ChatBubble>
</ChatMessage>`,
    children: (
      <div className="w-full max-w-md">
        <ChatMessage avatar={<CustomerAvatar />} from="sent" meta="Seen">
          <ChatBubble>Quick question about my contract.</ChatBubble>
          <ChatBubble>Does the new notice period start this month?</ChatBubble>
        </ChatMessage>
      </div>
    ),
  },
  {
    id: "attachment",
    title: "With attachment",
    code: `import { PaperclipIcon } from "lucide-react"

import { Tag } from "@/components/ui/tag"

<ChatMessage avatar={<AgentAvatar />} meta="10:44 AM">
  <ChatBubble>Here is the signed copy.</ChatBubble>
  <Tag icon={<PaperclipIcon aria-hidden="true" />} type="icon">
    contract.pdf
  </Tag>
</ChatMessage>`,
    children: (
      <div className="w-full max-w-md">
        <ChatMessage avatar={<AgentAvatar />} meta="10:44 AM">
          <ChatBubble>Here is the signed copy.</ChatBubble>
          <Tag icon={<PaperclipIcon aria-hidden="true" />} type="icon">
            contract.pdf
          </Tag>
        </ChatMessage>
      </div>
    ),
  },
  {
    id: "no-avatar",
    title: "Without avatar",
    code: `<ChatMessage from="sent" meta="Sending…">
  <ChatBubble>Thanks, that helps.</ChatBubble>
</ChatMessage>`,
    children: (
      <div className="w-full max-w-md">
        <ChatMessage from="sent" meta="Sending…">
          <ChatBubble>Thanks, that helps.</ChatBubble>
        </ChatMessage>
      </div>
    ),
  },
  {
    id: "long",
    title: "Long message",
    code: `<ChatMessage avatar={<AgentAvatar />}>
  <ChatBubble>
    Your request for 24 and 25 November is approved. The days are now on the team calendar, and your balance shows 12 days left for this year.
  </ChatBubble>
</ChatMessage>`,
    children: (
      <div className="w-full max-w-md">
        <ChatMessage avatar={<AgentAvatar />}>
          <ChatBubble>
            Your request for 24 and 25 November is approved. The days are now on the team calendar, and your balance shows 12 days left for this year.
          </ChatBubble>
        </ChatMessage>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="flex w-full max-w-md flex-col gap-[var(--bh-space-xl-12)]">
  <ChatMessage avatar={<AgentAvatar />} meta="١٠:٤١ ص">
    <ChatBubble>أهلاً مالك، كيف أساعدك اليوم؟</ChatBubble>
  </ChatMessage>
  <ChatMessage avatar={<CustomerAvatar />} from="sent" meta="١٠:٤٢ ص">
    <ChatBubble>طلب الإجازة ما زال قيد المراجعة.</ChatBubble>
  </ChatMessage>
</div>`,
    children: (
      <div
        dir="rtl"
        className="flex w-full max-w-md flex-col gap-[var(--bh-space-xl-12)]"
      >
        <ChatMessage avatar={<AgentAvatar />} meta="١٠:٤١ ص">
          <ChatBubble>أهلاً مالك، كيف أساعدك اليوم؟</ChatBubble>
        </ChatMessage>
        <ChatMessage avatar={<CustomerAvatar />} from="sent" meta="١٠:٤٢ ص">
          <ChatBubble>طلب الإجازة ما زال قيد المراجعة.</ChatBubble>
        </ChatMessage>
      </div>
    ),
  },
  {
    id: "standalone",
    title: "Bubble on its own",
    code: `<div className="flex flex-col items-start gap-[var(--bh-space-xs-4)]">
  <ChatBubble>Received</ChatBubble>
  <ChatBubble variant="sent">Sent</ChatBubble>
</div>`,
    children: (
      <div className="flex flex-col items-start gap-[var(--bh-space-xs-4)]">
        <ChatBubble>Received</ChatBubble>
        <ChatBubble variant="sent">Sent</ChatBubble>
      </div>
    ),
  },
]
