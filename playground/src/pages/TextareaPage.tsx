import { castPortrait } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Textarea } from "@/components/ui/textarea"
import { textareaModes, textareaStates } from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

// Tag chips carry a library portrait, the way Figma's Textarea tags do.
const textareaDemoTags = [
  { avatarSrc: castPortrait("Laila Mansour"), label: "Laila", removeLabel: "Remove Laila" },
]
const textareaDemoRtlTags = [
  { avatarSrc: castPortrait("Laila Mansour"), label: "ليلى", removeLabel: "إزالة ليلى" },
]

const textareaDemoProps = {
  bodyText:
    "I’m off on 24 and 25 November for my exams at Banha University.",
  errorMessage: "Max 60 characters.",
  label: "Reason for leave",
  message: "Shared with Laila Mansour.",
  optionalText: "(Optional)",
  placeholder: "Write a short note",
  tagInputText: "Menna Ha...",
}

// Tags mode tells its own story, as in Figma: the people the note is shared with.
const textareaTagDemoProps = {
  ...textareaDemoProps,
  errorMessage: "Pick someone from the list.",
  label: "Share with",
  message: "Add up to five people.",
}

const textareaRtlDemoProps = {
  bodyText:
    "سأكون في إجازة يومي 24 و25 نوفمبر لامتحاناتي في جامعة بنها.",
  errorMessage: "الحد الأقصى 60 حرفًا.",
  label: "سبب الإجازة",
  message: "تراها ليلى منصور.",
  optionalText: "(اختياري)",
  placeholder: "اكتب ملاحظة قصيرة",
  tagInputText: "منة حس...",
}

const textareaRtlTagDemoProps = {
  ...textareaRtlDemoProps,
  errorMessage: "اختر شخصًا من القائمة.",
  label: "مشاركة مع",
  message: "أضف حتى خمسة أشخاص.",
}

const tagsPlaceholder = "Add a person"
const rtlTagsPlaceholder = "أضف شخصًا"

const baseCode = `import { Textarea } from "@/components/ui/textarea"

export function TextareaBase() {
  return (
    <Textarea
      label="Reason for leave"
      message="Shared with Laila Mansour."
      placeholder="Write a short note"
    />
  )
}`

const demoPropsCode = `const demoProps = {
  bodyText:
    "I’m off on 24 and 25 November for my exams at Banha University.",
  errorMessage: "Max 60 characters.",
  label: "Reason for leave",
  message: "Shared with Laila Mansour.",
  optionalText: "(Optional)",
  placeholder: "Write a short note",
  tagInputText: "Menna Ha...",
}`

const statesCode = `${demoPropsCode}

<div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  <Textarea {...demoProps} state="placeholder" />
  <Textarea {...demoProps} state="filled" />
  <Textarea {...demoProps} state="disabled" />
</div>`

const tagsCode = `const demoTags = [{ avatarSrc: castPortrait("Laila Mansour"), label: "Laila", removeLabel: "Remove Laila" }]
const tagProps = {
  ...demoProps,
  errorMessage: "Pick someone from the list.",
  label: "Share with",
  message: "Add up to five people.",
}

<div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  <Textarea
    {...tagProps}
    placeholder="Add a person"
    state="placeholder"
    tags={demoTags}
    type="tags"
  />
  <Textarea
    {...tagProps}
    placeholder="Add a person"
    state="filled"
    tags={demoTags}
    type="tags"
  />
  <Textarea
    {...tagProps}
    placeholder="Add a person"
    state="disabled"
    tags={demoTags}
    type="tags"
  />
</div>`

const errorCode = `<div className="grid gap-5 sm:grid-cols-2">
  <Textarea {...demoProps} hasError state="placeholder" />
  <Textarea {...demoProps} hasError state="filled" />
  <Textarea
    {...tagProps}
    hasError
    placeholder="Add a person"
    state="placeholder"
    tags={demoTags}
    type="tags"
  />
  <Textarea
    {...tagProps}
    hasError
    placeholder="Add a person"
    state="filled"
    tags={demoTags}
    type="tags"
  />
</div>`

const labelCode = `<div className="grid gap-5 sm:grid-cols-2">
  <Textarea {...demoProps} isRequired />
  <Textarea {...demoProps} isOptional />
  <Textarea {...demoProps} hasInformationIcon={false} />
  <Textarea {...demoProps} hasLabel={false} hasHelperText={false} />
</div>`

const rtlCode = `const rtlProps = {
  bodyText:
    "سأكون في إجازة يومي 24 و25 نوفمبر لامتحاناتي في جامعة بنها.",
  errorMessage: "الحد الأقصى 60 حرفًا.",
  label: "سبب الإجازة",
  message: "تراها ليلى منصور.",
  optionalText: "(اختياري)",
  placeholder: "اكتب ملاحظة قصيرة",
  tagInputText: "منة حس...",
}
const rtlTagProps = {
  ...rtlProps,
  errorMessage: "اختر شخصًا من القائمة.",
  label: "مشاركة مع",
  message: "أضف حتى خمسة أشخاص.",
}
const rtlTags = [{ avatarSrc: castPortrait("Laila Mansour"), label: "ليلى", removeLabel: "إزالة ليلى" }]

<div dir="rtl" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  <Textarea {...rtlProps} dir="rtl" state="placeholder" />
  <Textarea {...rtlProps} dir="rtl" state="filled" />
  <Textarea {...rtlProps} dir="rtl" state="disabled" />
  <Textarea {...rtlProps} dir="rtl" hasError state="placeholder" />
  <Textarea {...rtlProps} dir="rtl" hasError state="filled" />
  <Textarea
    {...rtlTagProps}
    dir="rtl"
    placeholder="أضف شخصًا"
    state="placeholder"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlTagProps}
    dir="rtl"
    placeholder="أضف شخصًا"
    state="filled"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlTagProps}
    dir="rtl"
    placeholder="أضف شخصًا"
    state="disabled"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlTagProps}
    dir="rtl"
    hasError
    placeholder="أضف شخصًا"
    state="placeholder"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlTagProps}
    dir="rtl"
    hasError
    placeholder="أضف شخصًا"
    state="filled"
    tags={rtlTags}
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
      description="Multi-line text control from Figma node 204:38558: default and tags modes, label and helper text, placeholder, filled, disabled, and error states, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: (
          <Textarea
            label="Reason for leave"
            message="Shared with Laila Mansour."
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

const textareaAlternatives: DocAlternative[] = [
  {
    id: "states",
    title: "States",
    description:
      "Placeholder, filled, and disabled for the default mode. Disabled swaps the surface and border to the disabled aliases and hides the focus ring.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <Textarea {...textareaDemoProps} state="placeholder" />
        <Textarea {...textareaDemoProps} state="filled" />
        <Textarea {...textareaDemoProps} state="disabled" />
      </div>
    ),
  },
  {
    id: "tags",
    title: "Tags mode",
    description:
      "`type=\"tags\"` renders removable chips above a single-line input; chips only appear in the filled and disabled states.",
    code: tagsCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <Textarea
          {...textareaTagDemoProps}
          placeholder={tagsPlaceholder}
          state="placeholder"
          tags={textareaDemoTags}
          type="tags"
        />
        <Textarea
          {...textareaTagDemoProps}
          placeholder={tagsPlaceholder}
          state="filled"
          tags={textareaDemoTags}
          type="tags"
        />
        <Textarea
          {...textareaTagDemoProps}
          placeholder={tagsPlaceholder}
          state="disabled"
          tags={textareaDemoTags}
          type="tags"
        />
      </div>
    ),
  },
  {
    id: "error",
    title: "Error",
    description:
      "`hasError` swaps the border to the danger alias, sets `aria-invalid` on the control, and replaces the hint with the error message. Figma defines it for placeholder and filled only.",
    code: errorCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <Textarea {...textareaDemoProps} hasError state="placeholder" />
        <Textarea {...textareaDemoProps} hasError state="filled" />
        <Textarea
          {...textareaTagDemoProps}
          hasError
          placeholder={tagsPlaceholder}
          state="placeholder"
          tags={textareaDemoTags}
          type="tags"
        />
        <Textarea
          {...textareaTagDemoProps}
          hasError
          placeholder={tagsPlaceholder}
          state="filled"
          tags={textareaDemoTags}
          type="tags"
        />
      </div>
    ),
  },
  {
    id: "label-and-helper",
    title: "Label and helper",
    description:
      "Required marker, optional suffix, the label information icon, and the bare surface with both the label and helper row removed.",
    code: labelCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <Textarea {...textareaDemoProps} isRequired />
        <Textarea {...textareaDemoProps} isOptional />
        <Textarea {...textareaDemoProps} hasInformationIcon={false} />
        <Textarea
          {...textareaDemoProps}
          hasHelperText={false}
          hasLabel={false}
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "The full Arabic matrix: default and tags modes across placeholder, filled, disabled, and the supported error rows, all mirrored from logical properties.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <Textarea {...textareaRtlDemoProps} dir="rtl" state="placeholder" />
        <Textarea {...textareaRtlDemoProps} dir="rtl" state="filled" />
        <Textarea {...textareaRtlDemoProps} dir="rtl" state="disabled" />
        <Textarea
          {...textareaRtlDemoProps}
          dir="rtl"
          hasError
          state="placeholder"
        />
        <Textarea {...textareaRtlDemoProps} dir="rtl" hasError state="filled" />
        <Textarea
          {...textareaRtlTagDemoProps}
          dir="rtl"
          placeholder={rtlTagsPlaceholder}
          state="placeholder"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlTagDemoProps}
          dir="rtl"
          placeholder={rtlTagsPlaceholder}
          state="filled"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlTagDemoProps}
          dir="rtl"
          placeholder={rtlTagsPlaceholder}
          state="disabled"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlTagDemoProps}
          dir="rtl"
          hasError
          placeholder={rtlTagsPlaceholder}
          state="placeholder"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlTagDemoProps}
          dir="rtl"
          hasError
          placeholder={rtlTagsPlaceholder}
          state="filled"
          tags={textareaDemoRtlTags}
          type="tags"
        />
      </div>
    ),
  },
]
