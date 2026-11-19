import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ChatBubble, ChatMessage } from "@/components/ui/chat-bubble"

export function ChatBubbleDemo() {
  return (
    <div
      aria-label="Conversation with Sara"
      className="flex w-full max-w-md flex-col gap-[var(--bh-space-xl-12)]"
      role="log"
    >
      <ChatMessage
        avatar={
          <Avatar size="sm">
            <AvatarFallback>SA</AvatarFallback>
          </Avatar>
        }
        meta="10:41 AM"
      >
        <ChatBubble>Hi, thanks for reaching out. How can I help?</ChatBubble>
      </ChatMessage>
      <ChatMessage
        avatar={
          <Avatar size="sm">
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        }
        from="sent"
        meta="10:42 AM"
      >
        <ChatBubble>My order hasn’t arrived yet.</ChatBubble>
        <ChatBubble>It was due on Monday.</ChatBubble>
      </ChatMessage>
    </div>
  )
}
