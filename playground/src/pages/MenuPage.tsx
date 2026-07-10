import * as React from "react"
import {
  ArchiveIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  FilePlusIcon,
  FolderIcon,
  PanelRightIcon,
  PencilIcon,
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
  MenuPreview,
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
          description="A compact product menu in LTR and RTL, with common actions, a nested-menu affordance, a toggle row, and disabled state."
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
  const labels =
    direction === "rtl"
      ? {
          archive: "\u0623\u0631\u0634\u0641\u0629",
          duplicate: "\u0646\u0633\u062e",
          export: "\u062a\u0635\u062f\u064a\u0631",
          menu: "\u0625\u062c\u0631\u0627\u0621\u0627\u062a",
          move: "\u0646\u0642\u0644 \u0625\u0644\u0649",
          newFile: "\u0645\u0644\u0641 \u062c\u062f\u064a\u062f",
          rename: "\u0625\u0639\u0627\u062f\u0629 \u062a\u0633\u0645\u064a\u0629",
          showSidebar: "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0634\u0631\u064a\u0637",
        }
      : {
          archive: "Archive",
          duplicate: "Duplicate",
          export: "Export",
          menu: "Actions",
          move: "Move to",
          newFile: "New file",
          rename: "Rename",
          showSidebar: "Show sidebar",
        }

  return (
    <div dir={direction}>
      <MenuPreview aria-label={`${direction} compact menu`}>
        <MenuLabel label={labels.menu} />
        <MenuItem>
          <MenuItemIcon>
            <FilePlusIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>{labels.newFile}</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>N</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <PencilIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>{labels.rename}</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>R</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <CopyIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>{labels.duplicate}</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <FolderIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>{labels.move}</MenuItemTitle>
          </MenuItemText>
          <MenuItemIcon position="trailing">
            <ChevronRightIcon data-rtl-flip="true" />
          </MenuItemIcon>
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon>
            <PanelRightIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>{labels.showSidebar}</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active />
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <DownloadIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>{labels.export}</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem disabled>
          <MenuItemIcon>
            <ArchiveIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>{labels.archive}</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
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
          <MenuItemPreview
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

function MenuItemPreview({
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
        <MenuPreview aria-label={`${direction} label menu`} width="action">
          <MenuLabel
            {...auditProps}
            data-kind="label"
            data-state="default"
            caption="Caption"
            label="Label"
          />
        </MenuPreview>
      </div>
    )
  }

  if (kind === "caption") {
    return (
      <div dir={direction}>
        <MenuPreview aria-label={`${direction} caption menu`} width="action">
          <MenuCaption
            {...auditProps}
            data-kind="caption"
            data-state="default"
          >
            Lorem ipsum dolor sit amet
          </MenuCaption>
        </MenuPreview>
      </div>
    )
  }

  if (kind === "divider") {
    return (
      <div dir={direction}>
        <MenuPreview aria-label={`${direction} divider menu`}>
          <MenuSeparator
            {...auditProps}
            data-kind="divider"
            data-state="default"
          />
        </MenuPreview>
      </div>
    )
  }

  return (
    <div dir={direction}>
      <MenuPreview aria-label={`${direction} ${kind} menu`} width={getMenuWidth(kind)}>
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
      </MenuPreview>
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
