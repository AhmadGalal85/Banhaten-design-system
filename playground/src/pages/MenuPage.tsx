import * as React from "react"
import {
  ChevronRightIcon,
  PlusIcon,
} from "lucide-react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  TokenReadout,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import {
  menuDirections,
  menuItemKinds,
  menuItemStates,
  menuShadowSpecs,
  menuTokenNames,
  type MenuDirection,
  type MenuItemKind,
  type MenuItemState,
} from "./shared/specs"

export function MenuPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="menu" className="pb-8">
      <ComponentPageHeader
        title="Menu"
        description="Focused inspection page for Figma nodes 393:90076 and 174:15047: menu surface, item states, slot composition, progress, divider, button, label, caption, and RTL."
      />

      <RegistryComponentDocs componentId="menu" omitSections={["visualReference"]} />

      
      <section id="menu-surface" className="border-b border-border py-8">
        <SectionHeader
          title="Menu Surface"
          description="A normal mixed menu surface in LTR and RTL, covering labels, default rows, multiline rows, actions, progress, dividers, buttons, and captions."
        />
        <div className="mt-5 flex flex-wrap items-start gap-8 rounded-md border border-border bg-card p-4">
          <MenuCompactPreview direction="ltr" />
          <MenuCompactPreview direction="rtl" />
        </div>
      </section>

      <section id="menu-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="Menu item kinds across their supported states and both document directions."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {menuDirections.map((item) => (
            <div
              key={item.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.id === "rtl"
                      ? "Arabic labels with mirrored logical slots"
                      : "English labels with leading and trailing slots"}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-4">
                {menuItemKinds.map((kind) => (
                  <MenuMatrixRow
                    key={`${item.id}-${kind.id}`}
                    direction={item.id}
                    kind={kind.id}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

          </section>
  )
}
function MenuCompactPreview({ direction }: { direction: MenuDirection }) {
  const text = getMenuText(direction)
  const support = getMenuSupportText(direction)
  const action = getMenuActionText(direction)
  const label =
    direction === "rtl" ? "\u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0639\u0645\u0644" : "Workspace"
  const caption = direction === "rtl" ? "\u0642\u0627\u0626\u0645\u0629" : "Menu"
  const meta = direction === "rtl" ? "\u0627\u0644\u064a\u0648\u0645" : "Today"
  const progress =
    direction === "rtl" ? "\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0631\u0645\u0648\u0632" : "Syncing tokens"
  const footer =
    direction === "rtl" ? "\u062a\u0645 \u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0622\u0646" : "Updated just now"

  return (
    <div dir={direction}>
      <Menu aria-label={`${direction} mixed menu`} width="default">
        <MenuLabel caption={caption} label={label} />
        <MenuItem>
          <MenuItemIcon>
            <PlusIcon />
          </MenuItemIcon>
          <MenuItemAvatar>AG</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>{text}</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active />
          <MenuItemBadge>Badge</MenuItemBadge>
          <MenuItemMeta>{meta}</MenuItemMeta>
          <MenuItemIcon position="trailing">
            <ChevronRightIcon data-rtl-flip="true" />
          </MenuItemIcon>
        </MenuItem>
        <MenuItem kind="multiline">
          <MenuItemAvatar size="lg">AG</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>{text}</MenuItemTitle>
            <MenuItemDescription>{support}</MenuItemDescription>
          </MenuItemText>
          <MenuItemBadge>Badge</MenuItemBadge>
        </MenuItem>
        <MenuItem kind="action">
          <MenuItemText>
            <MenuItemTitle>{text}</MenuItemTitle>
            <MenuItemDescription>{support}</MenuItemDescription>
          </MenuItemText>
          <MenuItemAction>{action}</MenuItemAction>
        </MenuItem>
        <MenuItem kind="progress">
          <MenuProgress indicator="65%" label={progress} value={65} />
        </MenuItem>
        <MenuSeparator />
        <MenuItem kind="button">{action}</MenuItem>
        <MenuCaption>{footer}</MenuCaption>
      </Menu>
    </div>
  )
}

function MenuMatrixRow({
  direction,
  kind,
}: {
  direction: MenuDirection
  kind: MenuItemKind
}) {
  const kindSpec = menuItemKinds.find((item) => item.id === kind)
  const states = menuItemStates.filter((item) =>
    supportsMenuItemState(kind, item.id)
  )

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">{kindSpec?.label || kind}</p>
        <p className="text-muted-foreground">
          {kindSpec?.width}px / {kindSpec?.height}px
        </p>
      </div>
      <div className="grid min-w-0 gap-2 overflow-x-auto rounded-md bg-background p-3">
        {states.map((state) => (
          <MenuPreview
            key={`${direction}-${kind}-${state.id}`}
            dataAudit
            direction={direction}
            kind={kind}
            state={state.id}
          />
        ))}
      </div>
    </div>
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
        >
          {kind === "progress" ? (
            <MenuProgress
              indicator="40%"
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
                  <MenuItemSwitch active={false} />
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
