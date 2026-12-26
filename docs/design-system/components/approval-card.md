# Approval Card

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Approval card](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6782-108226).
<!-- component-status:end -->

Approval cards pause the agent for a human decision. `ApprovalQuestions` walks through up to a few single-choice questions with a free-text "Something else" option, `ApprovalCommand` asks to run a shell command, and `ApprovalPlan` presents a short plan as a pending to-do list with an optional auto-approve countdown. All three compose `ApprovalFrame`, the shared shell: a tinted icon header, the body, and an action row. Compose it yourself for another kind of decision.

Questions slide vertically inside a viewport sized to the active one, step badges and countdown seconds roll their digits, and the plan composes Task List parts: a well root, a static header with the step count, and a preview fold.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Pausing an agent for a human decision: answering questions, approving a command, or approving a plan
- Custom human-in-the-loop decisions built on ApprovalFrame

### Avoid

- Confirming a user's own destructive action; use Alert Dialog
- Informational agent messages with no decision; use Alert or plain text
<!-- usage-guidance:end -->

## API

```tsx
import {
  ApprovalCommand,
  ApprovalPlan,
  ApprovalQuestions,
} from "@/components/ui/approval-card"

<ApprovalQuestions
  onApprove={({ answers }) => submit(answers)}
  onReject={skip}
  questions={questions}
/>

<ApprovalCommand command="pnpm db:migrate && pnpm build" cwd="~/atrib-labs" onApprove={run} onReject={skip} />

<ApprovalPlan onApprove={({ source }) => approve(source)} onViewPlan={openPlan} plan={plan} planTitle="Eid leave requests" />
```

Every card also takes `title` and `approveLabel`, each with its own default, plus native `div` props.

### ApprovalQuestions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `questions` | `readonly ApprovalQuestion[]` | – | `{ id, prompt, options }` answered one at a time. |
| `onApprove` | `(payload: { answers }) => void` | – | Fires once every question has an answer. |
| `onReject` / `rejectLabel` | `() => void` / `string` | – / `"Skip"` | The skip action. |
| `labels` | `Partial<ApprovalQuestionsLabels>` | English | Navigation and free-text copy. |

### ApprovalCommand

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `command` / `cwd` | `string` | – | Command block content and the working directory above it. |
| `onApprove` / `onReject` | `() => void` | – | Run and Skip actions. |
| `rejectLabel` | `string` | `"Skip"` | Skip action copy. |

### ApprovalPlan

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `plan` | `readonly ApprovalPlanStep[]` | – | Steps as `{ id, title }`, shown as pending to-do rows. Keep step details for the full plan that `onViewPlan` opens. |
| `planTitle` / `planSummary` | `React.ReactNode` | – | Intro copy above the steps. |
| `planPreviewCount` | `number` | `3` | Steps shown before the "more" fold. |
| `autoApproveSeconds` | `number` | `0` | Opt-in countdown. At zero `onApprove` fires with `source: "timeout"`; choosing either action cancels it, and a new value restarts it. |
| `onApprove` | `(payload: { source }) => void` | – | `source` is `"user"` for a click or `"timeout"` for the countdown. |
| `onViewPlan` / `viewPlanLabel` | `() => void` / `string` | – / `"View plan"` | Secondary action that opens the full plan. |
| `onDownload` / `onExpand` | `() => void` | – | Adds header actions. |
| `labels` | `Partial<ApprovalPlanLabels>` | English | Countdown, fold, and header action copy. |

### ApprovalFrame

```tsx
import { ApprovalFrame } from "@/components/ui/approval-card"

<ApprovalFrame
  approveLabel="Apply"
  icon={<GitCompareIcon />}
  onApprove={apply}
  onSecondary={review}
  secondaryLabel="Review"
  title="Apply this change?"
  tone="warning"
>
  <DiffSummary files={files} />
</ApprovalFrame>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` / `tone` | `React.ReactNode` / `"info" \| "warning" \| "success"` | – | Header glyph in a tile tinted by `tone`; the tile sets the glyph's size and stroke. The ready-made cards use info for questions, warning for commands, and success for plans. |
| `title` | `React.ReactNode` | – | Header copy. |
| `approveLabel` / `onApprove` / `approveDisabled` | `string` / `() => void` / `boolean` | – / – / `false` | Primary action, disabled until the decision is complete. |
| `secondaryLabel` / `onSecondary` | `string` / `() => void` | – | Secondary action. |
| `headerActions` / `footerStart` | `React.ReactNode` | – | Controls at the end of the header, and content at the start of the action row. |

## Install

```bash
npx banhaten add approval-card
```

## Examples

Primary registry example: `examples/approval-card-demo.tsx`.

## Token Contract

The card uses `--bh-bg-raised`, `--bh-radius-2xl-12`, `--elevation-02`, and `--bh-space-xl-12` padding. Icon tiles map the info, warning, and success tones to `--bh-bg-info-subtle`, `--bh-bg-warning-subtle`, and `--bh-bg-success-subtle` with the matching content tokens, and stroke their glyph with `--bh-icon-stroke-200`. Options use `--bh-border-subtle`, `--bh-radius-lg-8`, and lift to `--elevation-02` when selected while their key cap fills with `--bh-bg-inverse`. Key caps are the small `Shortcut` from Kbd, as in Figma's shortcut Small: 20px square, 4px side padding, `--bh-radius-sm-4`, body-2xs medium (12/16), no shadow, so each option row is 30px tall. The command block sets the working directory in body-3xs regular (11/14) and the command in body-2xs regular (12/16), both in `--bh-font-family` (Inter, as in Figma), on `--bh-bg-subtle`. Slides and fades use the `--bh-duration-slow` and `--bh-duration-moderate` foundation tokens with `--bh-easing-emphasized`. The countdown ring drains linearly over each one-second tick, and the countdown unmounts when its fade ends.

Covered source files: `components/approval-card.tsx`, the internal `components/approval-frame.tsx` and `components/approval-questions.tsx`, `components/approval-card.css`, and the `button`, `kbd`, `rolling-count`, `task-list`, and `tooltip` registry dependencies.

## RTL Rules

- Header, options, and actions inherit direction and use logical alignment.
- The command block and working directory stay LTR; the submit arrow mirrors.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 4 tests | `playground/src/test/ai/approval-card.test.tsx` (4) |
| Roles, names and states | Tested, 15 tests | `playground/src/test/ai/approval-card.test.tsx` (15) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

In `ApprovalQuestions`, each question is a group of native radio inputs labelled by its prompt: Tab reaches the group once, arrow keys move the choice without skipping ahead, the letter shown on each option picks it, and Enter confirms the answer. "Something else" is its own radio next to the text field, and Enter in the field commits the typed answer unless it is confirming an IME composition; inactive questions are hidden from assistive technology and removed from the tab order. Enter on the last answered question approves. The previous and next controls form a group named by `questionOf`, such as "Question 2 of 3". The countdown is a polite live region whose ring is also a labelled cancel button with a Tooltip. Slides, rolls, and fades collapse to instant changes under `prefers-reduced-motion`.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `ApprovalPlan` labels gain `progress(done, total)`, the text of the plan's counter badge.
- **Changed:** **Approval Card** plans show their to-dos with the new Task List header: a "0 of 6" badge and an empty progress bar until the plan is approved.
- **Fixed:** Approval Card, Agent Input and Thinking Reasoning keep ClearType after their entrance animations. The question track moves with a 2D `translateY` instead of `translate3d` and no longer sets `will-change: transform`, and the chip, pill, notice and thinking animations fill `backwards` instead of `both`, so they stop holding a transform once they end. They look the same when the animation finishes.

### 0.12.0 (2026-11-17)

- **Changed:** **Approval card** key caps use the small shortcut (20px), so options are 30px tall, and the command block uses Inter instead of a monospace font.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.5.0` |
| `supportedExports` | `components/approval-card.tsx: ApprovalCommand, ApprovalFrame, ApprovalPlan, ApprovalQuestions` |
| `parts` | `ApprovalQuestions`, `ApprovalCommand`, `ApprovalPlan`, `ApprovalFrame` |
| `registryDependencies` | `button`, `kbd`, `rolling-count`, `task-list`, `tooltip` |
| `props.questions` | `readonly ApprovalQuestion[]; default null; ApprovalQuestions: single-choice questions, each with a free-text Something else option.` |
| `props.command` | `string; default null; ApprovalCommand: shell command shown in the command block.` |
| `props.cwd` | `string; default null; ApprovalCommand: working directory shown above the command.` |
| `props.plan` | `readonly ApprovalPlanStep[]; default null; ApprovalPlan: steps with an id and a title, rendered as a pending to-do list. Step details belong in the full plan.` |
| `props.planPreviewCount` | `number; default "3"; ApprovalPlan: steps shown before the more fold.` |
| `props.autoApproveSeconds` | `number; default "0"; ApprovalPlan: opt-in countdown; at zero onApprove fires with source timeout. Either action cancels it. A new value restarts it.` |
| `props.icon` | `React.ReactNode; default null; ApprovalFrame: header glyph, sized and stroked by the tinted icon tile.` |
| `props.tone` | `"info" \| "warning" \| "success"; default null; ApprovalFrame: tint of the icon tile. Questions use info, commands warning, and plans success.` |
| `props.onApprove` | `callback; default null; Primary action. ApprovalQuestions passes { answers }, ApprovalPlan passes { source: user \| timeout }, and ApprovalCommand passes nothing.` |
| `props.onReject` | `() => void; default null; Skip action on ApprovalQuestions and ApprovalCommand.` |
| `props.onViewPlan` | `() => void; default null; ApprovalPlan secondary action that opens the full plan; it also stops the countdown.` |
| `props.labels` | `Partial<ApprovalQuestionsLabels> \| Partial<ApprovalPlanLabels>; default "English"; Localized navigation, countdown, and helper copy for the card that uses them.` |
| `tokens` | `--bh-bg-info-subtle`, `--bh-bg-inverse`, `--bh-bg-raised`, `--bh-bg-subtle`, `--bh-bg-success-subtle`, `--bh-bg-warning-subtle`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-success-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-information-default`, `--bh-content-inverse`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-content-warning-default`, `--bh-duration-default`, `--bh-duration-fast`, `--bh-duration-moderate`, `--bh-duration-slow`, `--bh-duration-state`, `--bh-easing-emphasized`, `--bh-easing-standard`, `--bh-font-family`, `--bh-icon-stroke-180`, `--bh-icon-stroke-200`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-3xs-regular-font-size`, `--bh-text-body-3xs-regular-line-height`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-letter-spacing`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--elevation-02`, `--elevation-02-ring`, `--elevation-02-shadow`, `--elevation-component-focus-outline-halo`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
