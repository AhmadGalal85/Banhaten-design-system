# Chat Bubble

<!-- component-status:start -->
> **Beta** component, available since 0.13.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7463-2523), main components [Chat Message](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7463-2573), [Chat Bubble](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7463-2532).
<!-- component-status:end -->

ChatMessage lays out one message in a conversation: an optional avatar, a column of bubbles and attachments, and a small meta line. ChatBubble is the message surface. Received messages sit at the inline start on a neutral bubble; sent messages sit at the inline end on the brand bubble.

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
<ChatMessage avatar={<Avatar size="sm">…</Avatar>} meta="10:41 AM">
  <ChatBubble>Hi, thanks for reaching out. How can I help?</ChatBubble>
</ChatMessage>

<ChatMessage from="sent" meta="10:42 AM">
  <ChatBubble>My order hasn’t arrived yet.</ChatBubble>
  <Tag icon={<PaperclipIcon aria-hidden="true" />} type="icon">receipt.pdf</Tag>
</ChatMessage>

<ChatBubble variant="sent">A bubble on its own</ChatBubble>
```

| Prop | Values |
| --- | --- |
| `from` | ChatMessage: `received` (default), `sent` |
| `avatar` | ChatMessage: node shown beside the message, aligned to its bottom edge; usually `Avatar size="sm"` |
| `meta` | ChatMessage: node under the bubbles, such as the time or a read receipt |
| `variant` | ChatBubble: `received`, `sent`; defaults to the enclosing ChatMessage's `from` |

Put several bubbles in one ChatMessage for consecutive messages from the same sender, and put attachments (`Tag`) in the same column. The content column is at most 80% of the thread width.

## Token Contract

ChatBubble uses body-sm regular text (14px / 20px), 12px by 8px padding and the 12px radius. Received bubbles use `--bh-bg-neutral-subtle` with `--bh-content-default`; sent bubbles use `--bh-interactive-brand-default` with `--bh-content-on-brand`, so they follow the brand theme. ChatMessage uses an 8px gap between avatar and content, 4px between bubbles, and body-2xs regular `--bh-content-subtle` for the meta line.

## RTL

ChatMessage orders the avatar and content with flex, so sent messages sit at the inline end in both directions and the layout mirrors with the page. Each bubble and meta line uses `dir="auto"`, so an English message in an Arabic thread keeps its own direction.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Wrap the thread in an element with `role="log"` and an accessible name, so screen readers announce new messages in order. The visual side doesn't say who sent a message, so name the sender in the avatar's `alt` or fallback, or in visually hidden text, when it matters. Don't rely on the bubble color alone to tell sent from received.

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
| `supportedExports` | `components/chat-bubble.tsx: ChatBubble, ChatMessage, chatBubbleVariants, chatMessageVariants` |
| `parts` | `ChatMessage`, `ChatBubble` |
| `registryDependencies` | None |
| `props.from` | `"received" \| "sent"; default "received"; Used by ChatMessage. Sent messages sit at the inline end with the brand bubble; received messages sit at the inline start with the neutral bubble. Bubbles inside inherit it.` |
| `props.avatar` | `React.ReactNode; default null; Used by ChatMessage. Shown beside the message and aligned to its bottom edge, next to the meta line when there is one; usually an Avatar with size="sm".` |
| `props.meta` | `React.ReactNode; default null; Used by ChatMessage. A small subtle line under the bubbles for the time, a read receipt, or a sending state.` |
| `props.variant` | `"received" \| "sent"; default "from of the enclosing ChatMessage, else received"; Used by ChatBubble. Sets the bubble surface directly, for bubbles outside a ChatMessage.` |
| `tokens` | `--bh-bg-neutral-subtle`, `--bh-content-default`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-interactive-brand-default`, `--bh-radius-2xl-12`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height` |
| `variants` | `received`, `sent` |
<!-- registry-contract:end -->
