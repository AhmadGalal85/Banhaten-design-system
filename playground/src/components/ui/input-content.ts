import type * as React from "react"

type InputVisualState = "default" | "filled" | "focused" | "error" | "disabled"
type InputKind =
  | "default"
  | "shortcut"
  | "add-on"
  | "inline-add-on"
  | "tags"
  | "inline-tags"
  | "trailing-dropdown"
  | "leading-dropdown"
  | "quantity"
  | "quantity-2"
  | "trailing-button"
  | "leading-button"

type InputTag = {
  id?: string
  label: React.ReactNode
}

type InputDirection = "ltr" | "rtl"

const inputCopy = {
  addOn: {
    leading: "https://",
    trailing: ".com",
  },
  button: "Button",
  errorMessage: {
    ltr: "Error message",
    rtl: "\u0631\u0633\u0627\u0644\u0629 \u062e\u0637\u0623",
  },
  label: {
    ltr: "Label",
    rtl: "\u0645\u0644\u0635\u0642",
  },
  message: {
    ltr: "This is a hint text",
    rtl: "\u0647\u0630\u0627 \u0646\u0635 \u062a\u0644\u0645\u064a\u062d.",
  },
  optionalText: {
    ltr: "(Optional)",
    rtl: "(\u062e\u064a\u0627\u0631\u064a)",
  },
  placeholder: {
    default: {
      ltr: "Placeholder",
      rtl: "\u0627\u0644\u0646\u0635",
    },
    tags: {
      ltr: "Add tag",
      rtl: "\u0623\u0636\u0641 \u0648\u0633\u0645",
    },
  },
  quantityLabel: "1",
  shortcut: "\u2318K",
  value: {
    ltr: "Text here",
    rtl: "\u0646\u0635 \u0647\u0646\u0627",
  },
} as const

const inputDefaultTags = {
  inline: {
    ltr: [
      { label: inputCopy.label.ltr },
      { label: inputCopy.label.ltr },
      { label: inputCopy.label.ltr },
    ],
    rtl: [
      { label: inputCopy.label.rtl },
      { label: inputCopy.label.rtl },
      { label: inputCopy.label.rtl },
    ],
  },
  standalone: {
    ltr: [{ label: inputCopy.label.ltr }],
    rtl: [{ label: inputCopy.label.rtl }],
  },
} satisfies Record<"inline" | "standalone", Record<InputDirection, InputTag[]>>

function getInputPlaceholder({
  isRtl,
  isTagInput,
  placeholder,
  rtlPlaceholder,
}: {
  isRtl: boolean
  isTagInput: boolean
  placeholder?: string
  rtlPlaceholder?: string
}) {
  if (placeholder) return placeholder
  if (isRtl && rtlPlaceholder) return rtlPlaceholder

  return inputCopy.placeholder[isTagInput ? "tags" : "default"][
    isRtl ? "rtl" : "ltr"
  ]
}

function getInputHelperText({
  errorMessage,
  isInvalid,
  isRtl,
  message,
  rtlErrorMessage,
  rtlMessage,
}: {
  errorMessage: React.ReactNode
  isInvalid: boolean
  isRtl: boolean
  message: React.ReactNode
  rtlErrorMessage: React.ReactNode
  rtlMessage: React.ReactNode
}) {
  if (isInvalid) return isRtl ? rtlErrorMessage : errorMessage

  return isRtl ? rtlMessage : message
}

function getInputTags({
  isRtl,
  kind,
  state,
  tags,
}: {
  isRtl: boolean
  kind: InputKind
  state: InputVisualState
  tags?: InputTag[]
}) {
  const shouldShow = state !== "default" || Boolean(tags?.length)

  if (!shouldShow) {
    return { inline: [], inside: [] }
  }

  if (kind === "tags") {
    return {
      inline: [],
      inside: tags || inputDefaultTags.standalone[isRtl ? "rtl" : "ltr"],
    }
  }

  if (kind === "inline-tags") {
    return {
      inline: tags || inputDefaultTags.inline[isRtl ? "rtl" : "ltr"],
      inside: [],
    }
  }

  return { inline: [], inside: [] }
}

function getInputDefaultValue({
  defaultValue,
  isRtl,
  isTagInput,
  rtlValueText,
  state,
  value,
  valueText,
}: {
  defaultValue?: string | number | readonly string[]
  isRtl: boolean
  isTagInput: boolean
  rtlValueText: string
  state: InputVisualState
  value?: string | number | readonly string[]
  valueText: string
}) {
  if (value !== undefined || defaultValue !== undefined) return defaultValue
  if (isTagInput) return undefined
  if (state !== "filled") return undefined

  return isRtl ? rtlValueText : valueText
}

export {
  getInputDefaultValue,
  getInputHelperText,
  getInputPlaceholder,
  getInputTags,
  inputCopy,
}
export type { InputKind, InputTag, InputVisualState }
