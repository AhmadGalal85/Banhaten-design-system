# Agent Input

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Agent input](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6782-107600), [Agent input notice](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6821-1160), [Agent input with notices](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6821-1237).
<!-- component-status:end -->

`AgentInput` is the prompt composer for agent conversations. The text sits on top and one toolbar sits underneath. From the start the toolbar holds an add button for photos and files, a Tools button for skills, and any skill pinned as a toggle, such as Search. At the end it holds the model selector, a slot for a [Context Meter](./context-meter.md), the microphone, and Send, which becomes Stop while an answer streams. Attachments show above the text as small tags with only an icon and the file name.

When the toolbar runs out of room, the Tools and pinned-skill labels fold to icons, so the same composer fits a narrow side panel. Notice strips can tuck under its top edge, for example when a chat is almost full or a model is unavailable.

It composes Button, [Tool Button](./tool-button.md), [Model Selector](./model-selector.md), Menu, Tag, Spinner, and Shimmer Text rather than restyling them, so density, focus, and RTL behavior match the rest of the system.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- The prompt composer of an AI chat or agent, with attachments, skills, a model, dictation, and send
- Notices under the composer, such as a chat that is almost full or a model being unavailable

### Avoid

- Plain multi-line text in a form; use Textarea
- Comment boxes with no AI behavior; use Textarea with a Button
<!-- usage-guidance:end -->

## API

```tsx
import { AgentInput } from "@/components/ui/agent-input"
import { ContextMeter } from "@/components/ui/context-meter"

<AgentInput
  models={models}
  onEnhance={enhancePrompt}
  onSend={({ text, attachments, skills, model }) =>
    submit({ files: attachments.map((attachment) => attachment.file), model, skills, text })
  }
  onStop={stopAnswer}
  skills={skills}
  streaming={answering}
  toolbarEnd={<ContextMeter value={contextPercent} />}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` | `""` | Prompt text. |
| `onSend` | `(payload: AgentInputPayload) => void` | – | Receives `text`, `attachments`, selected `skills`, and the `model`. Enter sends; Shift+Enter inserts a line break; an Enter that confirms an IME composition never sends. |
| `streaming` / `onStop` | `boolean` / `() => void` | `false` | While an answer streams, Send becomes Stop and Enter no longer sends. The person can still type the next prompt. |
| `models` | `readonly AgentInputModel[]` | `[]` | Models for the selector in the toolbar: `name`, an optional one-word `hint` shown beside it, and `icon`. |
| `model` / `defaultModel` / `onModelChange` | `string` | first model | Selected model id. |
| `skills` | `readonly AgentInputSkill[]` | `[]` | Skills offered under Tools and by typing `/`. A skill with `pinned: true` is a toggle in the toolbar instead. |
| `selectedSkills` / `defaultSelectedSkills` / `onSelectedSkillsChange` | `readonly string[]` | `[]` | Selected skill ids. Skills picked from Tools show as chips; a pinned skill shows its state on its button. |
| `attachments` / `onAttachmentsChange` | `readonly AgentInputAttachment[]` | internal | Attachment chips `{ id, kind, name, file?, status? }`; omit to let the field own picked files. A picked file's kind follows its MIME type; the picker it came from decides only for files without one. |
| `voice` | `AgentInputVoice` | – | Shows the microphone. While `recording` is true the composer shows the `transcript`, a waveform, the `elapsed` time, cancel, and confirm. You record and transcribe; the component only shows it. |
| `toolbarStart` / `toolbarEnd` | `React.ReactNode` | – | Extra controls after the start group, and before voice and send. `toolbarEnd` is where a Context Meter goes. |
| `toolLabels` | `"auto" \| "show" \| "hide"` | `"auto"` | `auto` folds the Tools and pinned-skill labels to icons when the toolbar overflows, and brings them back when there is room. |
| `onEnhance` | `(prompt, signal) => Promise<string>` | – | Adds an Enhance Prompt button beside Send once there is text. Resolve with the rewritten prompt; if it rejects, the original prompt returns. The signal aborts when the field unmounts, and a late result is ignored. |
| `enhanceRing` | `boolean` | `false` | Sweeps a conic accent ring around the frame while a prompt is enhancing. |
| `disabled` | `boolean` | `false` | Disables editing and actions. Use the placeholder to say why. |
| `labels` | `Partial<AgentInputLabels>` | English | Placeholder, toolbar, dictation, drop zone, and remove copy. |
| `notices` | `React.ReactNode` | – | `AgentInputNotice` strips stacked behind the frame's top edge. Falsy children are ignored, so `{show && <AgentInputNotice />}` works. |

Keyboard: `/` opens the skill palette, arrow keys move, Enter or Tab inserts, Escape closes.

### Attachments

Files picked through the add menu, or dropped on the field, keep their `File` on `attachment.file`, so you can upload them as soon as they arrive in `onAttachmentsChange` or when `onSend` fires. Attachments you pass in yourself, such as ones restored from a saved draft, can leave `file` out.

Set `status: "uploading"` on an attachment while you upload it: its tag shows a spinner and Send waits. Set `status: "failed"` if the upload fails: its tag takes a danger icon and border, and the person can remove it. Clear `status` once the file is uploaded.

Dragging files over the composer turns the whole frame into a drop target with `labels.dropTitle` and, if set, `labels.dropHint`.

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
          action={<Button onClick={requestNotifications} size="sm">Notify</Button>}
          onDismiss={() => setAskToNotify(false)}
        >
          Get notified when your draft is ready.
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

The frame uses `--bh-bg-raised`, `--bh-radius-3xl-16`, a `--bh-border-default` outline, `--elevation-01`, and `--bh-space-xl-12` padding with `--bh-space-md-8` between its rows. The editor uses the `body-md-regular` scale with `--bh-space-sm-6` inset, so the text starts in line with the glyph of the first toolbar button; placeholders use `--bh-content-muted`, and the editor caps at `--bh-agent-input-field-max-height`. Toolbar controls are `--bh-button-sm-height` tall and `--bh-space-xs-4` apart. Chips are extra-small Tags `--bh-space-sm-6` apart; an uploading chip tints its icon `--bh-content-brand-default`, and a failed chip uses `--bh-content-danger-default` and `--bh-border-danger-strong`. The drop target uses `--bh-bg-brand-subtle` with a dashed `--bh-border-brand-strong` outline. The dictation waveform uses `--bh-content-brand-default` bars moving on `--bh-duration-slow`. The palette reuses Menu tokens (`--bh-menu-bg`, `--bh-menu-radius`, `--bh-menu-item-radius`, `--bh-menu-item-hover-bg`, `--elevation-menu`) at `--bh-agent-input-palette-width`. The opt-in enhancing ring is `--bh-agent-input-ring-width` wide and cycles the blue, purple, fuchsia, and aqua accent content tokens on `--bh-agent-input-ring-duration`. Notices use `--bh-bg-muted` or `--bh-bg-subtle` with a `--bh-border-subtle` hairline, top corners at the frame radius, `body-xs` text, and a ghost dismiss button at `--bh-agent-input-notice-dismiss-size` with a `--bh-agent-input-notice-dismiss-icon-size` close icon; each reserves `--bh-agent-input-notice-tuck` of extra bottom padding that hides under the next layer. Toolbar buttons sit `--bh-space-xxs-2` apart, and the icon-only add, microphone and cancel buttons draw their icon in `--bh-content-subtle`, one step lighter than the labels.

Covered source files: `components/agent-input.tsx`, the internal `components/agent-input-parts.tsx` and `components/agent-input-state.ts`, `components/agent-input.css`, and the `button`, `menu`, `model-selector`, `shimmer-text`, `spinner`, `tag`, and `tool-button` registry dependencies.

## RTL Rules

- The editor, chips, palette, notices, and toolbar inherit direction and use logical spacing: the add button leads and Send trails in both directions.
- The add and Tools menus open toward the logical start, the model menu toward the logical end; Menu resolves keyboard direction through its own boundary.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 7 tests | `playground/src/test/ai/agent-input.test.tsx` (4), `playground/src/test/listbox-navigation.test.tsx` (3) |
| Roles, names and states | Tested, 28 tests | `playground/src/test/ai/agent-input.test.tsx` (24), `playground/src/test/listbox-navigation.test.tsx` (4) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The editor is a native textarea labelled by the placeholder. Typing / opens a listbox of skills that the field drives through `aria-activedescendant`, `aria-controls`, `aria-autocomplete`, and `aria-haspopup`; arrow keys move the active option with wrapping and Enter or Tab inserts it. The palette shares its keyboard model with Autocomplete through the `use-listbox-navigation` hook.

Every toolbar control is a button with a name. Tools and pinned skills keep their label as the accessible name when it folds to an icon, and a pinned skill exposes `aria-pressed`. The model selector is named by the model in use, for example "Model: Atlas 2". Send and Stop are separate buttons, so the name always matches the action. The add, Tools, and model menus are Radix menus with roving focus.

Chips expose remove buttons named after their item, and a chip that is uploading or failed says so after its name in visually hidden text, so the state is not left to the icon. While dictating, the transcript is a polite live region, and the waveform is decorative. A status region that stays mounted announces the `enhancing` label when a request starts. Notice dismiss buttons are named by `dismissLabel`. Notices are not live regions, so wrap one in `role="status"` yourself if its arrival needs announcing. Animations collapse to instant changes under `prefers-reduced-motion`.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `AgentInput` takes `streaming` and `onStop` (Send becomes Stop while an answer streams, and Enter no longer sends), `voice` (a microphone and a dictation layout with the transcript, a waveform, the elapsed time, cancel and confirm, driven by the host), `toolbarStart` and `toolbarEnd` slots (`toolbarEnd` is where a `ContextMeter` goes), and `toolLabels` (`auto`, `show` or `hide`). Attachments take a `status` of `uploading` or `failed`: an uploading chip shows a spinner and holds Send back, and a failed chip takes a danger icon and border. Files can be dropped on the field, which turns into a drop target with `labels.dropTitle` and `labels.dropHint`. A skill with `pinned: true` shows as a toggle in the toolbar instead of inside the Tools menu, and a model takes a one-word `hint`.
- **Changed:** **Agent Input** is redesigned as a toolbar composer, in code and in the Figma library (AI page, Agent input). The text sits on top at 15/24 and one toolbar sits underneath: add, Tools and pinned skills from the start; the model, a slot for a Context Meter, the microphone and Send at the end. What changes for an existing integration:
  - Models leave the add menu. They show in a `ModelSelector` in the toolbar, and their rows are `menuitemradio`. `AgentInputModel.description` is no longer shown; set `hint` for a one-word note (`meta` is used if there is no `hint`).
  - Skills leave the add menu's submenu. They open from a Tools button (`labels.tools`), and the slash palette is unchanged.
  - The add menu holds only photos and files, so the default `labels.addMenu` is now "Add photos or files".
  - Attachment and skill chips keep the small Tag with an icon, the name and a remove button, and line up with the text.
  - Enhance Prompt is an icon button beside Send. Its accessible names (`labels.enhance`, `labels.revert`) are unchanged.
  - Send and the add button are ghost and pill shaped: Send is a round primary button, as in Figma.
  - The frame is 16px round with 12px padding, a `--bh-border-default` outline and `--elevation-01`. Labels fold to icons on their own when the toolbar overflows, so the composer still fits a 384px panel.
  - New registry dependencies: `model-selector` and `tool-button`.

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
| `registryDependencies` | `button`, `menu`, `model-selector`, `shimmer-text`, `spinner`, `tag`, `tool-button` |
| `props.value` | `string; default null; Controlled prompt text; use defaultValue for uncontrolled usage.` |
| `props.onSend` | `(payload: AgentInputPayload) => void; default null; Receives text, attachments, skills, and the selected model; picked attachments carry their File for upload.` |
| `props.onEnhance` | `(prompt: string, signal: AbortSignal) => Promise<string>; default null; Enables the Enhance Prompt action; resolves to the rewritten prompt.` |
| `props.enhanceRing` | `boolean; default false; Sweeps a conic accent ring around the frame while a prompt is enhancing; off by default to match Figma.; since 0.12.0` |
| `props.models` | `readonly AgentInputModel[]; default "[]"; Selectable models with name, hint, and icon, shown in the model selector of the toolbar.` |
| `props.skills` | `readonly AgentInputSkill[]; default "[]"; Skills available under Tools and from the slash palette; a pinned skill is a toggle in the toolbar.` |
| `props.attachments` | `readonly AgentInputAttachment[]; default null; Controlled attachment chips, each with an optional uploading or failed status; omit to let the field own picked files.` |
| `props.onAttachmentsChange` | `(attachments: AgentInputAttachment[]) => void; default null; Called when chips are added or removed; picked files arrive with their File, so uploads can start right away.` |
| `props.labels` | `Partial<AgentInputLabels>; default "English"; Localized placeholder, toolbar, dictation, drop zone, and remove copy.` |
| `props.notices` | `React.ReactNode; default null; AgentInputNotice strips stacked behind the top edge of the frame; falsy children are ignored.; since 0.8.0` |
| `props.streaming` | `boolean; default false; An answer is streaming: Send becomes Stop and Enter no longer sends.; since unreleased` |
| `props.onStop` | `() => void; default null; Called when the stop button is pressed while streaming.; since unreleased` |
| `props.voice` | `AgentInputVoice; default null; Shows the microphone and, while recording, the dictation layout with the transcript, a waveform, the elapsed time, cancel, and confirm.; since unreleased` |
| `props.toolLabels` | `"auto" \| "show" \| "hide"; default "auto"; auto folds the Tools and pinned-skill labels to icons when the toolbar runs out of room.; since unreleased` |
| `props.toolbarStart` | `React.ReactNode; default null; Extra controls after the add, Tools, and pinned-skill buttons.; since unreleased` |
| `props.toolbarEnd` | `React.ReactNode; default null; Extra controls before voice and send, such as a ContextMeter.; since unreleased` |
| `states` | `idle`, `enhancing`, `enhanced`, `streaming`, `recording`, `dragging` |
| `tokens` | `--bh-agent-input-field-max-height`, `--bh-agent-input-notice-dismiss-icon-size`, `--bh-agent-input-notice-dismiss-size`, `--bh-agent-input-notice-tuck`, `--bh-agent-input-palette-width`, `--bh-agent-input-ring-duration`, `--bh-agent-input-ring-width`, `--bh-bg-brand-subtle`, `--bh-bg-muted`, `--bh-bg-raised`, `--bh-bg-subtle`, `--bh-border-brand-strong`, `--bh-border-danger-strong`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-button-sm-height`, `--bh-content-accent-aqua-default`, `--bh-content-accent-blue-default`, `--bh-content-accent-fuchsia-default`, `--bh-content-accent-purple-default`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-fast`, `--bh-duration-moderate`, `--bh-duration-slow`, `--bh-easing-emphasized`, `--bh-easing-standard`, `--bh-font-family`, `--bh-menu-bg`, `--bh-menu-item-hover-bg`, `--bh-menu-item-radius`, `--bh-menu-radius`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-3xl-16`, `--bh-radius-full`, `--bh-radius-xs-2`, `--bh-space-2xl-14`, `--bh-space-4xl-20`, `--bh-space-6xl-32`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-text-body-xs-semibold-font-weight`, `--bh-text-body-xs-underline-font-size`, `--bh-text-body-xs-underline-font-weight`, `--bh-text-body-xs-underline-letter-spacing`, `--bh-text-body-xs-underline-line-height`, `--bh-z-popover`, `--elevation-01-shadow`, `--elevation-component-focus-outline-halo`, `--elevation-menu-ring`, `--elevation-menu-shadow` |
<!-- registry-contract:end -->
