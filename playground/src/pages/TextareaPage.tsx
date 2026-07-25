import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Textarea } from "@/components/ui/textarea"
import { textareaModes, textareaStates } from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

const textareaDemoTags = [{ label: "Label", removeLabel: "Remove tag" }]
const textareaDemoRtlTags = [{ label: "ملصق", removeLabel: "إزالة وسم" }]

const textareaDemoProps = {
  bodyText:
    "Our advanced inference infrastructure provides extremely short response.",
  errorMessage: "Error message",
  label: "Label",
  message: "This is a hint text",
  optionalText: "(Optional)",
  placeholder: "Type text here",
  tagInputText: "Brando...",
}

const textareaRtlDemoProps = {
  bodyText:
    "توفر بنيتنا التحتية المتقدمة للإستدلال أوقات استجابة قصيرة للغاية.",
  errorMessage: "رسالة خطأ",
  label: "ملصق",
  message: "نص توضيحي",
  optionalText: "(خياري)",
  placeholder: "اكتب النص هنا",
  tagInputText: "براندو...",
}

const tagsPlaceholder = "Add tags"
const rtlTagsPlaceholder = "إضافة العلامات"

const baseCode = `import { Textarea } from "@/components/ui/textarea"

export function TextareaBase() {
  return (
    <Textarea
      label="Label"
      message="This is a hint text"
      placeholder="Type text here"
    />
  )
}`

const demoPropsCode = `const demoProps = {
  bodyText:
    "Our advanced inference infrastructure provides extremely short response.",
  errorMessage: "Error message",
  label: "Label",
  message: "This is a hint text",
  optionalText: "(Optional)",
  placeholder: "Type text here",
  tagInputText: "Brando...",
}`

const statesCode = `${demoPropsCode}

<div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  <Textarea {...demoProps} state="placeholder" />
  <Textarea {...demoProps} state="filled" />
  <Textarea {...demoProps} state="disabled" />
</div>`

const tagsCode = `const demoTags = [{ label: "Label", removeLabel: "Remove tag" }]

<div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  <Textarea
    {...demoProps}
    placeholder="Add tags"
    state="placeholder"
    tags={demoTags}
    type="tags"
  />
  <Textarea
    {...demoProps}
    placeholder="Add tags"
    state="filled"
    tags={demoTags}
    type="tags"
  />
  <Textarea
    {...demoProps}
    placeholder="Add tags"
    state="disabled"
    tags={demoTags}
    type="tags"
  />
</div>`

const errorCode = `<div className="grid gap-5 sm:grid-cols-2">
  <Textarea {...demoProps} hasError state="placeholder" />
  <Textarea {...demoProps} hasError state="filled" />
  <Textarea
    {...demoProps}
    hasError
    placeholder="Add tags"
    state="placeholder"
    tags={demoTags}
    type="tags"
  />
  <Textarea
    {...demoProps}
    hasError
    placeholder="Add tags"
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
    "توفر بنيتنا التحتية المتقدمة للإستدلال أوقات استجابة قصيرة للغاية.",
  errorMessage: "رسالة خطأ",
  label: "ملصق",
  message: "نص توضيحي",
  optionalText: "(خياري)",
  placeholder: "اكتب النص هنا",
  tagInputText: "براندو...",
}
const rtlTags = [{ label: "ملصق", removeLabel: "إزالة وسم" }]

<div dir="rtl" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  <Textarea {...rtlProps} dir="rtl" state="placeholder" />
  <Textarea {...rtlProps} dir="rtl" state="filled" />
  <Textarea {...rtlProps} dir="rtl" state="disabled" />
  <Textarea {...rtlProps} dir="rtl" hasError state="placeholder" />
  <Textarea {...rtlProps} dir="rtl" hasError state="filled" />
  <Textarea
    {...rtlProps}
    dir="rtl"
    placeholder="إضافة العلامات"
    state="placeholder"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlProps}
    dir="rtl"
    placeholder="إضافة العلامات"
    state="filled"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlProps}
    dir="rtl"
    placeholder="إضافة العلامات"
    state="disabled"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlProps}
    dir="rtl"
    hasError
    placeholder="إضافة العلامات"
    state="placeholder"
    tags={rtlTags}
    type="tags"
  />
  <Textarea
    {...rtlProps}
    dir="rtl"
    hasError
    placeholder="إضافة العلامات"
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
            label="Label"
            message="This is a hint text"
            placeholder="Type text here"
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
          {...textareaDemoProps}
          placeholder={tagsPlaceholder}
          state="placeholder"
          tags={textareaDemoTags}
          type="tags"
        />
        <Textarea
          {...textareaDemoProps}
          placeholder={tagsPlaceholder}
          state="filled"
          tags={textareaDemoTags}
          type="tags"
        />
        <Textarea
          {...textareaDemoProps}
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
          {...textareaDemoProps}
          hasError
          placeholder={tagsPlaceholder}
          state="placeholder"
          tags={textareaDemoTags}
          type="tags"
        />
        <Textarea
          {...textareaDemoProps}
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
          {...textareaRtlDemoProps}
          dir="rtl"
          placeholder={rtlTagsPlaceholder}
          state="placeholder"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlDemoProps}
          dir="rtl"
          placeholder={rtlTagsPlaceholder}
          state="filled"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlDemoProps}
          dir="rtl"
          placeholder={rtlTagsPlaceholder}
          state="disabled"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlDemoProps}
          dir="rtl"
          hasError
          placeholder={rtlTagsPlaceholder}
          state="placeholder"
          tags={textareaDemoRtlTags}
          type="tags"
        />
        <Textarea
          {...textareaRtlDemoProps}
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
