"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type ChatMessageFrom = "received" | "sent"

const ChatMessageContext = React.createContext<ChatMessageFrom | null>(null)

/**
 * One message in a conversation: an optional avatar, then a column of an
 * optional sender name, bubbles, attachments and a meta line. The avatar sits level with the last
 * bubble, and the meta line starts where the bubble text starts. Sent
 * messages sit at the inline end and received ones at the inline start, so
 * the layout mirrors in RTL.
 */
const chatMessageVariants = cva(
  [
    "flex min-w-0 items-end gap-[var(--bh-space-md-8)]",
    // When the last bubble carries reactions, the pill hangs 16px below it;
    // the avatar column takes the same offset so it stays level with the bubble.
    "[--bh-chat-reactions-offset:var(--bh-space-none)]",
    "[&:has(>[data-slot=chat-message-content]>[data-slot=chat-bubble-reacted]:last-child)]:[--bh-chat-reactions-offset:var(--bh-space-3xl-16)]",
    "[&:has(>[data-slot=chat-message-content]>[data-slot=chat-bubble-reacted]+[data-slot=chat-message-meta])]:[--bh-chat-reactions-offset:var(--bh-space-3xl-16)]",
  ],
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
    /** Avatar beside the message, usually `<Avatar size="lg">` (36px, a one-line bubble's height). */
    avatar?: React.ReactNode
    /** Small line under the bubbles, such as the time or "Seen". */
    meta?: React.ReactNode
    /** Sender name above the bubbles, for group threads where several people reply. */
    name?: React.ReactNode
  }

const ChatMessage = React.forwardRef<HTMLDivElement, ChatMessageProps>(
  function ChatMessage(
    { avatar, children, className, from, meta, name, ...props },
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
            <div
              data-slot="chat-message-avatar"
              className={cn(
                "shrink-0",
                meta
                  ? "pb-[calc(var(--bh-text-body-2xs-regular-line-height)_+_var(--bh-space-xs-4)_+_var(--bh-chat-reactions-offset))]"
                  : "pb-[var(--bh-chat-reactions-offset)]"
              )}
            >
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
            {name ? (
              <span
                data-slot="chat-message-name"
                dir="auto"
                className="px-[var(--bh-space-xl-12)] text-[length:var(--bh-text-body-2xs-medium-font-size)] font-[var(--bh-text-body-2xs-medium-font-weight)] leading-[var(--bh-text-body-2xs-medium-line-height)] tracking-[var(--bh-text-body-2xs-medium-letter-spacing)] text-[var(--bh-content-subtle)]"
              >
                {name}
              </span>
            ) : null}
            {children}
            {meta ? (
              <span
                data-slot="chat-message-meta"
                dir="auto"
                className="px-[var(--bh-space-xl-12)] text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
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
  VariantProps<typeof chatBubbleVariants> & {
    /**
     * Reactions on this bubble, usually `<ChatReactions>`. The pill overlaps
     * the bubble's bottom edge, at the inline end of a received bubble and the
     * inline start of a sent one, and the bubble grows to fit it.
     */
    reactions?: React.ReactNode
  }

const ChatBubble = React.forwardRef<HTMLDivElement, ChatBubbleProps>(
  function ChatBubble(
    { className, dir = "auto", reactions, variant, ...props },
    ref
  ) {
    const from = React.useContext(ChatMessageContext)
    const resolvedVariant = variant ?? from ?? "received"

    const bubble = (
      <div
        data-slot="chat-bubble"
        data-variant={resolvedVariant}
        dir={dir}
        ref={ref}
        className={cn(
          chatBubbleVariants({ variant: resolvedVariant }),
          reactions ? "self-stretch" : null,
          className
        )}
        {...props}
      />
    )

    if (!reactions) return bubble

    return (
      <div
        data-slot="chat-bubble-reacted"
        className="flex min-w-0 max-w-full flex-col"
      >
        {bubble}
        <div
          data-slot="chat-bubble-reactions"
          className={cn(
            "relative -mt-[var(--bh-space-md-8)] flex",
            "px-[var(--bh-space-md-8)]",
            resolvedVariant === "sent" ? "self-start" : "self-end"
          )}
        >
          {reactions}
        </div>
      </div>
    )
  }
)

type ChatReaction = {
  /** The emoji itself, such as "👍". */
  emoji: string
  /** How many people reacted with it. Defaults to 1. */
  count?: number
  /** Spoken name for the emoji, such as "Thumbs up". Defaults to the emoji. */
  label?: string
  /** The current user reacted with this one. Gives the pill a brand border and count. */
  reacted?: boolean
}

const chatReactionsVariants = cva(
  [
    "inline-flex h-[var(--bh-space-5xl-24)] min-w-[var(--bh-space-5xl-24)] shrink-0 items-center justify-center gap-[var(--bh-space-xxs-2)]",
    "rounded-[var(--bh-radius-full)] border-[length:var(--bh-border-width-default)] px-[var(--bh-space-sm-6)]",
    "shadow-[0_0_0_var(--bh-space-xxs-2)_var(--bh-chat-reactions-ring,var(--bh-bg-default))]",
    "text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)]",
    "select-none whitespace-nowrap outline-none",
  ],
  {
    variants: {
      reacted: {
        false:
          "border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] text-[var(--bh-content-subtle)]",
        true: "border-[var(--bh-border-brand-subtle)] bg-[var(--bh-bg-raised)] text-[var(--bh-content-brand-default)]",
      },
      interactive: {
        false: "",
        true: "cursor-pointer focus-visible:shadow-[var(--elevation-component-focus-ring-sm)]",
      },
    },
    compoundVariants: [
      { reacted: false, interactive: true, className: "hover:bg-[var(--bh-bg-raised-hover)]" },
      { reacted: true, interactive: true, className: "hover:bg-[var(--bh-bg-raised-hover)]" },
    ],
    defaultVariants: {
      reacted: false,
      interactive: false,
    },
  }
)

type ChatReactionsProps = Omit<React.ComponentProps<"button">, "children"> & {
  reactions: ChatReaction[]
  /** How many different emoji show before the rest fold into the count. Defaults to 3. */
  max?: number
}

/**
 * The reaction pill on a bubble: up to `max` emoji, then the total number of
 * people who reacted when it's more than one. Pass `onClick` to open the
 * reaction details; it then renders as a button.
 */
const ChatReactions = React.forwardRef<HTMLButtonElement, ChatReactionsProps>(
  function ChatReactions(
    { "aria-label": ariaLabel, className, max = 3, onClick, reactions, ...props },
    ref
  ) {
    const items = reactions.filter((reaction) => (reaction.count ?? 1) > 0)
    if (items.length === 0) return null

    const total = items.reduce((sum, reaction) => sum + (reaction.count ?? 1), 0)
    const shown = items.slice(0, Math.max(1, max))
    const reacted = items.some((reaction) => reaction.reacted)
    const label =
      ariaLabel ??
      `${total} ${total === 1 ? "reaction" : "reactions"}: ${items
        .map((reaction) => `${reaction.label ?? reaction.emoji} ${reaction.count ?? 1}`)
        .join(", ")}`
    const content = (
      <>
        <span aria-hidden="true" className="inline-flex items-center gap-[var(--bh-space-xxs-2)]">
          {shown.map((reaction) => (
            <span key={reaction.emoji}>{reaction.emoji}</span>
          ))}
        </span>
        {total > 1 ? (
          <span
            aria-hidden="true"
            className="ps-[var(--bh-space-xxs-2)] text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] leading-[var(--bh-text-body-xs-medium-line-height)] tracking-[var(--bh-text-body-xs-medium-letter-spacing)] tabular-nums"
          >
            {total > 99 ? "99+" : total}
          </span>
        ) : null}
      </>
    )

    if (onClick) {
      return (
        <button
          aria-label={label}
          data-reacted={reacted || undefined}
          data-slot="chat-reactions"
          ref={ref}
          type="button"
          onClick={onClick}
          className={cn(chatReactionsVariants({ reacted, interactive: true }), className)}
          {...props}
        >
          {content}
        </button>
      )
    }

    return (
      <span
        aria-label={label}
        data-reacted={reacted || undefined}
        data-slot="chat-reactions"
        role="img"
        className={cn(chatReactionsVariants({ reacted }), className)}
        id={props.id}
        title={props.title}
      >
        {content}
      </span>
    )
  }
)

export {
  ChatBubble,
  ChatMessage,
  ChatReactions,
  chatBubbleVariants,
  chatMessageVariants,
  chatReactionsVariants,
}
export type {
  ChatBubbleProps,
  ChatMessageFrom,
  ChatMessageProps,
  ChatReaction,
  ChatReactionsProps,
}
