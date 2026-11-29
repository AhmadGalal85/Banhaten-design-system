import type * as React from "react"

type AgentInputPhase = "idle" | "enhancing" | "enhanced"

type AgentInputModel = {
  description?: string
  /** One or two words beside the name in the model selector, such as "Fastest". */
  hint?: string
  icon?: React.ReactNode
  id: string
  /** Secondary detail such as the context window. */
  meta?: string
  name: string
}

type AgentInputSkill = {
  icon?: React.ReactNode
  id: string
  name: string
  /**
   * Shows the skill as a toggle in the toolbar instead of inside the Tools
   * menu. A pinned skill shows its state on the button, so it adds no chip.
   */
  pinned?: boolean
}

type AgentInputAttachment = {
  /** The picked file to upload. Attachments you pass in yourself may omit it. */
  file?: File
  id: string
  kind: "image" | "file"
  name: string
  /**
   * `uploading` shows a spinner and holds Send back until it clears; `failed`
   * marks the chip so the person can remove it. Leave it out once uploaded.
   */
  status?: "uploading" | "failed"
}

/** Dictation, driven by the host: it records, transcribes, and reports back. */
type AgentInputVoice = {
  /** Time shown beside the waveform while recording, such as "0:12". */
  elapsed?: React.ReactNode
  /** Called when the person discards the recording. */
  onCancel: () => void
  /** Called when the person accepts the recording. */
  onConfirm: () => void
  /** Called when the person presses the microphone. */
  onStart: () => void
  /** Swaps the editor and toolbar for the transcript and waveform. */
  recording: boolean
  /** What has been heard so far. */
  transcript?: React.ReactNode
}

type AgentInputPayload = {
  attachments: readonly AgentInputAttachment[]
  model?: string
  skills: readonly string[]
  text: string
}

type AgentInputLabels = {
  addFiles: string
  addMenu: string
  addPhotos: string
  /** Second line of the drop zone, such as the allowed types and size. */
  dropHint: string
  /** First line of the drop zone shown while files are dragged over the field. */
  dropTitle: string
  enhance: string
  enhancing: string
  /** Shown in place of the transcript until something is heard. */
  listening: string
  model: string
  noSkills: string
  placeholder: string
  removeAttachment: (name: string) => string
  removeSkill: (name: string) => string
  revert: string
  send: string
  skills: string
  /** Replaces Send while an answer streams. */
  stop: string
  /** The toolbar button that opens the skills menu. */
  tools: string
  /** Read after the name of an attachment whose upload failed. */
  uploadFailed: string
  /** Read after the name of an attachment that is still uploading. */
  uploading: string
  /** The microphone button. */
  voice: string
  voiceCancel: string
  voiceConfirm: string
}

type AttachmentKind = AgentInputAttachment["kind"]

/**
 * A file's own type decides its kind; the picker it came from only decides
 * for files the browser could not type.
 */
function attachmentKind(file: File, picker: AttachmentKind): AttachmentKind {
  if (file.type.startsWith("image/")) return "image"
  return file.type ? "file" : picker
}

/* ---------------------------------------------------------- Slash tokens */

type SlashToken = { end: number; start: number }

const slashPattern = /(?:^|\s)\/([^\s/]*)$/

/** The "/query" typed right before the caret, if there is one. */
function findSlashQuery(text: string, caret: number) {
  const before = text.slice(0, caret)
  const match = before.match(slashPattern)
  if (!match) return null
  const query = match[1]
  return { end: caret, query, start: before.length - query.length - 1 }
}

/** Skills whose name contains the query, ignoring case. */
function matchSkills(skills: readonly AgentInputSkill[], query: string) {
  const needle = query.toLowerCase()
  return skills.filter((skill) => skill.name.toLowerCase().includes(needle))
}

/**
 * The text without a slash token, and without the spaces it leaves at the end,
 * including the no-break space some keyboards type.
 */
function withoutSlashToken(text: string, token: SlashToken) {
  return (text.slice(0, token.start) + text.slice(token.end)).replace(/[  ]+$/, "")
}

/* ------------------------------------------------------------------ Chips */

type Chip =
  | { key: string; kind: "skill"; skillId: string }
  | { attachment: AgentInputAttachment; key: string; kind: "attachment" }

type ChipEntry = { chip: Chip; exiting: boolean }

/** A removed chip's copy and the index it had when it left. */
type LeavingChip = { chip: Chip; index: number }

/** Skill chips first, then attachments, keyed so each keeps its identity. */
function chipsOf(
  skillIds: readonly string[],
  attachments: readonly AgentInputAttachment[]
): Chip[] {
  return [
    ...skillIds.map((skillId): Chip => ({ key: `skill-${skillId}`, kind: "skill", skillId })),
    ...attachments.map(
      (attachment): Chip => ({ attachment, key: `attachment-${attachment.id}`, kind: "attachment" })
    ),
  ]
}

/** The live chips with leaving copies spliced back in where they were. */
function withLeavingChips(live: readonly Chip[], leaving: readonly LeavingChip[]) {
  const liveKeys = new Set(live.map((chip) => chip.key))
  const chips: ChipEntry[] = live.map((chip) => ({ chip, exiting: false }))
  for (const { chip, index } of [...leaving].sort((a, b) => a.index - b.index)) {
    if (liveKeys.has(chip.key)) continue
    chips.splice(Math.min(index, chips.length), 0, { chip, exiting: true })
  }
  return chips
}

/** Drops a copy whose exit ended; later copies close the gap it leaves. */
function settleLeavingChip(leaving: readonly LeavingChip[], key: string) {
  const settled = leaving.find(({ chip }) => chip.key === key)
  if (!settled) return leaving
  return leaving
    .filter((entry) => entry !== settled)
    .map((entry) => (entry.index > settled.index ? { ...entry, index: entry.index - 1 } : entry))
}

export {
  attachmentKind,
  chipsOf,
  findSlashQuery,
  matchSkills,
  settleLeavingChip,
  withLeavingChips,
  withoutSlashToken,
}
export type {
  AgentInputAttachment,
  AgentInputLabels,
  AgentInputModel,
  AgentInputPayload,
  AgentInputPhase,
  AgentInputSkill,
  AgentInputVoice,
  AttachmentKind,
  Chip,
  ChipEntry,
  LeavingChip,
  SlashToken,
}
