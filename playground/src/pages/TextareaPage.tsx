import * as React from "react"

import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Textarea, type TextareaTag } from "@/components/ui/textarea"
import { textareaModes, textareaStates } from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

// Tag chips carry a library portrait, the way Figma's Textarea tags do.
const textareaDemoTags = [
  { avatarSrc: castPortrait("Laila Mansour"), label: "Laila", removeLabel: "Remove Laila" },
]

const tagsPlaceholder = "Add a person"

const leaveNote = "I’m off on 24 and 25 November for my exams at Banha University."

const baseCode = `import { Textarea } from "@/components/ui/textarea"

export function TextareaBase() {
  return (
    <Textarea
      label="Reason for leave"
      message="Shared with Laila."
      placeholder="Write a short note"
    />
  )
}`

const defaultValueCode = `<Textarea
  defaultValue="I’m off on 24 and 25 November for my exams at Banha University."
  label="Reason for leave"
  message="Shared with Laila."
/>`

const disabledCode = `<Textarea
  defaultValue="I’m off on 24 and 25 November for my exams at Banha University."
  disabled
  label="Reason for leave"
  message="Shared with Laila."
/>`

const invalidCode = `<Textarea
  defaultValue="I’m off on 24 and 25 November for my exams at Banha University."
  errorMessage="Max 60 characters."
  hasError
  label="Reason for leave"
  message="Shared with Laila."
/>`

const requiredCode = `<Textarea
  isRequired
  label="Reason for leave"
  message="Shared with Laila."
  placeholder="Write a short note"
  required
/>`

const optionalCode = `<Textarea
  isOptional
  label="Reason for leave"
  message="Shared with Laila."
  optionalText="(Optional)"
  placeholder="Write a short note"
/>`

const noInfoIconCode = `<Textarea
  hasInformationIcon={false}
  label="Reason for leave"
  message="Shared with Laila."
  placeholder="Write a short note"
/>`

const noLabelCode = `<Textarea
  aria-label="Reason for leave"
  hasLabel={false}
  placeholder="Write a short note"
/>`

const rowsCode = `<Textarea
  label="Reason for leave"
  message="Shared with Laila."
  placeholder="Write a short note"
  rows={5}
/>`

const controlledCode = `const [note, setNote] = React.useState("")

return (
  <Textarea
    label="Reason for leave"
    message={\`\${note.length} of 60 characters\`}
    onChange={(event) => setNote(event.target.value)}
    placeholder="Write a short note"
    value={note}
  />
)`

const tagsCode = `const [people, setPeople] = React.useState<TextareaTag[]>([
  { avatarSrc: "/avatars/avatar-04.jpg", label: "Laila", removeLabel: "Remove Laila" },
  { avatarSrc: "/avatars/avatar-03.jpg", label: "Malek", removeLabel: "Remove Malek" },
])

return (
  <Textarea
    label="Share with"
    message="Add up to five people."
    onRemoveTag={(_, index) =>
      setPeople((current) => current.filter((_, item) => item !== index))
    }
    placeholder="Add a person"
    state="filled"
    tags={people}
    type="tags"
  />
)`

const rtlCode = `<div dir="rtl" className="grid w-full gap-5 sm:grid-cols-2">
  <Textarea
    defaultValue="سأكون في إجازة يومي 24 و25 نوفمبر لامتحاناتي في جامعة بنها."
    dir="rtl"
    label="سبب الإجازة"
    message="تراها ليلى."
  />
  <Textarea
    dir="rtl"
    label="مشاركة مع"
    message="أضف حتى خمسة أشخاص."
    placeholder="أضف شخصًا"
    state="filled"
    tags={[{ avatarSrc: "/avatars/avatar-04.jpg", label: "ليلى", removeLabel: "إزالة ليلى" }]}
    type="tags"
  />
</div>`

export function TextareaPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="textarea"
      title="Textarea"
      description="A field for typing longer text across several lines."
      tokens={tokens}
      base={{
        children: (
          <Textarea
            label="Reason for leave"
            message="Shared with Laila."
            placeholder="Write a short note"
          />
        ),
        code: baseCode,
        description:
          "A default textarea with a label, hint text, and placeholder. Every alternative below changes one axis of this component.",
      }}
      anatomy={{
        measureSelector: "[data-slot=textarea-surface]",
        options: [
          {
            id: "type",
            label: "Type",
            values: textareaModes.map((mode) => ({
              id: mode.id,
              label: mode.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: textareaStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
        ],
        render: (selection) => (
          <Textarea
            bodyText="Body text"
            placeholder={
              selection.type === "tags" ? tagsPlaceholder : "Type text here"
            }
            state={selection.state as "placeholder" | "filled" | "disabled"}
            tagInputText="Brando..."
            tags={selection.type === "tags" ? textareaDemoTags : undefined}
            type={selection.type as "default" | "tags"}
          />
        ),
      }}
      alternatives={textareaAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [note, setNote] = React.useState("")

  return (
    <Textarea
      label="Reason for leave"
      message={`${note.length} of 60 characters`}
      onChange={(event) => setNote(event.target.value)}
      placeholder="Write a short note"
      value={note}
    />
  )
}

function TagsExample() {
  const [people, setPeople] = React.useState<TextareaTag[]>([
    { avatarSrc: castPortrait("Laila Mansour"), label: "Laila", removeLabel: "Remove Laila" },
    { avatarSrc: castPortrait("Malek Adel"), label: "Malek", removeLabel: "Remove Malek" },
  ])

  return (
    <Textarea
      label="Share with"
      message="Add up to five people."
      onRemoveTag={(_, index) =>
        setPeople((current) => current.filter((_, item) => item !== index))
      }
      placeholder="Add a person"
      state="filled"
      tags={people}
      type="tags"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const textareaAlternatives: DocAlternative[] = [
  {
    id: "default-value",
    title: "Default value",
    code: defaultValueCode,
    children: (
      <Textarea
        defaultValue={leaveNote}
        label="Reason for leave"
        message="Shared with Laila."
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <Textarea
        defaultValue={leaveNote}
        disabled
        label="Reason for leave"
        message="Shared with Laila."
      />
    ),
  },
  {
    id: "error",
    title: "Invalid",
    code: invalidCode,
    children: (
      <Textarea
        defaultValue={leaveNote}
        errorMessage="Max 60 characters."
        hasError
        label="Reason for leave"
        message="Shared with Laila."
      />
    ),
  },
  {
    id: "required",
    title: "Required",
    code: requiredCode,
    children: (
      <Textarea
        isRequired
        label="Reason for leave"
        message="Shared with Laila."
        placeholder="Write a short note"
        required
      />
    ),
  },
  {
    id: "optional",
    title: "Optional",
    code: optionalCode,
    children: (
      <Textarea
        isOptional
        label="Reason for leave"
        message="Shared with Laila."
        optionalText="(Optional)"
        placeholder="Write a short note"
      />
    ),
  },
  {
    id: "without-information-icon",
    title: "Without information icon",
    code: noInfoIconCode,
    children: (
      <Textarea
        hasInformationIcon={false}
        label="Reason for leave"
        message="Shared with Laila."
        placeholder="Write a short note"
      />
    ),
  },
  {
    id: "without-label",
    title: "Without a visible label",
    code: noLabelCode,
    children: (
      <Textarea
        aria-label="Reason for leave"
        hasLabel={false}
        placeholder="Write a short note"
      />
    ),
  },
  {
    id: "rows",
    title: "Rows",
    code: rowsCode,
    children: (
      <Textarea
        label="Reason for leave"
        message="Shared with Laila."
        placeholder="Write a short note"
        rows={5}
      />
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "tags",
    title: "Tags",
    code: tagsCode,
    children: <TagsExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-5 sm:grid-cols-2">
        <Textarea
          defaultValue="سأكون في إجازة يومي 24 و25 نوفمبر لامتحاناتي في جامعة بنها."
          dir="rtl"
          label="سبب الإجازة"
          message="تراها ليلى."
        />
        <Textarea
          dir="rtl"
          label="مشاركة مع"
          message="أضف حتى خمسة أشخاص."
          placeholder="أضف شخصًا"
          state="filled"
          tags={[{ avatarSrc: castPortrait("Laila Mansour"), label: "ليلى", removeLabel: "إزالة ليلى" }]}
          type="tags"
        />
      </div>
    ),
  },
]
