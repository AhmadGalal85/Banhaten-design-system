import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

type TextareaState = "placeholder" | "filled" | "focused" | "disabled"
type TextareaType = "default" | "tags"

type TextareaTag = {
  id?: string
  label: React.ReactNode
  avatar?: React.ReactNode
  avatarSrc?: string
  removeLabel?: string
}

type TextareaProps = Omit<
  React.ComponentProps<"textarea">,
  "children" | "className" | "dir"
> & {
  className?: string
  textareaClassName?: string
  labelClassName?: string
  helperClassName?: string
  surfaceClassName?: string
  bodyText?: string
  errorMessage?: string
  hasError?: boolean
  hasHelperText?: boolean
  hasInformationIcon?: boolean
  hasLabel?: boolean
  hasHelperIcon?: boolean
  isOptional?: boolean
  isRequired?: boolean
  label?: string
  optionalText?: string
  message?: string
  onRemoveTag?: (tag: TextareaTag, index: number) => void
  rtl?: boolean
  rtlBodyText?: string
  rtlErrorMessage?: string
  rtlLabel?: string
  rtlMessage?: string
  rtlOptionalText?: string
  state?: TextareaState
  tags?: TextareaTag[]
  tagInputText?: string
  type?: TextareaType
  dir?: "ltr" | "rtl" | "auto"
}

const defaultTags: TextareaTag[] = [{ label: "Label" }]
const defaultRtlTags: TextareaTag[] = [{ label: "\u0645\u0644\u0635\u0642" }]

const textareaRoot = cva(
  "grid w-[var(--bh-textarea-width)] max-w-full gap-[var(--bh-textarea-gap)]"
)

const textareaSurface = cva(
  [
    "relative flex w-full rounded-[var(--bh-textarea-radius)] border border-solid border-transparent",
    "min-h-[var(--bh-textarea-min-height)] p-[var(--bh-textarea-padding)]",
    "transition-[background-color,border-color,box-shadow]",
    "[--bh-textarea-border:var(--bh-border-input)] [--shadow-textarea:inset_0px_0px_0px_1px_var(--bh-textarea-border,var(--bh-border-input)),var(--shadow-component-default)]",
    "after:pointer-events-none after:absolute after:inset-[-1px] after:rounded-[var(--bh-textarea-radius)] after:border-4 after:border-[var(--bh-border-focus)] after:opacity-0 after:content-['']",
    "focus-within:after:opacity-[var(--bh-opacity-30)]",
  ],
  {
    variants: {
      type: {
        default: "items-start",
        tags: "items-start gap-[var(--bh-textarea-gap)]",
      },
      state: {
        placeholder:
          "bg-[var(--bh-interactive-input-default)] [box-shadow:var(--shadow-textarea)]",
        filled:
          "bg-[var(--bh-interactive-input-default)] [box-shadow:var(--shadow-textarea)]",
        focused:
          "border-[var(--bh-border-focus)] bg-[var(--bh-interactive-input-default)] [box-shadow:none] after:opacity-[var(--bh-opacity-30)]",
        disabled:
          "border-[var(--bh-border-disabled)] bg-[var(--bh-interactive-input-disabled)] [box-shadow:none] after:hidden",
      },
      invalid: {
        true:
          "[--bh-textarea-border:var(--bh-border-danger-strong)] [box-shadow:var(--shadow-textarea)] focus-within:after:hidden",
        false: "",
      },
    },
    defaultVariants: {
      type: "default",
      state: "placeholder",
      invalid: false,
    },
  }
)

const textareaControl = cva(
  [
    "min-w-0 flex-1 resize-none border-0 bg-transparent p-0",
    "text-start text-[length:var(--bh-text-body-md-regular-font-size)]",
    "font-[var(--bh-text-body-md-regular-font-weight)]",
    "leading-[var(--bh-text-body-md-regular-line-height)]",
    "tracking-[var(--bh-text-body-md-regular-letter-spacing)]",
    "text-[var(--bh-content-default)] outline-none",
    "placeholder:text-[var(--bh-content-muted)]",
    "disabled:cursor-not-allowed disabled:text-[var(--bh-content-disabled)] disabled:placeholder:text-[var(--bh-content-disabled)]",
  ],
  {
    variants: {
      type: {
        default:
          "min-h-[calc(var(--bh-textarea-min-height)_-_var(--bh-textarea-padding)_-_var(--bh-textarea-padding))]",
        tags:
          "h-[var(--bh-text-body-md-regular-line-height)] min-h-[var(--bh-text-body-md-regular-line-height)] overflow-hidden",
      },
    },
    defaultVariants: {
      type: "default",
    },
  }
)

const textareaTag = cva(
  [
    "inline-flex h-[var(--bh-textarea-tag-height)] shrink-0 items-center",
    "gap-[var(--bh-textarea-inline-gap)] rounded-[var(--bh-control-md)] border border-solid",
    "px-[var(--bh-space-xs-4)] text-center",
    "text-[length:var(--bh-text-body-xs-medium-font-size)]",
    "font-[var(--bh-text-body-xs-medium-font-weight)]",
    "leading-[var(--bh-text-body-xs-medium-line-height)]",
    "tracking-[var(--bh-text-body-xs-medium-letter-spacing)]",
  ],
  {
    variants: {
      disabled: {
        true:
          "border-[var(--bh-border-disabled)] bg-[var(--bh-interactive-secondary-disabled)] text-[var(--bh-content-disabled)]",
        false:
          "border-[var(--bh-border-default)] bg-[var(--bh-interactive-secondary-default)] text-[var(--bh-content-default)]",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  }
)

const bodyTextByDirection = {
  ltr: "Our advanced inference infrastructure provides extremely short response.",
  rtl: "\u062a\u0648\u0641\u0631 \u0628\u0646\u064a\u062a\u0646\u0627 \u0627\u0644\u062a\u062d\u062a\u064a\u0629 \u0627\u0644\u0645\u062a\u0642\u062f\u0645\u0629 \u0644\u0644\u0625\u0633\u062a\u062f\u0644\u0627\u0644 \u0623\u0648\u0642\u0627\u062a \u0627\u0633\u062a\u062c\u0627\u0628\u0629 \u0642\u0635\u064a\u0631\u0629 \u0644\u0644\u063a\u0627\u064a\u0629.",
}

const placeholderByDirection = {
  default: {
    ltr: "Type text here",
    rtl: "\u0627\u0643\u062a\u0628 \u0627\u0644\u0646\u0635 \u0647\u0646\u0627",
  },
  tags: {
    ltr: "Add tags",
    rtl: "\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062a",
  },
}

const tagInputByDirection = {
  ltr: "Brando...",
  rtl: "\u0628\u0631\u0627\u0646\u062f\u0648...",
}

const helperByDirection = {
  ltr: "This is a hint text",
  rtl: "\u0647\u0630\u0647 \u0646\u0635 \u062a\u0644\u0645\u064a\u062d.",
}

const errorByDirection = {
  ltr: "Error message",
  rtl: "\u0631\u0633\u0627\u0644\u0629 \u062e\u0637\u0623",
}

const labelByDirection = {
  ltr: "Label",
  rtl: "\u0645\u0644\u0635\u0642",
}

const optionalByDirection = {
  ltr: "(Optional)",
  rtl: "(\u062e\u064a\u0627\u0631\u064a)",
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      textareaClassName,
      labelClassName,
      helperClassName,
      surfaceClassName,
      bodyText = bodyTextByDirection.ltr,
      defaultValue,
      dir,
      disabled,
      errorMessage = errorByDirection.ltr,
      hasError = false,
      hasHelperIcon = true,
      hasHelperText = true,
      hasInformationIcon = true,
      hasLabel = true,
      id,
      isOptional = true,
      isRequired = true,
      label = labelByDirection.ltr,
      message = helperByDirection.ltr,
      onRemoveTag,
      optionalText = optionalByDirection.ltr,
      placeholder,
      readOnly,
      required,
      rows = 2,
      rtl = false,
      rtlBodyText = bodyTextByDirection.rtl,
      rtlErrorMessage = errorByDirection.rtl,
      rtlLabel = labelByDirection.rtl,
      rtlMessage = helperByDirection.rtl,
      rtlOptionalText = optionalByDirection.rtl,
      state = "placeholder",
      tagInputText,
      tags,
      type = "default",
      value,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const textareaId = id || generatedId
    const helperId = `${textareaId}-helper`
    const textareaRef = React.useRef<HTMLTextAreaElement | null>(null)
    const resolvedDir = rtl ? "rtl" : dir
    const isRtl = resolvedDir === "rtl"
    const visualState = disabled ? "disabled" : state
    const isDisabled = visualState === "disabled"
    const isInvalid = hasError && !isDisabled
    const isTags = type === "tags"
    const selectedPlaceholder =
      placeholder || placeholderByDirection[type][isRtl ? "rtl" : "ltr"]
    const inferredDefaultValue = getInferredDefaultValue({
      bodyText,
      defaultValue,
      isRtl,
      isTags,
      rtlBodyText,
      state: visualState,
      tagInputText,
      value,
    })
    const helperText = isInvalid
      ? isRtl
        ? rtlErrorMessage
        : errorMessage
      : isRtl
        ? rtlMessage
        : message

    function focusTextarea() {
      if (!isDisabled) textareaRef.current?.focus()
    }

    function setTextareaRef(node: HTMLTextAreaElement | null) {
      textareaRef.current = node

      if (typeof ref === "function") {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    }

    return (
      <div
        data-slot="textarea-root"
        data-state={visualState}
        data-type={type}
        dir={resolvedDir}
        className={cn(textareaRoot(), className)}
      >
        {hasLabel ? (
          <TextareaLabel
            className={labelClassName}
            hasInformationIcon={hasInformationIcon}
            htmlFor={textareaId}
            isOptional={isOptional}
            isRequired={isRequired}
            label={isRtl ? rtlLabel : label}
            optionalText={isRtl ? rtlOptionalText : optionalText}
          />
        ) : null}

        <div
          data-slot="textarea-surface"
          data-state={visualState}
          data-type={type}
          aria-disabled={isDisabled || undefined}
          className={cn(
            textareaSurface({
              type,
              state: visualState,
              invalid: isInvalid,
            }),
            surfaceClassName
          )}
          onClick={focusTextarea}
        >
          {isTags && shouldRenderTags(visualState) ? (
            <TextareaTagList
              disabled={isDisabled}
              onRemoveTag={onRemoveTag}
              tags={tags || (isRtl ? defaultRtlTags : defaultTags)}
            />
          ) : null}

          <textarea
            aria-describedby={hasHelperText ? helperId : undefined}
            aria-invalid={isInvalid || undefined}
            data-slot="textarea-control"
            data-state={visualState}
            data-type={type}
            disabled={isDisabled}
            id={textareaId}
            placeholder={selectedPlaceholder}
            readOnly={readOnly}
            ref={setTextareaRef}
            required={required}
            rows={isTags ? 1 : rows}
            value={value}
            defaultValue={inferredDefaultValue}
            className={cn(textareaControl({ type }), textareaClassName)}
            {...props}
          />
        </div>

        {hasHelperText ? (
          <TextareaHelperText
            className={helperClassName}
            id={helperId}
            hasIcon={hasHelperIcon}
            type={isInvalid ? "error" : "default"}
          >
            {helperText}
          </TextareaHelperText>
        ) : null}
      </div>
    )
  }
)
Textarea.displayName = "Textarea"

function TextareaLabel({
  className,
  hasInformationIcon,
  htmlFor,
  isOptional,
  isRequired,
  label,
  optionalText,
}: {
  className?: string
  hasInformationIcon: boolean
  htmlFor: string
  isOptional: boolean
  isRequired: boolean
  label: React.ReactNode
  optionalText: React.ReactNode
}) {
  return (
    <label
      data-slot="textarea-label"
      htmlFor={htmlFor}
      className={cn(
        "flex w-full items-center gap-[var(--bh-textarea-inline-gap)]",
        "text-start",
        className
      )}
    >
      <span
        data-slot="textarea-label-text"
        dir="auto"
        className="min-w-0 shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)]"
      >
        {label}
      </span>
      {isRequired ? (
        <span
          aria-hidden="true"
          data-slot="textarea-label-required"
          className="shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-danger-default)]"
        >
          *
        </span>
      ) : null}
      {isOptional ? (
        <span
          data-slot="textarea-label-optional"
          dir="auto"
          className="min-w-0 shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {optionalText}
        </span>
      ) : null}
      {hasInformationIcon ? (
        <TextareaIcon className="text-[var(--bh-content-muted)]" type="info" />
      ) : null}
    </label>
  )
}

function TextareaHelperText({
  children,
  className,
  hasIcon,
  id,
  type,
}: {
  children: React.ReactNode
  className?: string
  hasIcon: boolean
  id: string
  type: "default" | "error"
}) {
  const isError = type === "error"

  return (
    <p
      data-slot="textarea-helper-text"
      id={id}
      className={cn(
        "flex w-full items-center gap-[var(--bh-textarea-inline-gap)]",
        "text-start text-[length:var(--bh-text-body-xs-regular-font-size)]",
        "font-[var(--bh-text-body-xs-regular-font-weight)]",
        "leading-[var(--bh-text-body-xs-regular-line-height)]",
        "tracking-[var(--bh-text-body-xs-regular-letter-spacing)]",
        isError ? "text-[var(--bh-content-danger-default)]" : "text-[var(--bh-content-subtle)]",
        className
      )}
    >
      {hasIcon ? (
        <TextareaIcon
          className={
            isError
              ? "text-[var(--bh-content-danger-default)]"
              : "text-[var(--bh-content-muted)]"
          }
          type={isError ? "error" : "info"}
        />
      ) : null}
      <span data-slot="textarea-helper-label" dir="auto" className="min-w-0 flex-1">
        {children}
      </span>
    </p>
  )
}

function TextareaTagList({
  disabled,
  onRemoveTag,
  tags,
}: {
  disabled: boolean
  onRemoveTag?: (tag: TextareaTag, index: number) => void
  tags: TextareaTag[]
}) {
  return (
    <div
      data-slot="textarea-tag-list"
      className="flex shrink-0 flex-wrap items-start gap-[var(--bh-textarea-gap)]"
    >
      {tags.map((tag, index) => (
        <TextareaTagChip
          key={tag.id || index}
          disabled={disabled}
          index={index}
          onRemoveTag={onRemoveTag}
          tag={tag}
        />
      ))}
    </div>
  )
}

function TextareaTagChip({
  disabled,
  index,
  onRemoveTag,
  tag,
}: {
  disabled: boolean
  index: number
  onRemoveTag?: (tag: TextareaTag, index: number) => void
  tag: TextareaTag
}) {
  return (
    <span
      data-slot="textarea-tag"
      className={cn(textareaTag({ disabled }))}
    >
      <TextareaTagAvatar
        avatar={tag.avatar}
        avatarSrc={tag.avatarSrc}
        disabled={disabled}
        label={tag.label}
      />
      <span data-slot="textarea-tag-label" dir="auto" className="min-w-0 whitespace-nowrap">
        {tag.label}
      </span>
      <button
        aria-label={tag.removeLabel || "Remove tag"}
        data-slot="textarea-tag-remove"
        disabled={disabled}
        type="button"
        className="flex size-[var(--bh-textarea-tag-avatar-size)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)] text-[var(--bh-content-subtle)] disabled:opacity-[var(--bh-opacity-50)]"
        onClick={(event) => {
          event.stopPropagation()
          onRemoveTag?.(tag, index)
        }}
      >
        <CloseIcon />
      </button>
    </span>
  )
}

function TextareaTagAvatar({
  avatar,
  avatarSrc,
  disabled,
  label,
}: {
  avatar?: React.ReactNode
  avatarSrc?: string
  disabled: boolean
  label: React.ReactNode
}) {
  if (avatar) {
    return (
      <span
        data-slot="textarea-tag-avatar"
        className={cn(
          "size-[var(--bh-textarea-tag-avatar-size)] shrink-0 overflow-hidden rounded-[var(--bh-radius-full)]",
          disabled && "opacity-[var(--bh-opacity-50)]"
        )}
      >
        {avatar}
      </span>
    )
  }

  return (
    <span
      data-slot="textarea-tag-avatar"
      className={cn(
        "flex size-[var(--bh-textarea-tag-avatar-size)] shrink-0 items-center justify-center overflow-hidden rounded-[var(--bh-radius-full)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-accent-blue-soft)] text-[9px] font-[var(--bh-font-weight-semibold)] leading-none text-[var(--bh-content-accent-blue-strong)]",
        disabled && "opacity-[var(--bh-opacity-50)]"
      )}
    >
      {avatarSrc ? (
        <img alt="" className="size-full object-cover" src={avatarSrc} />
      ) : (
        getAvatarInitial(label)
      )}
    </span>
  )
}

function TextareaIcon({
  className,
  type,
}: {
  className?: string
  type: "info" | "error"
}) {
  return (
    <span
      aria-hidden="true"
      data-slot={`textarea-${type}-icon`}
      className={cn(
        "flex size-[var(--bh-textarea-icon-size)] shrink-0 items-center justify-center",
        className
      )}
    >
      <svg
        className="size-[13.333px]"
        fill="none"
        focusable="false"
        viewBox="0 0 13.3333 13.3333"
      >
        {type === "error" ? <ErrorIconPath /> : <InfoIconPath />}
      </svg>
    </span>
  )
}

function ErrorIconPath() {
  return (
    <path
      d="M6.66667 13.3333C2.98477 13.3333 0 10.3485 0 6.66667C0 2.98477 2.98477 0 6.66667 0C10.3485 0 13.3333 2.98477 13.3333 6.66667C13.3333 10.3485 10.3485 13.3333 6.66667 13.3333ZM6 8.66667V10H7.33333V8.66667H6ZM6 3.33333V7.33333H7.33333V3.33333H6Z"
      fill="currentColor"
    />
  )
}

function InfoIconPath() {
  return (
    <path
      d="M6.66667 13.3333C2.98477 13.3333 0 10.3485 0 6.66667C0 2.98477 2.98477 0 6.66667 0C10.3485 0 13.3333 2.98477 13.3333 6.66667C13.3333 10.3485 10.3485 13.3333 6.66667 13.3333ZM6.66667 5C7.21893 5 7.66667 4.55229 7.66667 4C7.66667 3.44771 7.21893 3 6.66667 3C6.1144 3 5.66667 3.44771 5.66667 4C5.66667 4.55229 6.1144 5 6.66667 5ZM8 8.66667H7.33333V5.66667H5.33333V7H6V8.66667H5.33333V10H8V8.66667Z"
      fill="currentColor"
    />
  )
}

function CloseIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex size-[12px] items-center justify-center"
    >
      <svg
        className="size-[6.364px]"
        fill="none"
        focusable="false"
        viewBox="0 0 6.36398 6.36394"
      >
        <path
          d="M3.18198 2.47489L5.65688 0L6.36398 0.707105L3.88908 3.18199L6.36398 5.65684L5.65688 6.36394L3.18198 3.88909L0.70711 6.36394L0 5.65684L2.47488 3.18199L0 0.707105L0.70711 0L3.18198 2.47489Z"
          fill="currentColor"
        />
      </svg>
    </span>
  )
}

function getInferredDefaultValue({
  bodyText,
  defaultValue,
  isRtl,
  isTags,
  rtlBodyText,
  state,
  tagInputText,
  value,
}: {
  bodyText: string
  defaultValue?: string | number | readonly string[]
  isRtl: boolean
  isTags: boolean
  rtlBodyText: string
  state: TextareaState
  tagInputText?: string
  value?: string | number | readonly string[]
}) {
  if (value !== undefined || defaultValue !== undefined) return defaultValue
  if (state === "placeholder" || state === "disabled") return undefined

  if (isTags) return tagInputText || tagInputByDirection[isRtl ? "rtl" : "ltr"]

  return isRtl ? rtlBodyText : bodyText
}

function shouldRenderTags(state: TextareaState) {
  return state === "filled" || state === "focused" || state === "disabled"
}

function getAvatarInitial(label: React.ReactNode) {
  if (typeof label === "string" && label.length > 0) {
    return label.trim().slice(0, 1)
  }

  if (typeof label === "number") return String(label).slice(0, 1)

  return ""
}

export { Textarea }
export type { TextareaProps, TextareaState, TextareaTag, TextareaType }
