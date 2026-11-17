import * as React from "react"
import {
  ArchiveIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  FilePlusIcon,
  FolderIcon,
  PanelRightIcon,
  PencilIcon,
  PlusIcon,
} from "lucide-react"

import { portraits } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Button } from "@/components/ui/button"
import {
  MenuCaption,
  MenuContent,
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
  MenuPortal,
  MenuPreview,
  MenuProgress,
  MenuRoot,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  menuDirections,
  menuItemKinds,
  menuItemStates,
  type MenuDirection,
  type MenuItemKind,
  type MenuItemState,
} from "./shared/specs"

/** Item kinds that render through `MenuItem`; the rest are structural rows. */
const interactiveMenuKinds: MenuItemKind[] = [
  "default",
  "multiline",
  "action",
  "progress",
  "button",
]

/** Item kinds that are surface furniture rather than focusable rows. */
const structuralMenuKinds: MenuItemKind[] = ["label", "caption", "divider"]

/** Kinds that carry a disabled state in the Figma matrix. */
const statefulMenuKinds: MenuItemKind[] = ["default", "multiline", "action"]

const menuWidths = ["menu", "default", "multiline", "action", "auto"] as const

const baseCode = `import {
  MenuItem,
  MenuItemIcon,
  MenuItemMeta,
  MenuItemText,
  MenuItemTitle,
  MenuPreview,
} from "@/components/ui/menu"

export function MenuBase() {
  return (
    <MenuPreview aria-label="Menu">
      <MenuItem>
        <MenuItemIcon>
          <FilePlusIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>New file</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>N</MenuItemMeta>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <PencilIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Rename</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>R</MenuItemMeta>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <CopyIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Duplicate</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
    </MenuPreview>
  )
}`

const surfaceCode = `<MenuPreview aria-label="ltr compact menu">
  <MenuLabel label="Actions" />
  <MenuItem>
    <MenuItemIcon>
      <FilePlusIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>New file</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>N</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <PencilIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Rename</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>R</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <CopyIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Duplicate</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <FolderIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Move to</MenuItemTitle>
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
      <MenuItemTitle>Show sidebar</MenuItemTitle>
    </MenuItemText>
    <MenuItemSwitch active />
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <DownloadIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Export</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem disabled>
    <MenuItemIcon>
      <ArchiveIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Archive</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
</MenuPreview>`

const kindsCode = `{/* default: single line, fixed 36px row */}
<MenuPreview width="default">
  <MenuItem kind="default">
    <MenuItemIcon>
      <PlusIcon />
    </MenuItemIcon>
    <MenuItemAvatar src={portraits[0]}>AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Profile</MenuItemTitle>
    </MenuItemText>
    <MenuItemSwitch active={false} />
    <MenuItemBadge>Admin</MenuItemBadge>
    <MenuItemMeta>⌘P</MenuItemMeta>
    <MenuItemIcon position="trailing">
      <ChevronRightIcon data-rtl-flip="true" />
    </MenuItemIcon>
  </MenuItem>
</MenuPreview>

{/* multiline: title plus description, large avatar */}
<MenuPreview width="multiline">
  <MenuItem kind="multiline">
    <MenuItemIcon>
      <PlusIcon />
    </MenuItemIcon>
    <MenuItemAvatar size="lg" src={portraits[0]}>AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Ahmed Galal</MenuItemTitle>
      <MenuItemDescription>Product designer</MenuItemDescription>
    </MenuItemText>
    <MenuItemSwitch active={false} />
    <MenuItemBadge>Admin</MenuItemBadge>
    <MenuItemMeta>⌘P</MenuItemMeta>
    <MenuItemIcon position="trailing">
      <ChevronRightIcon data-rtl-flip="true" />
    </MenuItemIcon>
  </MenuItem>
</MenuPreview>

{/* action: trailing call-to-action button */}
<MenuPreview width="action">
  <MenuItem kind="action">
    <MenuItemIcon>
      <PlusIcon />
    </MenuItemIcon>
    <MenuItemAvatar src={portraits[0]}>AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Billing</MenuItemTitle>
      <MenuItemDescription>EGP 2,400 due</MenuItemDescription>
    </MenuItemText>
    <MenuItemAction>Pay</MenuItemAction>
  </MenuItem>
</MenuPreview>

{/* progress: determinate track with label, optional hint, and spinner */}
<MenuPreview>
  <MenuItem kind="progress">
    <MenuProgress indicator="40%" label="Profile setup" optional="(Optional)" />
  </MenuItem>
</MenuPreview>

{/* button: full-width action row */}
<MenuPreview>
  <MenuItem kind="button">Sign out</MenuItem>
</MenuPreview>`

const structuralCode = `<MenuPreview role="presentation" width="action">
  <MenuLabel caption="10 people" label="Atrib Labs" />
</MenuPreview>

<MenuPreview role="presentation" width="action">
  <MenuCaption>12 leave days left this year</MenuCaption>
</MenuPreview>

<MenuPreview role="presentation">
  <MenuSeparator />
</MenuPreview>`

const statesCode = `<MenuPreview width="default">
  <MenuItem kind="default">
    <MenuItemIcon>
      <PlusIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Profile</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⌘P</MenuItemMeta>
  </MenuItem>
</MenuPreview>

{/* disabled: pointer events off, tabIndex -1, tokenized disabled content color */}
<MenuPreview width="default">
  <MenuItem disabled kind="default">
    <MenuItemIcon>
      <PlusIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Profile</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⌘P</MenuItemMeta>
  </MenuItem>
</MenuPreview>`

const slotsCode = `<MenuPreview aria-label="Slot composition" width="multiline">
  <MenuLabel caption="10 people" label="Atrib Labs" />
  <MenuItem>
    <MenuItemIcon>
      <FilePlusIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>New request</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>N</MenuItemMeta>
  </MenuItem>
  <MenuItem kind="multiline">
    <MenuItemAvatar size="lg" src={portraits[0]}>AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Ahmed Galal</MenuItemTitle>
      <MenuItemDescription>ahmed@ahmedgalal.com</MenuItemDescription>
    </MenuItemText>
    <MenuItemBadge>Owner</MenuItemBadge>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <PanelRightIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Compact view</MenuItemTitle>
    </MenuItemText>
    <MenuItemSwitch active={false} />
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <PanelRightIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Show sidebar</MenuItemTitle>
    </MenuItemText>
    <MenuItemSwitch active />
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <FolderIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Move to</MenuItemTitle>
    </MenuItemText>
    <MenuItemIcon position="trailing">
      <ChevronRightIcon data-rtl-flip="true" />
    </MenuItemIcon>
  </MenuItem>
  <MenuSeparator />
  <MenuItem kind="action">
    <MenuItemText>
      <MenuItemTitle>Invite teammates</MenuItemTitle>
      <MenuItemDescription>Seats left: 3</MenuItemDescription>
    </MenuItemText>
    <MenuItemAction>Invite</MenuItemAction>
  </MenuItem>
</MenuPreview>`

const widthsCode = `<MenuPreview width="menu">…</MenuPreview>        {/* --bh-menu-width */}
<MenuPreview width="default">…</MenuPreview>     {/* --bh-menu-item-default-width */}
<MenuPreview width="multiline">…</MenuPreview>   {/* --bh-menu-item-multiline-width */}
<MenuPreview width="action">…</MenuPreview>      {/* --bh-menu-item-action-width */}
<MenuPreview width="auto">…</MenuPreview>        {/* shrink to content */}`

const dropdownCode = `<MenuRoot>
  <MenuTrigger asChild>
    <Button size="md" variant="outline">
      <PlusIcon aria-hidden="true" data-icon="inline-start" />
      Actions
      <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
    </Button>
  </MenuTrigger>
  <MenuPortal>
    <MenuContent align="start" aria-label="Actions menu" sideOffset={6}>
      <MenuLabel label="Actions" />
      <MenuItem>
        <MenuItemIcon>
          <FilePlusIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>New file</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>N</MenuItemMeta>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <PencilIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Rename</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>R</MenuItemMeta>
      </MenuItem>
      <MenuSub>
        <MenuSubTrigger>
          <MenuItemIcon>
            <FolderIcon aria-hidden="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Move to</MenuItemTitle>
          </MenuItemText>
          <MenuItemIcon position="trailing">
            <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
          </MenuItemIcon>
        </MenuSubTrigger>
        <MenuSubContent aria-label="Move destination menu">
          <MenuItem>Nile Shipping</MenuItem>
          <MenuItem>Atrib Clinics</MenuItem>
          <MenuItem>Archive</MenuItem>
        </MenuSubContent>
      </MenuSub>
      <MenuSeparator />
      <MenuItem onSelect={(event: Event) => event.preventDefault()}>
        <MenuItemIcon>
          <PanelRightIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Show sidebar</MenuItemTitle>
        </MenuItemText>
        <MenuItemSwitch active />
      </MenuItem>
      <MenuItem disabled>
        <MenuItemIcon>
          <ArchiveIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Archive</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
    </MenuContent>
  </MenuPortal>
</MenuRoot>`

const matrixCode = `{/* Every item kind, in each supported state, in both directions. */}
{menuDirections.map((direction) => (
  <div key={direction.id}>
    {menuItemKinds.map((kind) => (
      <div key={kind.id} dir={direction.id}>
        <MenuPreview width={getMenuWidth(kind.id)}>
          <MenuItem
            data-audit-menu-item
            disabled={state === "disabled"}
            kind={getMenuComponentKind(kind.id)}
          >
            {/* kind-specific slots */}
          </MenuItem>
        </MenuPreview>
      </div>
    ))}
  </div>
))}`

const rtlCode = `<div dir="rtl">
  <MenuPreview aria-label="rtl compact menu">
    <MenuLabel label="إجراءات" />
    <MenuItem>
      <MenuItemIcon>
        <FilePlusIcon />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>ملف جديد</MenuItemTitle>
      </MenuItemText>
      <MenuItemMeta>N</MenuItemMeta>
    </MenuItem>
    <MenuItem>
      <MenuItemIcon>
        <PencilIcon />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>إعادة تسمية</MenuItemTitle>
      </MenuItemText>
      <MenuItemMeta>R</MenuItemMeta>
    </MenuItem>
    <MenuItem>
      <MenuItemIcon>
        <FolderIcon />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>نقل إلى</MenuItemTitle>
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
        <MenuItemTitle>إظهار الشريط</MenuItemTitle>
      </MenuItemText>
      <MenuItemSwitch active />
    </MenuItem>
    <MenuItem disabled>
      <MenuItemIcon>
        <ArchiveIcon />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>أرشفة</MenuItemTitle>
      </MenuItemText>
    </MenuItem>
  </MenuPreview>
</div>

{/* Multiline and call-to-action rows keep Arabic copy on the logical start side. */}
<div dir="rtl">
  <MenuPreview width="multiline">
    <MenuItem kind="multiline">
      <MenuItemAvatar size="lg" src={portraits[0]}>أ.ج</MenuItemAvatar>
      <MenuItemText>
        <MenuItemTitle>أحمد جلال</MenuItemTitle>
        <MenuItemDescription>مصمم منتجات</MenuItemDescription>
      </MenuItemText>
      <MenuItemBadge>مسؤول</MenuItemBadge>
      <MenuItemIcon position="trailing">
        <ChevronRightIcon data-rtl-flip="true" />
      </MenuItemIcon>
    </MenuItem>
  </MenuPreview>
</div>`

export function MenuPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="menu"
      title="Menu"
      description="Figma-matched menu surface (nodes 393:90076 and 174:15047): item kinds, states, slot composition, progress, divider, label, caption, width variants, live dropdown behavior, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: (
          <MenuPreview aria-label="Menu base">
            <MenuItem>
              <MenuItemIcon>
                <FilePlusIcon />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>New file</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>N</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <PencilIcon />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Rename</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>R</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <CopyIcon />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Duplicate</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
          </MenuPreview>
        ),
        code: baseCode,
        description:
          "A static menu surface with three default rows and no options applied. `MenuPreview` renders the same surface and item markup the portalled `MenuContent` renders, without needing a trigger.",
      }}
      anatomy={{
        description:
          "Measured from the live menu item row. The row axis is the item kind, so each Figma height (36 / 48 / 48 / 44 / 40) is read back from the rendered component rather than hand-written.",
        measureSelector: "[data-slot=menu-item-content]",
        options: [
          {
            id: "kind",
            label: "Kind",
            values: interactiveMenuKinds.map((kind) => ({
              id: kind,
              label:
                menuItemKinds.find((item) => item.id === kind)?.label || kind,
            })),
          },
          {
            id: "state",
            label: "State",
            values: menuItemStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
          {
            id: "direction",
            label: "Direction",
            values: menuDirections.map((item) => ({
              id: item.id,
              label: item.label,
            })),
          },
        ],
        render: (selection) => (
          <MenuAnatomyItem
            direction={selection.direction as MenuDirection}
            kind={
              selection.kind as
                | "default"
                | "multiline"
                | "action"
                | "progress"
                | "button"
            }
            state={selection.state as MenuItemState}
          />
        ),
      }}
      alternatives={menuAlternatives}
    />
  )
}

/**
 * Single measurable row for the anatomy inspector. `MenuPreview` supplies the
 * static menu context `MenuItem` needs outside a Radix root; its own block
 * padding and shadow are removed and the item's inline padding is collapsed so
 * the measured content row sits exactly on the diagram origin.
 */
function MenuAnatomyItem({
  direction,
  kind,
  state,
}: {
  direction: MenuDirection
  kind: "default" | "multiline" | "action" | "progress" | "button"
  state: MenuItemState
}) {
  const disabled = state === "disabled"

  return (
    <MenuPreview
      aria-label="Menu anatomy"
      className="py-0 shadow-none"
      dir={direction}
      width="action"
    >
      <MenuItem className="px-0" disabled={disabled} kind={kind}>
        {kind === "progress" ? (
          <MenuProgress
            data-anatomy-label="progress"
            indicator="40%"
            label="Profile setup"
            optional="(Optional)"
          />
        ) : kind === "button" ? (
          "Sign out"
        ) : (
          <>
            <MenuItemIcon data-anatomy-label="icon">
              <PlusIcon />
            </MenuItemIcon>
            <MenuItemText>
              <MenuItemTitle>Billing</MenuItemTitle>
              {kind === "default" ? null : (
                <MenuItemDescription>EGP 2,400 due</MenuItemDescription>
              )}
            </MenuItemText>
            {kind === "action" ? (
              <MenuItemAction>Pay</MenuItemAction>
            ) : (
              <MenuItemMeta>B</MenuItemMeta>
            )}
          </>
        )}
      </MenuItem>
    </MenuPreview>
  )
}

const menuAlternatives: DocAlternative[] = [
  {
    id: "surface",
    title: "Menu surface",
    description:
      "A compact product menu: label, shortcut meta, a nested-menu affordance, a divider, a toggle row, and a disabled row.",
    code: surfaceCode,
    children: (
      <div className="flex flex-wrap items-start gap-8">
        <MenuCompactPreview direction="ltr" />
      </div>
    ),
  },
  {
    id: "item-kinds",
    title: "Item kinds",
    description:
      "The five `MenuItem` kinds — default, multiline, call to action, progress, and button — each in the Figma width that owns it.",
    code: kindsCode,
    children: (
      <div className="flex flex-wrap items-start gap-6">
        {interactiveMenuKinds.map((kind) => (
          <MenuKindSample key={kind} direction="ltr" kind={kind} />
        ))}
      </div>
    ),
  },
  {
    id: "structural",
    title: "Label, caption, and divider",
    description:
      "Non-focusable surface furniture: a section label with an optional caption, a centered caption row, and a divider.",
    code: structuralCode,
    children: (
      <div className="flex flex-wrap items-start gap-6">
        {structuralMenuKinds.map((kind) => (
          <MenuKindSample key={kind} direction="ltr" kind={kind} />
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "Default and disabled for every kind that carries a state. Disabled rows drop pointer events, leave the tab order, and switch to the disabled content token.",
    code: statesCode,
    children: (
      <div className="flex flex-wrap items-start gap-6">
        {statefulMenuKinds.map((kind) => (
          <MenuStateSample key={kind} direction="ltr" kind={kind} />
        ))}
      </div>
    ),
  },
  {
    id: "slots",
    title: "Slot composition",
    description:
      "Every optional slot in one surface: leading icon, avatar, title with description, badge, switch on and off, trailing meta, trailing chevron, and a call-to-action button.",
    code: slotsCode,
    children: (
      <MenuPreview aria-label="Slot composition" width="multiline">
        <MenuLabel caption="10 people" label="Atrib Labs" />
        <MenuItem>
          <MenuItemIcon>
            <FilePlusIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>New request</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>N</MenuItemMeta>
        </MenuItem>
        <MenuItem kind="multiline">
          <MenuItemAvatar size="lg" src={portraits[0]}>AG</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Ahmed Galal</MenuItemTitle>
            <MenuItemDescription>ahmed@ahmedgalal.com</MenuItemDescription>
          </MenuItemText>
          <MenuItemBadge>Owner</MenuItemBadge>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <PanelRightIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Compact view</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active={false} />
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <PanelRightIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Show sidebar</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active />
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <FolderIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Move to</MenuItemTitle>
          </MenuItemText>
          <MenuItemIcon position="trailing">
            <ChevronRightIcon data-rtl-flip="true" />
          </MenuItemIcon>
        </MenuItem>
        <MenuSeparator />
        <MenuItem kind="action">
          <MenuItemText>
            <MenuItemTitle>Invite teammates</MenuItemTitle>
            <MenuItemDescription>Seats left: 3</MenuItemDescription>
          </MenuItemText>
          <MenuItemAction>Invite</MenuItemAction>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "widths",
    title: "Widths",
    description:
      "Surface width variants. Four are token-driven fixed widths from the Figma frames; `auto` shrinks the surface to its content.",
    code: widthsCode,
    children: (
      <div className="flex flex-wrap items-start gap-6">
        {menuWidths.map((width) => (
          <div key={width} className="grid gap-2">
            <p className="font-mono text-[11px] uppercase text-muted-foreground">
              {width}
            </p>
            <MenuPreview aria-label={`${width} width menu`} width={width}>
              <MenuItem>
                <MenuItemIcon>
                  <FilePlusIcon />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>New file</MenuItemTitle>
                </MenuItemText>
                <MenuItemMeta>N</MenuItemMeta>
              </MenuItem>
            </MenuPreview>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "dropdown",
    title: "Dropdown behavior",
    description:
      "The portalled Radix path: a trigger, collision-aware content, a submenu, and a toggle row whose native selection Event is prevented so the menu remains open. Open it to check selection, keyboard navigation, and focus return.",
    code: dropdownCode,
    children: (
      <div className="flex min-h-[var(--bh-space-16xl-256)] items-start justify-center p-6">
        <MenuRoot>
          <MenuTrigger asChild>
            <Button size="md" variant="outline">
              <PlusIcon aria-hidden="true" data-icon="inline-start" />
              Actions
              <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
            </Button>
          </MenuTrigger>
          <MenuPortal>
            <MenuContent align="start" aria-label="Actions menu" sideOffset={6}>
              <MenuLabel label="Actions" />
              <MenuItem>
                <MenuItemIcon>
                  <FilePlusIcon aria-hidden="true" />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>New file</MenuItemTitle>
                </MenuItemText>
                <MenuItemMeta>N</MenuItemMeta>
              </MenuItem>
              <MenuItem>
                <MenuItemIcon>
                  <PencilIcon aria-hidden="true" />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>Rename</MenuItemTitle>
                </MenuItemText>
                <MenuItemMeta>R</MenuItemMeta>
              </MenuItem>
              <MenuItem>
                <MenuItemIcon>
                  <CopyIcon aria-hidden="true" />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>Duplicate</MenuItemTitle>
                </MenuItemText>
              </MenuItem>
              <MenuSub>
                <MenuSubTrigger>
                  <MenuItemIcon>
                    <FolderIcon aria-hidden="true" />
                  </MenuItemIcon>
                  <MenuItemText>
                    <MenuItemTitle>Move to</MenuItemTitle>
                  </MenuItemText>
                  <MenuItemIcon position="trailing">
                    <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
                  </MenuItemIcon>
                </MenuSubTrigger>
                <MenuSubContent aria-label="Move destination menu">
                  <MenuItem>Nile Shipping</MenuItem>
                  <MenuItem>Atrib Clinics</MenuItem>
                  <MenuItem>Archive</MenuItem>
                </MenuSubContent>
              </MenuSub>
              <MenuSeparator />
              <MenuItem onSelect={(event: Event) => event.preventDefault()}>
                <MenuItemIcon>
                  <PanelRightIcon aria-hidden="true" />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>Show sidebar</MenuItemTitle>
                </MenuItemText>
                <MenuItemSwitch active />
              </MenuItem>
              <MenuItem>
                <MenuItemIcon>
                  <DownloadIcon aria-hidden="true" />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>Export</MenuItemTitle>
                </MenuItemText>
              </MenuItem>
              <MenuItem disabled>
                <MenuItemIcon>
                  <ArchiveIcon aria-hidden="true" />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>Archive</MenuItemTitle>
                </MenuItemText>
              </MenuItem>
            </MenuContent>
          </MenuPortal>
        </MenuRoot>
      </div>
    ),
  },
  {
    id: "matrix",
    title: "Figma matrix",
    description:
      "Every menu item kind across its supported states and both document directions, at the Figma width and height recorded for each kind.",
    code: matrixCode,
    children: (
      <div className="grid gap-5 xl:grid-cols-2">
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
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors padding, icon side, avatar side, badge, switch, and meta text from logical properties alone; only chevrons marked `data-rtl-flip` are flipped.",
    code: rtlCode,
    children: (
      <div className="flex flex-wrap items-start gap-8">
        <MenuCompactPreview direction="rtl" />
        <div className="flex flex-wrap items-start gap-6">
          {interactiveMenuKinds.map((kind) => (
            <MenuKindSample key={kind} direction="rtl" kind={kind} />
          ))}
        </div>
      </div>
    ),
  },
]

function MenuKindSample({
  direction,
  kind,
}: {
  direction: MenuDirection
  kind: MenuItemKind
}) {
  const kindSpec = menuItemKinds.find((item) => item.id === kind)

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-3 text-xs">
        <p className="font-medium">{kindSpec?.label || kind}</p>
        <p className="font-mono text-muted-foreground">
          {kindSpec?.width}px / {kindSpec?.height}px
        </p>
      </div>
      <MenuItemPreview direction={direction} kind={kind} />
    </div>
  )
}

function MenuStateSample({
  direction,
  kind,
}: {
  direction: MenuDirection
  kind: MenuItemKind
}) {
  const kindSpec = menuItemKinds.find((item) => item.id === kind)

  return (
    <div className="grid gap-2">
      <p className="text-xs font-medium">{kindSpec?.label || kind}</p>
      <div className="grid gap-2">
        {menuItemStates.map((state) => (
          <div key={state.id} className="grid gap-1">
            <p className="font-mono text-[11px] uppercase text-muted-foreground">
              {state.label}
            </p>
            <MenuItemPreview
              direction={direction}
              kind={kind}
              state={state.id}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function MenuCompactPreview({ direction }: { direction: MenuDirection }) {
  const labels =
    direction === "rtl"
      ? {
          archive: "أرشفة",
          duplicate: "نسخ",
          export: "تصدير",
          menu: "إجراءات",
          move: "نقل إلى",
          newFile: "ملف جديد",
          rename: "إعادة تسمية",
          showSidebar: "إظهار الشريط",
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

// Sample rows from Ahmed's account menu in the Atrib Labs workspace, as in the
// Figma Menu demos: his profile, the EGP 2,400 bill, the team and his leave.
const menuSampleCopy = {
  ltr: {
    title: "Profile",
    badge: "Admin",
    meta: "⌘P",
    person: "Ahmed Galal",
    role: "Product designer",
    billing: "Billing",
    billingDue: "EGP 2,400 due",
    pay: "Pay",
    progress: "Profile setup",
    optional: "(Optional)",
    signOut: "Sign out",
    team: "Atrib Labs",
    teamSize: "10 people",
    leave: "12 leave days left this year",
  },
  rtl: {
    title: "الملف الشخصي",
    badge: "مسؤول",
    meta: "⌘P",
    person: "أحمد جلال",
    role: "مصمم منتجات",
    billing: "الفوترة",
    billingDue: "مستحق: 2,400 ج.م",
    pay: "ادفع",
    progress: "إكمال الملف",
    optional: "(اختياري)",
    signOut: "تسجيل الخروج",
    team: "أتريب لابس",
    teamSize: "10 أشخاص",
    leave: "تبقّى لك 12 يومًا من الإجازة",
  },
} as const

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
  const copy = menuSampleCopy[direction]
  const text =
    kind === "multiline"
      ? copy.person
      : kind === "action"
        ? copy.billing
        : copy.title
  const support = kind === "action" ? copy.billingDue : copy.role
  const isDisabled = state === "disabled"
  const auditProps = dataAudit
    ? {
        "data-audit-menu-item": true,
      }
    : {}

  if (kind === "label") {
    return (
      <div dir={direction}>
        <MenuPreview role="presentation" width="action">
          <MenuLabel
            {...auditProps}
            data-kind="label"
            data-state="default"
            caption={copy.teamSize}
            label={copy.team}
          />
        </MenuPreview>
      </div>
    )
  }

  if (kind === "caption") {
    return (
      <div dir={direction}>
        <MenuPreview role="presentation" width="action">
          <MenuCaption
            {...auditProps}
            data-kind="caption"
            data-state="default"
          >
            {copy.leave}
          </MenuCaption>
        </MenuPreview>
      </div>
    )
  }

  if (kind === "divider") {
    return (
      <div dir={direction}>
        <MenuPreview role="presentation">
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
              label={copy.progress}
              optional={copy.optional}
            />
          ) : kind === "button" ? (
            copy.signOut
          ) : (
            <>
              <MenuItemIcon>
                <PlusIcon />
              </MenuItemIcon>
              {kind === "multiline" ? (
                <MenuItemAvatar size="lg" src={portraits[0]}>AG</MenuItemAvatar>
              ) : (
                <MenuItemAvatar src={portraits[0]}>AG</MenuItemAvatar>
              )}
              <MenuItemText>
                <MenuItemTitle>{text}</MenuItemTitle>
                {kind !== "default" ? (
                  <MenuItemDescription>{support}</MenuItemDescription>
                ) : null}
              </MenuItemText>
              {kind === "action" ? (
                <MenuItemAction>{copy.pay}</MenuItemAction>
              ) : (
                <>
                  <MenuItemSwitch active={false} />
                  <MenuItemBadge>{copy.badge}</MenuItemBadge>
                  <MenuItemMeta>{copy.meta}</MenuItemMeta>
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
