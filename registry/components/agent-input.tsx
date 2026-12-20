"use client"

import * as React from "react"
import {
  ArrowUpward as ArrowUpwardIcon,
  Close as CloseIcon,
  Mic as MicIcon,
  StarsTwo as StarsTwoIcon,
  Undo as UndoIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Stop as StopFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { useInteractionSound, useTypingSound } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ModelSelector } from "@/components/ui/model-selector"
import { ShimmerText } from "@/components/ui/shimmer-text"
import { Spinner } from "@/components/ui/spinner"
import { ToolButton } from "@/components/ui/tool-button"
import { useControllableState } from "@/hooks/use-controllable-state"

import {
  AddMenu,
  ChipRow,
  DropZone,
  SlashPalette,
  ToolsMenu,
  useChipPresence,
  useEnhancePill,
  useFileDrop,
  useFilePicker,
  useFoldedToolbar,
  usePromptEnhancement,
  useSlashPalette,
  VoiceRow,
  type ToolLabels,
} from "./agent-input-parts"
import {
  attachmentKind,
  chipsOf,
  withoutSlashToken,
  type AgentInputAttachment,
  type AgentInputLabels,
  type AgentInputModel,
  type AgentInputPayload,
  type AgentInputSkill,
  type AgentInputVoice,
} from "./agent-input-state"

import "./agent-input.css"

type AgentInputProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onSubmit"
> & {
  /** Controlled attachment chips. Omit to let the field own picked files. */
  attachments?: readonly AgentInputAttachment[]
  defaultModel?: string
  defaultSelectedSkills?: readonly string[]
  defaultValue?: string
  disabled?: boolean
  /**
   * Sweeps a conic accent ring around the frame while a prompt is enhancing.
   * Off by default to match the Figma Enhancing state.
   */
  enhanceRing?: boolean
  labels?: Partial<AgentInputLabels>
  model?: string
  models?: readonly AgentInputModel[]
  /** `AgentInputNotice` strips stacked behind the top edge of the frame. */
  notices?: React.ReactNode
  onAttachmentsChange?: (attachments: AgentInputAttachment[]) => void
  /** Enables the Enhance Prompt action. Resolve to the rewritten prompt. */
  onEnhance?: (prompt: string, signal: AbortSignal) => Promise<string>
  onModelChange?: (model: string) => void
  onSelectedSkillsChange?: (skills: string[]) => void
  onSend?: (payload: AgentInputPayload) => void
  /** Called when the stop button is pressed while `streaming`. */
  onStop?: () => void
  onValueChange?: (value: string) => void
  selectedSkills?: readonly string[]
  skills?: readonly AgentInputSkill[]
  /** An answer is streaming: Send becomes Stop and Enter no longer sends. */
  streaming?: boolean
  /**
   * `auto` folds the Tools and pinned-skill labels to icons when the toolbar
   * runs out of room; `show` and `hide` pin one form.
   */
  toolLabels?: ToolLabels
  /** Extra controls before voice and send, such as a `ContextMeter`. */
  toolbarEnd?: React.ReactNode
  /** Extra controls after the add, Tools, and pinned-skill buttons. */
  toolbarStart?: React.ReactNode
  value?: string
  /** Shows the microphone and, while `recording`, the dictation layout. */
  voice?: AgentInputVoice
}

const defaultLabels: AgentInputLabels = {
  addFiles: "Attach files",
  addMenu: "Add photos or files",
  addPhotos: "Add photos",
  dropHint: "",
  dropTitle: "Drop files to attach",
  enhance: "Enhance prompt",
  enhancing: "Enhancing prompt",
  listening: "Listening",
  model: "Model",
  noSkills: "No matching skills",
  placeholder: "Ask AI Agent",
  removeAttachment: (name) => `Remove ${name}`,
  removeSkill: (name) => `Remove ${name}`,
  revert: "Revert",
  send: "Send",
  skills: "Skills",
  stop: "Stop",
  tools: "Tools",
  uploadFailed: "upload failed",
  uploading: "uploading",
  voice: "Dictate",
  voiceCancel: "Cancel dictation",
  voiceConfirm: "Use dictation",
}

/**
 * Prompt composer for agent conversations: the text on top and one toolbar
 * underneath with attachments, skills, the model, dictation, and send.
 */
const AgentInput = React.forwardRef<HTMLDivElement, AgentInputProps>(
  function AgentInput(
    {
      attachments: controlledAttachments,
      className,
      defaultModel,
      defaultSelectedSkills = [],
      defaultValue = "",
      disabled = false,
      enhanceRing = false,
      labels: labelOverrides,
      model: controlledModel,
      models = [],
      notices,
      onAttachmentsChange,
      onEnhance,
      onModelChange,
      onSelectedSkillsChange,
      onSend,
      onStop,
      onValueChange,
      selectedSkills: controlledSkills,
      skills = [],
      streaming = false,
      toolLabels = "auto",
      toolbarEnd,
      toolbarStart,
      value: controlledValue,
      voice,
      ...props
    },
    ref
  ) {
    const labels = { ...defaultLabels, ...labelOverrides }
    const play = useInteractionSound()
    const typing = useTypingSound()
    const [value, setValue] = useControllableState({
      defaultValue,
      onChange: onValueChange,
      value: controlledValue,
    })
    const [selectedModel, setModel] = useControllableState({
      defaultValue: defaultModel ?? "",
      onChange: onModelChange,
      value: controlledModel,
    })
    // An empty id means nothing is picked yet. Fall back to the first model at
    // read time so a list that arrives after mount still yields a selection
    // in the payload and the menu.
    const model = selectedModel || models[0]?.id
    // State stays readonly; the change callbacks receive fresh arrays.
    const [attachments, setAttachments] = useControllableState<
      readonly AgentInputAttachment[]
    >({
      defaultValue: [],
      onChange: (next) => onAttachmentsChange?.([...next]),
      value: controlledAttachments,
    })
    const [selectedSkills, setSelectedSkills] = useControllableState<readonly string[]>({
      defaultValue: defaultSelectedSkills,
      onChange: (next) => onSelectedSkillsChange?.([...next]),
      value: controlledSkills,
    })

    const fieldRef = React.useRef<HTMLTextAreaElement>(null)
    const frameRef = React.useRef<HTMLDivElement>(null)
    const rowRef = React.useRef<HTMLDivElement>(null)
    const nextId = React.useRef(1)
    // Differs per mount, so picked ids stay unique when the field remounts
    // while the host still holds earlier attachments.
    const attachmentIdPrefix = React.useId()

    const focusField = () => window.requestAnimationFrame(() => fieldRef.current?.focus())
    // The editor unmounts while enhancing, so focus returns to it afterwards
    // unless the user has meanwhile moved to a control outside the field.
    const refocusField = () => {
      const active = document.activeElement
      if (active && active !== document.body && !frameRef.current?.contains(active)) return
      focusField()
    }

    const slash = useSlashPalette(skills)
    const enhancement = usePromptEnhancement({
      frameRef,
      onEnhance,
      onFinish: refocusField,
      onStart: slash.close,
      setValue,
      value,
    })
    const hasText = value.trim().length > 0
    const recording = Boolean(voice?.recording) && !disabled
    const uploading = attachments.some((attachment) => attachment.status === "uploading")
    // Send waits for uploads to finish and for a streaming answer to end.
    const sendActive =
      hasText && !enhancement.enhancing && !disabled && !uploading && !streaming
    const pill = useEnhancePill(
      Boolean(onEnhance) && hasText && !enhancement.enhancing && !disabled,
      enhancement.enhancing
    )
    // A pinned skill is a toggle in the toolbar, which already shows its state.
    const pinnedSkills = skills.filter((skill) => skill.pinned)
    const menuSkills = skills.filter((skill) => !skill.pinned)
    const pinnedIds = new Set(pinnedSkills.map((skill) => skill.id))
    const presence = useChipPresence(
      chipsOf(
        selectedSkills.filter((id) => !pinnedIds.has(id)),
        attachments
      )
    )
    const addFiles = (files: File[], pickerKind: AgentInputAttachment["kind"]) => {
      if (files.length) play?.("attach")
      setAttachments([
        ...attachments,
        ...files.map((file) => ({
          file,
          id: `${attachmentIdPrefix}-${nextId.current++}`,
          kind: attachmentKind(file, pickerKind),
          name: file.name,
        })),
      ])
      focusField()
    }
    const picker = useFilePicker(addFiles)
    const drop = useFileDrop(!disabled && !enhancement.enhancing, (files) =>
      addFiles(files, "file")
    )
    // The labels that can fold; when they change, the toolbar measures again.
    const foldKey = [labels.tools, ...pinnedSkills.map((skill) => skill.name)].join("|")
    const folded = useFoldedToolbar(rowRef, toolLabels, foldKey)
    const skillName = (id: string) =>
      skills.find((skill) => skill.id === id)?.name ?? id
    // Conditional notices ({show && <AgentInputNotice />}) leave falsy
    // children behind, often inside a fragment; the tray only renders when a
    // real notice remains.
    const hasNotices = hasContent(notices)

    // Auto-grow the editor with its content up to the token max height.
    React.useLayoutEffect(() => {
      const field = fieldRef.current
      if (!field) return
      field.style.height = "auto"
      field.style.height = `${field.scrollHeight}px`
    }, [value, enhancement.enhancing])

    // Picking from the palette swaps the "/query" token for a skill chip.
    const applySlash = (skill: AgentInputSkill) => {
      const field = fieldRef.current
      const token = slash.token.current
      if (field && token) {
        setValue(withoutSlashToken(value, token))
        window.requestAnimationFrame(() => {
          field.focus()
          field.setSelectionRange(token.start, token.start)
        })
      }
      if (!selectedSkills.includes(skill.id)) {
        setSelectedSkills([...selectedSkills, skill.id])
      }
      slash.close()
    }

    const removeChip = (key: string) => {
      const chip = presence.leave(key)
      if (chip) play?.("remove")
      if (chip?.kind === "skill") {
        setSelectedSkills(selectedSkills.filter((id) => id !== chip.skillId))
      } else if (chip?.kind === "attachment") {
        setAttachments(attachments.filter((item) => item.id !== chip.attachment.id))
      }
    }

    const toggleSkill = (skillId: string) => {
      if (selectedSkills.includes(skillId)) {
        removeChip(`skill-${skillId}`)
        return
      }
      setSelectedSkills([...selectedSkills, skillId])
      focusField()
    }

    const togglePinned = (skillId: string, pressed: boolean) => {
      setSelectedSkills(
        pressed
          ? [...selectedSkills.filter((id) => id !== skillId), skillId]
          : selectedSkills.filter((id) => id !== skillId)
      )
    }

    const send = () => {
      if (!sendActive) return
      play?.("send")
      onSend?.({ attachments, model, skills: selectedSkills, text: value.trim() })
      setValue("")
      if (attachments.length > 0) setAttachments([])
      if (selectedSkills.length > 0) setSelectedSkills([])
      enhancement.reset()
      slash.close()
      focusField()
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      // Keys that pick or confirm an IME candidate (Japanese, Chinese, Korean)
      // belong to the composition, so they never send or move the palette.
      // Safari reports the confirming Enter with keyCode 229 instead.
      if (event.nativeEvent.isComposing || event.keyCode === 229) return
      if (slash.handleKey(event, applySlash)) return
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault()
        send()
      }
    }

    return (
      <div
        data-disabled={disabled ? "true" : "false"}
        data-dragging={drop.dragging ? "true" : "false"}
        data-phase={enhancement.phase}
        data-recording={recording ? "true" : "false"}
        data-slot="agent-input"
        data-streaming={streaming ? "true" : "false"}
        ref={ref}
        className={cn("min-w-0 max-w-full", className)}
        {...props}
      >
        <input {...picker.inputProps} />
        {/* Stays mounted so the text it gains is announced: a live region
            inserted together with its text is often skipped. */}
        <span className="sr-only" data-slot="agent-input-status" role="status">
          {enhancement.enhancing ? labels.enhancing : null}
        </span>

        {hasNotices ? <div data-slot="agent-input-notices">{notices}</div> : null}

        <div
          className="relative"
          data-enhancing={enhancement.enhancing ? "true" : "false"}
          data-ring={enhanceRing ? "true" : undefined}
          data-slot="agent-input-frame"
          ref={frameRef}
          {...drop.handlers}
        >
          <ChipRow
            chips={presence.chips}
            disabled={disabled}
            labels={labels}
            onExited={presence.settle}
            onRemove={removeChip}
            skillName={skillName}
          />

          <div data-slot="agent-input-editor">
            {recording ? (
              <p aria-live="polite" data-slot="agent-input-transcript" dir="auto">
                {voice?.transcript || labels.listening}
              </p>
            ) : enhancement.enhancing ? (
              <div data-slot="agent-input-enhancing">
                <ShimmerText tone="default">{value}</ShimmerText>
              </div>
            ) : (
              <textarea
                aria-activedescendant={slash.nav.activeOptionId}
                aria-autocomplete="list"
                aria-controls={slash.open ? slash.id : undefined}
                aria-haspopup="listbox"
                aria-label={labels.placeholder}
                data-slot="agent-input-field"
                disabled={disabled}
                onBlur={slash.close}
                onChange={(event) => {
                  typing?.(event)
                  setValue(event.target.value)
                  if (enhancement.phase === "enhanced") enhancement.reset()
                  slash.detect(event.target.value, event.target.selectionStart)
                }}
                onClick={(event) =>
                  slash.detect(event.currentTarget.value, event.currentTarget.selectionStart)
                }
                onKeyDown={handleKeyDown}
                onKeyUp={(event) => {
                  if (["ArrowUp", "ArrowDown", "Enter", "Tab", "Escape"].includes(event.key))
                    return
                  slash.detect(event.currentTarget.value, event.currentTarget.selectionStart)
                }}
                placeholder={labels.placeholder}
                ref={fieldRef}
                rows={1}
                value={value}
              />
            )}

            {slash.open && !enhancement.enhancing && !recording ? (
              <SlashPalette labels={labels} onPick={applySlash} slash={slash} />
            ) : null}
          </div>

          {recording && voice ? (
            <VoiceRow labels={labels} voice={voice} />
          ) : (
            <div data-folded={folded ? "true" : "false"} data-slot="agent-input-row" ref={rowRef}>
              <div data-slot="agent-input-tools">
                <AddMenu
                  disabled={disabled || enhancement.enhancing}
                  labels={labels}
                  onPickFiles={picker.open}
                />
                <ToolsMenu
                  disabled={disabled || enhancement.enhancing}
                  iconOnly={folded}
                  labels={labels}
                  onToggleSkill={toggleSkill}
                  selectedSkills={selectedSkills}
                  skills={menuSkills}
                />
                {pinnedSkills.map((skill) => (
                  <ToolButton
                    disabled={disabled || enhancement.enhancing}
                    icon={skill.icon}
                    iconOnly={folded && Boolean(skill.icon)}
                    key={skill.id}
                    onPressedChange={(pressed) => togglePinned(skill.id, pressed)}
                    pressed={selectedSkills.includes(skill.id)}
                  >
                    {skill.name}
                  </ToolButton>
                ))}
                {toolbarStart}
              </div>

              <div data-slot="agent-input-actions">
                {models.length > 0 ? (
                  <ModelSelector
                    disabled={disabled || enhancement.enhancing}
                    label={labels.model}
                    models={models.map((item) => ({
                      hint: item.hint ?? item.meta,
                      icon: item.icon,
                      id: item.id,
                      name: item.name,
                    }))}
                    onValueChange={setModel}
                    value={model}
                  />
                ) : null}
                {toolbarEnd}
                {voice ? (
                  <Button
                    aria-label={labels.voice}
                    data-slot="agent-input-voice"
                    disabled={disabled || enhancement.enhancing}
                    onClick={voice.onStart}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <MicIcon aria-hidden="true" />
                  </Button>
                ) : null}
                {enhancement.enhancing ? (
                  <span data-slot="agent-input-spinner">
                    <Spinner />
                  </span>
                ) : pill.mounted ? (
                  <span
                    data-exit={pill.exiting ? "true" : "false"}
                    data-slot="agent-input-enhance"
                    ref={pill.ref}
                  >
                    <ToolButton
                      icon={enhancement.phase === "enhanced" ? <UndoIcon /> : <StarsTwoIcon />}
                      iconOnly
                      onClick={() => {
                        if (enhancement.phase === "enhanced") {
                          enhancement.revert()
                          focusField()
                          return
                        }
                        void enhancement.run()
                      }}
                    >
                      {enhancement.phase === "enhanced" ? labels.revert : labels.enhance}
                    </ToolButton>
                  </span>
                ) : null}
                {streaming ? (
                  <Button
                    aria-label={labels.stop}
                    data-slot="agent-input-stop"
                    disabled={disabled}
                    onClick={onStop}
                    shape="pill"
                    size="icon-sm"
                    type="button"
                  >
                    <StopFilledIcon aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    aria-label={labels.send}
                    data-slot="agent-input-send"
                    disabled={!sendActive}
                    onClick={send}
                    shape="pill"
                    size="icon-sm"
                    type="button"
                  >
                    <ArrowUpwardIcon aria-hidden="true" />
                  </Button>
                )}
              </div>
            </div>
          )}
          {drop.dragging ? <DropZone labels={labels} /> : null}
        </div>
      </div>
    )
  }
)

function hasContent(node: React.ReactNode): boolean {
  return React.Children.toArray(node).some((child) =>
    React.isValidElement<{ children?: React.ReactNode }>(child) &&
    child.type === React.Fragment
      ? hasContent(child.props.children)
      : true
  )
}

type AgentInputNoticeProps = React.ComponentProps<"div"> & {
  /** Trailing control, such as a `Button size="sm"` or an `AgentInputNoticeLink`. */
  action?: React.ReactNode
  /** Accessible name of the dismiss button. */
  dismissLabel?: string
  /** Shows a dismiss button; unmount the notice from this callback. */
  onDismiss?: () => void
  /** `muted` for prompts that ask for an action, `subtle` for status with a link. */
  tone?: "muted" | "subtle"
}

/**
 * A strip that tucks under the top edge of `AgentInput`. Pass one or more
 * through its `notices` prop; each later notice and the frame overlap the
 * one before it.
 */
const AgentInputNotice = React.forwardRef<HTMLDivElement, AgentInputNoticeProps>(
  function AgentInputNotice(
    { action, children, className, dismissLabel = "Dismiss", onDismiss, tone = "muted", ...props },
    ref
  ) {
    return (
      <div
        className={className}
        data-slot="agent-input-notice"
        data-tone={tone}
        ref={ref}
        {...props}
      >
        <div data-slot="agent-input-notice-message">{children}</div>
        {action ? <div data-slot="agent-input-notice-action">{action}</div> : null}
        {onDismiss ? (
          <Button
            aria-label={dismissLabel}
            data-slot="agent-input-notice-dismiss"
            onClick={onDismiss}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <CloseIcon aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    )
  }
)

/** Underlined inline link for the trailing slot of `AgentInputNotice`. */
const AgentInputNoticeLink = React.forwardRef<HTMLAnchorElement, React.ComponentProps<"a">>(
  function AgentInputNoticeLink({ className, ...props }, ref) {
    return (
      <a
        className={className}
        data-slot="agent-input-notice-link"
        ref={ref}
        {...props}
      />
    )
  }
)

export { AgentInput, AgentInputNotice, AgentInputNoticeLink }
export type { AgentInputNoticeProps }
export type {
  AgentInputAttachment,
  AgentInputLabels,
  AgentInputModel,
  AgentInputPayload,
  AgentInputPhase,
  AgentInputSkill,
  AgentInputVoice,
} from "./agent-input-state"
export type { AgentInputProps }
