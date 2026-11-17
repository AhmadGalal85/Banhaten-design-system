# Agent Input

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Agent input](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6782-107600), [Agent input notice](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6821-1160), [Agent input with notices](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6821-1237).
<!-- component-status:end -->

`AgentInput` is the prompt composer for agent conversations. One frame holds an auto-growing editor, skill and attachment chips, an add menu for photos, files, skills, and models, a slash-command skill palette, an optional Enhance Prompt action with an opt-in sweeping accent ring, and the send button. Notice strips can tuck under its top edge for prompts such as turning on notifications or a model being unavailable.

It composes Button, Menu, Tag, Spinner, and Shimmer Text rather than restyling them, so density, focus, and RTL behavior match the rest of the system.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- The prompt composer of an AI chat or agent, with attachments, skills, models, and send
- Notices under the composer, such as turning on notifications or a model being unavailable

### Avoid

- Plain multi-line text in a form; use Textarea
- Comment boxes with no AI behavior; use Textarea with a Button
<!-- usage-guidance:end -->

## API

```tsx
import { AgentInput } from "@/components/ui/agent-input"

<AgentInput
  models={models}
  onEnhance={enhancePrompt}
  onSend={({ text, attachments, skills, model }) =>
    submit({ files: attachments.map((attachment) => attachment.file), model, skills, text })
  }
  skills={skills}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` | `""` | Prompt text. |
| `onSend` | `(payload: AgentInputPayload) => void` | – | Receives `text`, `attachments`, selected `skills`, and the `model`. Enter sends; Shift+Enter inserts a line break; an Enter that confirms an IME composition never sends. |
| `onEnhance` | `(prompt, signal) => Promise<string>` | – | Enables Enhance Prompt. Resolve with the rewritten prompt; if it rejects, the original prompt returns. The signal aborts when the field unmounts, and a late result is ignored. |
| `enhanceRing` | `boolean` | `false` | Sweeps a conic accent ring around the frame while a prompt is enhancing. Off by default, matching the Figma Enhancing state: raised frame, shimmering prompt, spinner, and a disabled send. |
| `models` | `readonly AgentInputModel[]` | `[]` | Selectable models with `name`, optional `description`, `meta`, and `icon`. |
| `model` / `defaultModel` / `onModelChange` | `string` | first model | Selected model id. |
| `skills` | `readonly AgentInputSkill[]` | `[]` | Skills available from the add menu and by typing `/`. |
| `selectedSkills` / `defaultSelectedSkills` / `onSelectedSkillsChange` | `readonly string[]` | `[]` | Selected skill ids, shown as chips. |
| `attachments` / `onAttachmentsChange` | `readonly AgentInputAttachment[]` | internal | Attachment chips `{ id, kind, name, file? }`; omit to let the field own picked files. A picked file's kind follows its MIME type; the picker it came from decides only for files without one. |
| `disabled` | `boolean` | `false` | Disables editing and actions. |
| `labels` | `Partial<AgentInputLabels>` | English | Placeholder, menu, action, and remove copy. |
| `notices` | `React.ReactNode` | – | `AgentInputNotice` strips stacked behind the frame's top edge. Falsy children are ignored, so `{show && <AgentInputNotice />}` works. |

Keyboard: `/` opens the skill palette, arrow keys move, Enter or Tab inserts, Escape closes.

Files picked through the add menu keep their `File` on `attachment.file`, so you can upload them as soon as they arrive in `onAttachmentsChange` or when `onSend` fires. Attachments you pass in yourself, such as ones restored from a saved draft, can leave `file` out.

## Notices

```tsx
import {
  AgentInput,
  AgentInputNotice,
  AgentInputNoticeLink,
} from "@/components/ui/agent-input"

<AgentInput
  notices={
    <>
      {askToNotify && (
        <AgentInputNotice
          action={<Button onClick={requestNotifications} size="xs">Notify</Button>}
          onDismiss={() => setAskToNotify(false)}
        >
          Get notified when the delay notice is ready.
        </AgentInputNotice>
      )}
      <AgentInputNotice
        action={<AgentInputNoticeLink href="/models">Learn more</AgentInputNoticeLink>}
        onDismiss={dismissModelNotice}
        tone="subtle"
      >
        Reasoning XL is currently unavailable.
      </AgentInputNotice>
    </>
  }
/>
```

| `AgentInputNotice` prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"muted" | "subtle"` | `"muted"` | `muted` for prompts that ask for an action; `subtle` adds a hairline border and a semibold message for status notices. |
| `action` | `React.ReactNode` | – | Trailing control, such as `Button size="xs"` or `AgentInputNoticeLink`. |
| `onDismiss` | `() => void` | – | Shows a ghost dismiss button. Unmount the notice from this callback. |
| `dismissLabel` | `string` | `"Dismiss"` | Accessible name of the dismiss button. |

Notices render in order, and each later notice and the frame overlap the one before it by `--bh-agent-input-notice-tuck`. `AgentInputNoticeLink` is a plain anchor with the `body-xs-underline` style.

## Install

```bash
npx banhaten add agent-input
```

## Examples

Primary registry example: `examples/agent-input-demo.tsx`.

## Token Contract

The frame uses `--bh-bg-raised`, `--bh-radius-2xl-12`, and `--elevation-02`. The editor uses the `body-sm-regular` scale, `--bh-content-muted` placeholders, and caps at `--bh-agent-input-field-max-height`. The palette reuses Menu tokens (`--bh-menu-bg`, `--bh-menu-radius`, `--bh-menu-item-radius`, `--bh-menu-item-hover-bg`, `--elevation-menu`) at `--bh-agent-input-palette-width`. The opt-in enhancing ring is `--bh-agent-input-ring-width` wide and cycles the blue, purple, fuchsia, and aqua accent content tokens on `--bh-agent-input-ring-duration`. Notices use `--bh-bg-muted` or `--bh-bg-subtle` with a `--bh-border-subtle` hairline, top corners at the frame radius, `body-xs` text, and a ghost dismiss button at `--bh-agent-input-notice-dismiss-size` with a `--bh-agent-input-notice-dismiss-icon-size` close icon; each reserves `--bh-agent-input-notice-tuck` of extra bottom padding that hides under the next layer. Chips, the enhance pill, notices, and the palette move on the shared `--bh-duration-*` and `--bh-easing-emphasized` foundation tokens, and removed chips and the pill unmount when their exit animation ends.

Covered source files: `components/agent-input.tsx`, the internal `components/agent-input-parts.tsx` and `components/agent-input-state.ts`, `components/agent-input.css`, and the `button`, `menu`, `shimmer-text`, `spinner`, and `tag` registry dependencies.

## RTL Rules

- The editor, chips, palette, notices, and action row inherit direction and use logical spacing.
- The add menu and slash palette open toward the logical start; Menu resolves keyboard direction through its own boundary.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 5 tests | `playground/src/test/ai/agent-input.test.tsx` (2), `playground/src/test/listbox-navigation.test.tsx` (3) |
| Roles, names and states | Tested, 23 tests | `playground/src/test/ai/agent-input.test.tsx` (19), `playground/src/test/listbox-navigation.test.tsx` (4) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The editor is a native textarea labelled by the placeholder. Typing / opens a listbox of skills that the field drives through `aria-activedescendant`, `aria-controls`, `aria-autocomplete`, and `aria-haspopup`; arrow keys move the active option with wrapping and Enter or Tab inserts it. The palette shares its keyboard model with Autocomplete through the `use-listbox-navigation` hook. Chips expose remove buttons named after their item, the add menu is a Radix menu with roving focus, and a status region that stays mounted announces the `enhancing` label when a request starts. Notice dismiss buttons are named by `dismissLabel`. Notices are not live regions, so wrap one in `role="status"` yourself if its arrival needs announcing. Animations collapse to instant changes under `prefers-reduced-motion`.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Added:** `AgentInput` takes `enhanceRing`. The sweeping accent ring around an enhancing prompt is now off by default, as in Figma.

### 0.8.0 (2026-11-08)

- **Added:** AgentInput `notices` slot with `AgentInputNotice` and `AgentInputNoticeLink`: strips that tuck under the composer's top edge, such as "Get notified when the agent replies" with a Notify button or "Reasoning XL is currently unavailable" with a Learn more link. `tone="muted"` or `"subtle"`, an optional trailing action, and a dismiss button. They match the Agent Input Notices section in the AI (from code) Figma page.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.5.0` |
| `supportedExports` | `components/agent-input.tsx: AgentInput, AgentInputNotice, AgentInputNoticeLink` |
| `parts` | `AgentInput`, `AgentInputNotice`, `AgentInputNoticeLink` |
| `registryDependencies` | `button`, `menu`, `shimmer-text`, `spinner`, `tag` |
| `props.value` | `string; default null; Controlled prompt text; use defaultValue for uncontrolled usage.` |
| `props.onSend` | `(payload: AgentInputPayload) => void; default null; Receives text, attachments, skills, and the selected model; picked attachments carry their File for upload.` |
| `props.onEnhance` | `(prompt: string, signal: AbortSignal) => Promise<string>; default null; Enables the Enhance Prompt action; resolves to the rewritten prompt.` |
| `props.enhanceRing` | `boolean; default false; Sweeps a conic accent ring around the frame while a prompt is enhancing; off by default to match Figma.; since unreleased` |
| `props.models` | `readonly AgentInputModel[]; default "[]"; Selectable models with name, description, meta, and icon.` |
| `props.skills` | `readonly AgentInputSkill[]; default "[]"; Skills available from the add menu and the slash palette.` |
| `props.attachments` | `readonly AgentInputAttachment[]; default null; Controlled attachment chips; omit to let the field own picked files.` |
| `props.onAttachmentsChange` | `(attachments: AgentInputAttachment[]) => void; default null; Called when chips are added or removed; picked files arrive with their File, so uploads can start right away.` |
| `props.labels` | `Partial<AgentInputLabels>; default "English"; Localized placeholder, menu, action, and remove copy.` |
| `props.notices` | `React.ReactNode; default null; AgentInputNotice strips stacked behind the top edge of the frame; falsy children are ignored.; since 0.8.0` |
| `states` | `idle`, `enhancing`, `enhanced` |
| `tokens` | `--bh-agent-input-field-max-height`, `--bh-agent-input-notice-dismiss-icon-size`, `--bh-agent-input-notice-dismiss-size`, `--bh-agent-input-notice-tuck`, `--bh-agent-input-palette-width`, `--bh-agent-input-ring-duration`, `--bh-agent-input-ring-width`, `--bh-bg-muted`, `--bh-bg-raised`, `--bh-bg-subtle`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-button-xs-height`, `--bh-content-accent-aqua-default`, `--bh-content-accent-blue-default`, `--bh-content-accent-fuchsia-default`, `--bh-content-accent-purple-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-moderate`, `--bh-easing-emphasized`, `--bh-font-family`, `--bh-icon-stroke-225`, `--bh-menu-bg`, `--bh-menu-item-hover-bg`, `--bh-menu-item-radius`, `--bh-menu-radius`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-2xl-12`, `--bh-radius-xs-2`, `--bh-space-2xl-14`, `--bh-space-6xl-32`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-text-body-xs-semibold-font-weight`, `--bh-text-body-xs-underline-font-size`, `--bh-text-body-xs-underline-font-weight`, `--bh-text-body-xs-underline-letter-spacing`, `--bh-text-body-xs-underline-line-height`, `--bh-z-popover`, `--elevation-02`, `--elevation-component-focus-outline`, `--elevation-menu` |
<!-- registry-contract:end -->
