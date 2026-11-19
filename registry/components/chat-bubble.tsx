"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type ChatMessageFrom = "received" | "sent"

const ChatMessageContext = React.createContext<ChatMessageFrom | null>(null)

/**
 * One message in a conversation: an optional avatar, then a column of
 * bubbles, attachments and a meta line. Sent messages sit at the inline end
 * and received ones at the inline start, so the layout mirrors in RTL.
 */
const chatMessageVariants = cva(
  "flex min-w-0 items-end gap-[var(--bh-space-md-8)]",
  {
    variants: {
      from: {
        received: "",
        sent: "flex-row-reverse",
      },
    },
    defaultVariants: {
      from: "received",
    },
  }
)

type ChatMessageProps = React.ComponentProps<"div"> &
  VariantProps<typeof chatMessageVariants> & {
    /** Avatar beside the message, usually `<Avatar size="sm">`. */
    avatar?: React.ReactNode
    /** Small line under the bubbles, such as the time or "Seen". */
    meta?: React.ReactNode
  }

const ChatMessage = React.forwardRef<HTMLDivElement, ChatMessageProps>(
  function ChatMessage(
    { avatar, children, className, from, meta, ...props },
    ref
  ) {
    const resolvedFrom = from ?? "received"

    return (
      <ChatMessageContext.Provider value={resolvedFrom}>
        <div
          data-from={resolvedFrom}
          data-slot="chat-message"
          ref={ref}
          className={cn(chatMessageVariants({ from: resolvedFrom }), className)}
          {...props}
        >
          {avatar ? (
            <div data-slot="chat-message-avatar" className="shrink-0">
              {avatar}
            </div>
          ) : null}
          <div
            data-slot="chat-message-content"
            className={cn(
              "flex min-w-0 max-w-4/5 flex-col gap-[var(--bh-space-xs-4)]",
              resolvedFrom === "sent" ? "items-end" : "items-start"
            )}
          >
            {children}
            {meta ? (
              <span
                data-slot="chat-message-meta"
                dir="auto"
                className="text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
              >
                {meta}
              </span>
            ) : null}
          </div>
        </div>
      </ChatMessageContext.Provider>
    )
  }
)

/**
 * The message surface. Inside ChatMessage it takes the message's `from`;
 * pass `variant` to set it directly.
 */
const chatBubbleVariants = cva(
  [
    "min-w-0 max-w-full whitespace-pre-wrap break-words text-start",
    "rounded-[var(--bh-radius-2xl-12)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]",
    "text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)]",
    "leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
  ],
  {
    variants: {
      variant: {
        received:
          "bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-default)]",
        sent: "bg-[var(--bh-interactive-brand-default)] text-[var(--bh-content-on-brand)]",
      },
    },
    defaultVariants: {
      variant: "received",
    },
  }
)

type ChatBubbleProps = React.ComponentProps<"div"> &
  VariantProps<typeof chatBubbleVariants>

const ChatBubble = React.forwardRef<HTMLDivElement, ChatBubbleProps>(
  function ChatBubble({ className, dir = "auto", variant, ...props }, ref) {
    const from = React.useContext(ChatMessageContext)
    const resolvedVariant = variant ?? from ?? "received"

    return (
      <div
        data-slot="chat-bubble"
        data-variant={resolvedVariant}
        dir={dir}
        ref={ref}
        className={cn(chatBubbleVariants({ variant: resolvedVariant }), className)}
        {...props}
      />
    )
  }
)

export { ChatBubble, ChatMessage, chatBubbleVariants, chatMessageVariants }
export type { ChatBubbleProps, ChatMessageFrom, ChatMessageProps }
