# Chat Bubble

<!-- component-status:start -->
> **Beta** component, available since 0.13.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7463-2523), main components [Chat Message](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7463-2573), [Chat Bubble](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7463-2532), [Chat Reactions](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7580-2926).
<!-- component-status:end -->

ChatMessage lays out one message in a conversation: an optional avatar, a column with an optional sender name, bubbles and attachments, and a small meta line. ChatBubble is the message surface, and ChatReactions is the emoji reaction pill that hangs off its bottom edge. Received messages sit at the inline start on a neutral bubble; sent messages sit at the inline end on the brand bubble.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Support, help desk and team chat threads
- Conversation transcripts where each message names its sender side

### Avoid

- Styling a div or paragraph as a chat bubble instead of using ChatBubble
- Comment threads and activity history, which use ActivityFeed
- AI responses that stream or show reasoning, which use StreamingText and ThinkingReasoning
<!-- usage-guidance:end -->

## API

```tsx
<ChatMessage avatar={<Avatar size="lg">…</Avatar>} meta="10:41 AM">
  <ChatBubble>Hi, thanks for reaching out. How can I help?</ChatBubble>
</ChatMessage>

<ChatMessage avatar={<Avatar size="lg">…</Avatar>} meta="10:41 AM" name="Laila Mansour">
  <ChatBubble>I can cover the Thursday release.</ChatBubble>
</ChatMessage>

<ChatMessage from="sent" meta="10:42 AM">
  <ChatBubble>My order hasn’t arrived yet.</ChatBubble>
  <Tag icon={<PaperclipIcon aria-hidden="true" />} type="icon">receipt.pdf</Tag>
</ChatMessage>

<ChatMessage avatar={<Avatar size="lg">…</Avatar>} meta="10:44 AM">
  <ChatBubble
    reactions={
      <ChatReactions
        reactions={[
          { emoji: "😍", count: 2, label: "Heart eyes" },
          { emoji: "🙏", label: "Folded hands", reacted: true },
        ]}
      />
    }
  >
    The new onboarding cut drop-off by almost half.
  </ChatBubble>
</ChatMessage>

<ChatBubble variant="sent">A bubble on its own</ChatBubble>
```

| Prop | Values |
| --- | --- |
| `from` | ChatMessage: `received` (default), `sent` |
| `avatar` | ChatMessage: node shown beside the message, level with the last bubble; usually `Avatar size="lg"`, which matches a one-line bubble (36px) |
| `meta` | ChatMessage: node under the bubbles, such as the time or a read receipt |
| `name` | ChatMessage: sender name above the bubbles, for group threads where several people reply |
| `variant` | ChatBubble: `received`, `sent`; defaults to the enclosing ChatMessage's `from` |
| `reactions` | ChatBubble: node that hangs off the bubble's bottom edge, usually `ChatReactions` |
| `reactions` | ChatReactions: `{ emoji, count?, label?, reacted? }[]`, one entry per emoji in display order |
| `max` | ChatReactions: how many different emoji show before the rest fold into the count; default 3 |
| `onClick` | ChatReactions: makes the pill a button, for opening who reacted |

Pass `name` in group threads, where the side alone doesn’t say who wrote a message; one-to-one chats usually leave it out. Put several bubbles in one ChatMessage for consecutive messages from the same sender, so the name shows once, and put attachments (`Tag`) in the same column. The content column is at most 80% of the thread width.

## Token Contract

ChatBubble uses body-sm regular text (14px / 20px), 12px by 8px padding and the 12px radius. Received bubbles use `--bh-bg-neutral-subtle` with `--bh-content-default`; sent bubbles use `--bh-interactive-brand-default` with `--bh-content-on-brand`, so they follow the brand theme. ChatMessage uses an 8px gap between avatar and content, 4px between bubbles, body-2xs medium `--bh-content-subtle` for the sender name above the bubbles, and body-2xs regular `--bh-content-subtle` for the meta line; both are inset 12px so they start where the bubble text starts. The name sits in the content column, so the avatar stays level with the last bubble. When there is a meta line, the avatar column gets bottom padding of the meta line height plus 4px, so the avatar lines up with the last bubble rather than the meta line.

ChatReactions is a 24px pill on `--bh-bg-raised` with a 1px `--bh-border-subtle` border and the full radius, 6px side padding and 2px between emoji. Emoji use body-sm (14px / 20px) and the count body-xs medium (13px / 20px) in `--bh-content-subtle`. A 2px ring in the thread background (`--bh-bg-default`, or set `--bh-chat-reactions-ring` when the thread sits on another surface) cuts the pill out of the bubble. It has no shadow, so the small text stays sharp. When any reaction is the current user's, the pill stays on `--bh-bg-raised` and takes a `--bh-border-brand-subtle` border and a `--bh-content-brand-default` count. The pill overlaps the bubble's bottom edge by 8px and sits 8px in from the bubble's inline end (received) or inline start (sent); the bubble grows to fit it, and when the last bubble has reactions the avatar column adds 16px so the avatar stays level with the bubble.

The pill shows up to `max` emoji (3 by default) in the order given, then the total number of reactions when there is more than one, so one 👍 shows just the emoji, four 👍 show "👍 4", and four different emoji from seven people show the first three and "7". Counts above 99 show "99+".

## RTL

ChatMessage orders the avatar and content with flex, so sent messages sit at the inline end in both directions and the layout mirrors with the page. Each bubble, name and meta line uses `dir="auto"`, so an English message in an Arabic thread keeps its own direction. Reaction pills use logical insets, so they move to the other corner in RTL.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Wrap the thread in an element with `role="log"` and an accessible name, so screen readers announce new messages in order. The visual side doesn't say who sent a message, so pass `name`, or name the sender in the avatar's `alt` or fallback, or in visually hidden text, when it matters. Don't rely on the bubble color alone to tell sent from received. ChatReactions is a labelled image by default, read as, for example, "5 reactions: Heart eyes 2, Folded hands 1"; pass each reaction a `label`, since the emoji alone reads differently across screen readers, and pass `aria-label` to translate the whole sentence. With `onClick` it is a button with the same label, and it shows the focus ring.

## Install

```bash
npx banhaten add chat-bubble
```

## Examples

Primary registry example: `examples/chat-bubble-demo.tsx`.

Open the live component page or run `npx banhaten docs chat-bubble` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `semantics`: ChatMessage orders avatar and bubbles with flex, so sent messages sit at the inline end in both directions. Each bubble and meta line uses dir="auto" so mixed Arabic and English messages keep their own text direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `ChatMessage` (beta) takes a `name` prop for group threads: the sender name sits above the bubbles in body-2xs medium `--bh-content-subtle`, inset 12px so it starts where the bubble text starts, and the avatar stays level with the last bubble. The Chat Bubble docs page has a "With sender name" example and a Name toggle in the anatomy. The Figma Chat Message set has matching `Show name`, `Name` and `RTL name` properties (off by default), and its Examples boards have the same group-chat row.
- **Added:** `ChatReactions` (beta), the emoji reaction pill for chat threads, and a `reactions` slot on `ChatBubble`. The pill overlaps the bubble's bottom edge at its inline end (received) or start (sent), shows up to three emoji and then the total count ("👍 4", "😍🙏👏 7", "99+"), takes a brand border and count when one of the reactions is yours, and becomes a button with `onClick`. A 2px ring in the thread background cuts it out of the bubble; it has no shadow. The avatar stays level with a bubble that has reactions. The Chat Bubble docs page has "With reactions" and "Reaction pill" examples. The Figma library has a matching Chat Reactions set (Reacted × RTL; Emoji, Count, Show count) and a Show reactions toggle on Chat Message.
- **Changed:** `ChatMessage` (beta) lines up with its bubbles. The avatar sits level with the last bubble instead of the meta line, and the meta line (time, "Seen") is inset 12px so it starts where the bubble text starts. The docs, demos and catalog now pass `Avatar size="lg"` (36px), the height of a one-line bubble, instead of `sm` (24px); pass `size="lg"` in your own threads to match. The Figma Chat Message set matches.

### 0.13.0 (2026-11-19)

- **Added:** `ChatBubble` and `ChatMessage` (beta), for support and team chat threads: `npx banhaten add chat-bubble`. `ChatMessage` places an optional avatar, a column of bubbles and attachments, and a small meta line such as the time; `from="sent"` moves it to the inline end, so it mirrors in RTL. `ChatBubble` is the neutral received or brand sent surface, 14px / 20px text with a 12px radius. The support chat demo uses them; before, its bubbles were styled paragraphs. The Figma library has matching Chat Bubble and Chat Message components on a new Chat Bubble page.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `0.13.0` |
| `supportedExports` | `components/chat-bubble.tsx: ChatBubble, ChatMessage, ChatReactions, chatBubbleVariants, chatMessageVariants, chatReactionsVariants` |
| `parts` | `ChatMessage`, `ChatBubble`, `ChatReactions` |
| `registryDependencies` | None |
| `props.from` | `"received" \| "sent"; default "received"; Used by ChatMessage. Sent messages sit at the inline end with the brand bubble; received messages sit at the inline start with the neutral bubble. Bubbles inside inherit it.` |
| `props.avatar` | `React.ReactNode; default null; Used by ChatMessage. Shown beside the message, level with the last bubble rather than the meta line; usually an Avatar with size="lg" (36px), the height of a one-line bubble.` |
| `props.meta` | `React.ReactNode; default null; Used by ChatMessage. A small subtle line under the bubbles for the time, a read receipt, or a sending state.` |
| `props.name` | `React.ReactNode; default null; Used by ChatMessage. The sender name above the bubbles, inset 12px so it starts where the bubble text starts; for group threads where several people reply.` |
| `props.variant` | `"received" \| "sent"; default "from of the enclosing ChatMessage, else received"; Used by ChatBubble. Sets the bubble surface directly, for bubbles outside a ChatMessage.` |
| `props.reactions` | `React.ReactNode; default null; Used by ChatBubble. Usually a ChatReactions pill. It overlaps the bubble bottom edge by 8px, at the inline end of a received bubble and the inline start of a sent one; the bubble grows to fit it and the avatar stays level with the bubble.` |
| `props.ChatReactions.reactions` | `{ emoji: string; count?: number; label?: string; reacted?: boolean }[]; default null; Required by ChatReactions. One entry per emoji in display order; count defaults to 1, label is the spoken name, reacted marks the current user’s reaction and gives the pill a brand border and count.` |
| `props.ChatReactions.max` | `number; default 3; How many different emoji show before the rest fold into the count. The count is the total number of reactions and shows when it is more than one, capped at 99+.` |
| `props.ChatReactions.onClick` | `(event) => void; default null; Makes the pill a button, for opening who reacted. Without it the pill is a labelled image.` |
| `tokens` | `--bh-bg-default`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-bg-raised-hover`, `--bh-border-brand-subtle`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-chat-reactions-offset`, `--bh-chat-reactions-ring`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-interactive-brand-default`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--elevation-component-focus-ring-sm` |
| `variants` | `received`, `sent` |
<!-- registry-contract:end -->
