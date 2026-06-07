import * as React from "react"
import { ChevronRightIcon, PlusIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Checkbox, CheckboxCard } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import {
  Menu,
  MenuCaption,
  MenuItem,
  MenuItemAction,
  MenuItemAvatar,
  MenuItemBadge,
  MenuItemDescription,
  MenuItemIcon,
  MenuItemMeta,
  MenuItemSwitch,
  MenuItemText,
  MenuItemTitle,
  MenuLabel,
  MenuProgress,
  MenuSeparator,
} from "@/components/ui/menu"
import { RadioCard } from "@/components/ui/radio-card"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { SocialButton } from "@/components/ui/social-button"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import { accordionVariants } from "../../accordion-spec"
import { avatarSizes } from "../../avatar-spec"
import { badgeColors, badgeStyles } from "../../badge-spec"
import { buttonVariants } from "../../button-spec"
import {
  buttonGroupDirections,
  type ButtonGroupDirection,
  type ButtonGroupMode,
  type ButtonGroupSize,
} from "../../button-group-spec"
import { menuDirections, type MenuDirection, type MenuItemKind, type MenuItemState } from "../../menu-spec"
import {
  type RadioCardDirection,
  type RadioCardState,
  type RadioCardType,
} from "../../radio-card-spec"
import { socialButtonPlatforms } from "../../social-button-spec"
import { tagStates, tagTypes, type TagSize, type TagState, type TagType } from "../../tag-spec"
import type { Direction } from "../types"

function UserLineIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M4 22A8 8 0 0 1 20 22H18A6 6 0 0 0 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
      />
    </svg>
  )
}

function RadioCardPreview({
  type,
  state,
  direction,
  dataAudit = false,
}: {
  type: RadioCardType
  state: RadioCardState
  direction: RadioCardDirection
  dataAudit?: boolean
}) {
  return (
    <RadioCard
      data-audit-radio-card={dataAudit ? true : undefined}
      checked={state === "active"}
      direction={direction}
      disabled={state === "disabled"}
      inputProps={{ readOnly: true }}
      state={state}
      type={type}
    />
  )
}

const buttonGroupStates = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "pressed", label: "Pressed" },
  { id: "active", label: "Active" },
  { id: "focused", label: "Focused" },
  { id: "disabled", label: "Disabled" },
] as const

type ButtonGroupState = (typeof buttonGroupStates)[number]["id"]

function ButtonGroupPreview({
  size,
  mode,
  direction,
  state = "default",
  dataAudit = false,
}: {
  size: ButtonGroupSize
  mode: ButtonGroupMode
  direction: ButtonGroupDirection
  state?: ButtonGroupState
  dataAudit?: boolean
}) {
  const label = getButtonGroupLabel(direction)
  const forcedState = state === "default" ? undefined : state
  const disabled = state === "disabled"
  const pressed = state === "active"

  return (
    <ButtonGroup
      aria-label={`${direction} ${mode} button group`}
      data-audit-button-group={dataAudit ? true : undefined}
      data-direction={direction}
      dir={direction}
      mode={mode}
      size={size}
    >
      {Array.from({ length: 7 }).map((_, index) => (
        <ButtonGroupItem
          key={`${direction}-${mode}-${size}-${index}`}
          aria-label={mode === "iconOnly" ? `Action ${index + 1}` : undefined}
          aria-pressed={pressed || undefined}
          disabled={disabled}
          state={forcedState}
        >
          <PlusIcon data-icon="inline-start" />
          {mode === "default" ? label : null}
          {mode === "default" ? <PlusIcon data-icon="inline-end" /> : null}
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  )
}

function getButtonGroupLabel(direction: ButtonGroupDirection) {
  return (
    buttonGroupDirections.find((item) => item.id === direction)?.text ||
    "Button"
  )
}

function MenuPreview({
  dataAudit = false,
  direction,
  kind,
  state = "default",
}: {
  dataAudit?: boolean
  direction: MenuDirection
  kind: MenuItemKind
  state?: MenuItemState
}) {
  const text = getMenuText(direction)
  const support = getMenuSupportText(direction)
  const action = getMenuActionText(direction)
  const isDisabled = state === "disabled"
  const auditProps = dataAudit
    ? {
        "data-audit-menu-item": true,
      }
    : {}

  if (kind === "label") {
    return (
      <div dir={direction}>
        <Menu aria-label={`${direction} label menu`} width="action">
          <MenuLabel
            {...auditProps}
            data-kind="label"
            data-state="default"
            caption="Caption"
            label="Label"
          />
        </Menu>
      </div>
    )
  }

  if (kind === "caption") {
    return (
      <div dir={direction}>
        <Menu aria-label={`${direction} caption menu`} width="action">
          <MenuCaption
            {...auditProps}
            data-kind="caption"
            data-state="default"
          >
            Lorem ipsum dolor sit amet
          </MenuCaption>
        </Menu>
      </div>
    )
  }

  if (kind === "divider") {
    return (
      <div dir={direction}>
        <Menu aria-label={`${direction} divider menu`}>
          <MenuSeparator
            {...auditProps}
            data-kind="divider"
            data-state="default"
          />
        </Menu>
      </div>
    )
  }

  return (
    <div dir={direction}>
      <Menu aria-label={`${direction} ${kind} menu`} width={getMenuWidth(kind)}>
        <MenuItem
          {...auditProps}
          disabled={isDisabled}
          kind={getMenuComponentKind(kind)}
          state={state}
        >
          {kind === "progress" ? (
            <MenuProgress
              label={direction === "rtl" ? "\u0639\u0646\u0648\u0627\u0646" : "Label"}
              optional={
                direction === "rtl"
                  ? "\u0028\u0627\u062e\u062a\u064a\u0627\u0631\u064a\u0029"
                  : "(Optional)"
              }
            />
          ) : kind === "button" ? (
            action
          ) : (
            <>
              <MenuItemIcon>
                <PlusIcon />
              </MenuItemIcon>
              {kind === "multiline" ? (
                <MenuItemAvatar size="lg">AG</MenuItemAvatar>
              ) : (
                <MenuItemAvatar>AG</MenuItemAvatar>
              )}
              <MenuItemText>
                <MenuItemTitle>{text}</MenuItemTitle>
                {kind !== "default" ? (
                  <MenuItemDescription>{support}</MenuItemDescription>
                ) : null}
              </MenuItemText>
              {kind === "action" ? (
                <MenuItemAction>{action}</MenuItemAction>
              ) : (
                <>
                  <MenuItemSwitch active={state === "hover"} />
                  <MenuItemBadge>Badge</MenuItemBadge>
                  <MenuItemMeta>
                    {direction === "rtl"
                      ? "\u0627\u0644\u0646\u0635 \u0627\u0644\u0623\u064a\u0645\u0646"
                      : "Text Right"}
                  </MenuItemMeta>
                  <MenuItemIcon position="trailing">
                    <ChevronRightIcon data-rtl-flip="true" />
                  </MenuItemIcon>
                </>
              )}
            </>
          )}
        </MenuItem>
      </Menu>
    </div>
  )
}

function supportsMenuItemState(kind: MenuItemKind, state: MenuItemState) {
  if (state === "default") {
    return true
  }

  return kind === "default" || kind === "multiline" || kind === "action"
}

function getMenuWidth(kind: MenuItemKind): "menu" | "default" | "multiline" | "action" {
  if (kind === "default") return "default"
  if (kind === "multiline") return "multiline"
  if (kind === "action" || kind === "label" || kind === "caption") return "action"
  return "menu"
}

function getMenuComponentKind(
  kind: MenuItemKind
): "default" | "multiline" | "action" | "progress" | "button" {
  if (kind === "multiline") return "multiline"
  if (kind === "action") return "action"
  if (kind === "progress") return "progress"
  if (kind === "button") return "button"
  return "default"
}

function getMenuText(direction: MenuDirection) {
  return (
    menuDirections.find((item) => item.id === direction)?.text || "Text item"
  )
}

function getMenuSupportText(direction: MenuDirection) {
  return (
    menuDirections.find((item) => item.id === direction)?.support ||
    "Supporting text"
  )
}

function getMenuActionText(direction: MenuDirection) {
  return (
    menuDirections.find((item) => item.id === direction)?.action || "Button"
  )
}

function TagPreview({
  children,
  dataAudit = false,
  direction = "ltr",
  showCloseButton = false,
  size = "md",
  state = "default",
  type = "simple",
}: {
  children?: React.ReactNode
  dataAudit?: boolean
  direction?: Direction
  showCloseButton?: boolean
  size?: TagSize
  state?: TagState
  type?: TagType
}) {
  return (
    <Tag
      data-audit-tag={dataAudit ? true : undefined}
      avatar="AG"
      dir={direction}
      icon={<PlusIcon aria-hidden="true" />}
      showCloseButton={showCloseButton}
      size={size}
      state={state}
      type={type}
    >
      {children ?? (direction === "rtl" ? "ملصق" : "Label")}
    </Tag>
  )
}

export function AuditSampleSurface() {
  return (
    <div className="mt-5 rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Rendered Samples</h3>

      <div className="mt-4 grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {buttonVariants.map((variant) => (
            <Button
              key={variant.id}
              data-audit-button
              data-variant={variant.id}
              data-size="default"
              variant={variant.id}
            >
              {variant.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {badgeColors.map((color) => (
            <React.Fragment key={`audit-badge-${color.id}`}>
              {badgeStyles.map((style) => (
                <Badge
                  key={`${style.id}-${color.id}`}
                  data-audit-badge
                  badgeStyle={style.id}
                  color={color.id}
                >
                  {color.label}
                </Badge>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tagTypes.map((type) => (
            <TagPreview
              key={`audit-tag-${type.id}`}
              dataAudit
              showCloseButton
              type={type.id}
            />
          ))}
          {tagStates.map((state) => (
            <TagPreview
              key={`audit-tag-state-${state.id}`}
              dataAudit
              state={state.id}
            >
              {state.label}
            </TagPreview>
          ))}
          <TagPreview dataAudit direction="rtl" showCloseButton type="dot">
            ملصق
          </TagPreview>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {socialButtonPlatforms.slice(0, 3).map((platform) => (
            <React.Fragment key={`audit-social-${platform.id}`}>
              <SocialButton
                data-audit-social-button
                platform={platform.id}
              />
              <SocialButton
                data-audit-social-button
                platform={platform.id}
                variant="outline"
              />
              <SocialButton
                data-audit-social-button
                platform={platform.id}
                size="icon"
              />
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-wrap items-start gap-4">
          <Textarea />
          <Textarea hasError state="filled" />
          <Textarea state="focused" type="tags" />
          <Textarea rtl state="filled" />
        </div>

        <div className="flex flex-wrap items-start gap-4">
          <Select value="Username">
            <SelectMenuItem itemType="avatar" label="Select user" addonText="Active" />
            <SelectMenuItem itemType="payment" label="Payment method" selected />
          </Select>
          <Select state="error" />
          <Select variant="soft" state="filled" value="Company" />
          <Select rtl state="focused" value="\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645">
            <SelectMenuItem
              dir="rtl"
              itemType="company"
              label="\u0634\u0631\u0643\u0629"
              addonText="\u0625\u0636\u0627\u0641\u0629 \u0646\u0635"
              selected
            />
            <SelectMenuItem
              dir="rtl"
              itemType="dot"
              label="\u062d\u0627\u0644\u0629"
              addonText="\u0645\u062a\u0635\u0644"
              selectionType="checkbox"
              selected
            />
          </Select>
        </div>

        <div className="grid gap-3">
          <ButtonGroupPreview
            dataAudit
            direction="ltr"
            mode="default"
            size="md"
          />
          <div dir="rtl">
            <ButtonGroupPreview
              dataAudit
              direction="rtl"
              mode="default"
              size="sm"
            />
          </div>
          <ButtonGroupPreview
            dataAudit
            direction="ltr"
            mode="iconOnly"
            size="xs"
          />
        </div>

        <div className="flex flex-wrap items-start gap-4">
          <MenuPreview
            dataAudit
            direction="ltr"
            kind="default"
            state="default"
          />
          <MenuPreview
            dataAudit
            direction="ltr"
            kind="multiline"
            state="hover"
          />
          <MenuPreview dataAudit direction="rtl" kind="progress" />
        </div>

        <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)]">
          <div className="flex flex-wrap items-center gap-4">
            <Checkbox data-audit-checkbox checked aria-label="Audit checked" />
            <Checkbox data-audit-checkbox aria-label="Audit unchecked" />
            <Checkbox
              data-audit-checkbox
              disabled
              aria-label="Audit disabled"
            />
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            <CheckboxCard
              data-audit-checkbox
              checked
              label="Label"
              description="checkbox card description"
              media={<UserLineIcon />}
            />
            <CheckboxCard
              data-audit-checkbox
              visualState="disabled"
              label="Label"
              description="checkbox card description"
            />
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-4">
          <RadioCardPreview
            dataAudit
            direction="ltr"
            state="default"
            type="with-icon"
          />
          <RadioCardPreview
            dataAudit
            direction="ltr"
            state="active"
            type="payment"
          />
          <RadioCardPreview
            dataAudit
            direction="rtl"
            state="hover"
            type="company-icon"
          />
          <RadioCardPreview
            dataAudit
            direction="rtl"
            state="disabled"
            type="radio-label"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="grid gap-4">
            <Divider data-audit-divider />
            <Divider data-audit-divider type="dotted" />
          </div>
          <div className="flex h-[var(--bh-space-15xl-224)] gap-6">
            <Divider data-audit-divider direction="vertical" type="dotted" />
            <Divider data-audit-divider direction="vertical" />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {accordionVariants.map((variant) => (
            <Accordion
              key={variant.id}
              data-audit-accordion
              data-variant={variant.id}
              data-size="default"
              type="single"
              collapsible
              defaultValue={`${variant.id}-audit`}
              variant={variant.id}
            >
              <AccordionItem value={`${variant.id}-audit`}>
                <AccordionTrigger>{variant.label}</AccordionTrigger>
                <AccordionContent>
                  Audit source for computed values.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {avatarSizes.map((size) => (
            <Avatar
              key={size.id}
              data-audit-avatar
              data-size={size.id}
              size={size.id}
            >
              <AvatarFallback size={size.id}>
                {size.id === "xl" ? "XL" : size.label.slice(0, 2)}
              </AvatarFallback>
              <AvatarBadge />
            </Avatar>
          ))}
        </div>
      </div>
    </div>
  )
}
