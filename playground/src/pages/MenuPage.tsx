import * as React from "react"
import {
  ArchiveIcon,
  BarChartIcon,
  BellIcon,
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

import { castPortrait } from "../lib/portraits"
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
  MenuRadioGroup,
  MenuRadioItem,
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

const menuWidths = ["menu", "default", "multiline", "action", "auto"] as const

const captionClass = "text-sm text-[var(--bh-content-subtle)]"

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
      description="A list of actions or options that opens from a button."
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ToggleItemsExample() {
  const [sidebar, setSidebar] = React.useState(true)
  const [compact, setCompact] = React.useState(false)

  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button size="md" variant="outline">
          View
          <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
        </Button>
      </MenuTrigger>
      <MenuPortal>
        <MenuContent align="start" aria-label="View menu" sideOffset={6}>
          <MenuItem
            onSelect={(event: Event) => {
              event.preventDefault()
              setSidebar((value) => !value)
            }}
          >
            <MenuItemIcon>
              <PanelRightIcon aria-hidden="true" />
            </MenuItemIcon>
            <MenuItemText>
              <MenuItemTitle>Show sidebar</MenuItemTitle>
            </MenuItemText>
            <MenuItemSwitch active={sidebar} />
          </MenuItem>
          <MenuItem
            onSelect={(event: Event) => {
              event.preventDefault()
              setCompact((value) => !value)
            }}
          >
            <MenuItemIcon>
              <PanelRightIcon aria-hidden="true" />
            </MenuItemIcon>
            <MenuItemText>
              <MenuItemTitle>Compact view</MenuItemTitle>
            </MenuItemText>
            <MenuItemSwitch active={compact} />
          </MenuItem>
        </MenuContent>
      </MenuPortal>
    </MenuRoot>
  )
}

function RadioItemsExample() {
  const [sort, setSort] = React.useState("newest")

  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button size="md" variant="outline">
          Sort by
          <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
        </Button>
      </MenuTrigger>
      <MenuPortal>
        <MenuContent align="start" aria-label="Sort menu" sideOffset={6}>
          <MenuRadioGroup onValueChange={setSort} value={sort}>
            <MenuRadioItem value="newest">Newest first</MenuRadioItem>
            <MenuRadioItem value="oldest">Oldest first</MenuRadioItem>
            <MenuRadioItem value="name">Name</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </MenuPortal>
    </MenuRoot>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const menuAlternatives: DocAlternative[] = [
  {
    id: "dropdown",
    title: "Dropdown",
    code: `<MenuRoot>
  <MenuTrigger asChild>
    <Button size="md" variant="outline">
      <PlusIcon aria-hidden="true" data-icon="inline-start" />
      Actions
      <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
    </Button>
  </MenuTrigger>
  <MenuPortal>
    <MenuContent align="start" aria-label="Actions menu" sideOffset={6}>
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
    </MenuContent>
  </MenuPortal>
</MenuRoot>`,
    children: (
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
          </MenuContent>
        </MenuPortal>
      </MenuRoot>
    ),
  },
  {
    id: "submenu",
    title: "Submenu",
    code: `<MenuRoot>
  <MenuTrigger asChild>
    <Button size="md" variant="outline">
      File
      <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
    </Button>
  </MenuTrigger>
  <MenuPortal>
    <MenuContent align="start" aria-label="File menu" sideOffset={6}>
      <MenuItem>
        <MenuItemIcon>
          <PencilIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Rename</MenuItemTitle>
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
          <MenuItem>Design</MenuItem>
          <MenuItem>Marketing</MenuItem>
          <MenuItem>Archive</MenuItem>
        </MenuSubContent>
      </MenuSub>
    </MenuContent>
  </MenuPortal>
</MenuRoot>`,
    children: (
      <MenuRoot>
        <MenuTrigger asChild>
          <Button size="md" variant="outline">
            File
            <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent align="start" aria-label="File menu" sideOffset={6}>
            <MenuItem>
              <MenuItemIcon>
                <PencilIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Rename</MenuItemTitle>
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
                <MenuItem>Design</MenuItem>
                <MenuItem>Marketing</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuSubContent>
            </MenuSub>
          </MenuContent>
        </MenuPortal>
      </MenuRoot>
    ),
  },
  {
    id: "toggle-items",
    title: "Toggle items",
    code: `const [sidebar, setSidebar] = React.useState(true)
const [compact, setCompact] = React.useState(false)

return (
  <MenuRoot>
    <MenuTrigger asChild>
      <Button size="md" variant="outline">
        View
        <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
      </Button>
    </MenuTrigger>
    <MenuPortal>
      <MenuContent align="start" aria-label="View menu" sideOffset={6}>
        <MenuItem
          onSelect={(event: Event) => {
            event.preventDefault()
            setSidebar((value) => !value)
          }}
        >
          <MenuItemIcon>
            <PanelRightIcon aria-hidden="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Show sidebar</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active={sidebar} />
        </MenuItem>
        <MenuItem
          onSelect={(event: Event) => {
            event.preventDefault()
            setCompact((value) => !value)
          }}
        >
          <MenuItemIcon>
            <PanelRightIcon aria-hidden="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Compact view</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active={compact} />
        </MenuItem>
      </MenuContent>
    </MenuPortal>
  </MenuRoot>
)`,
    children: <ToggleItemsExample />,
  },
  {
    id: "radio-items",
    title: "Radio items",
    code: `const [sort, setSort] = React.useState("newest")

return (
  <MenuRoot>
    <MenuTrigger asChild>
      <Button size="md" variant="outline">
        Sort by
        <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
      </Button>
    </MenuTrigger>
    <MenuPortal>
      <MenuContent align="start" aria-label="Sort menu" sideOffset={6}>
        <MenuRadioGroup onValueChange={setSort} value={sort}>
          <MenuRadioItem value="newest">Newest first</MenuRadioItem>
          <MenuRadioItem value="oldest">Oldest first</MenuRadioItem>
          <MenuRadioItem value="name">Name</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </MenuPortal>
  </MenuRoot>
)`,
    children: <RadioItemsExample />,
  },
  {
    id: "widths",
    title: "Widths",
    code: `<div className="flex flex-wrap items-start gap-6">
  {["menu", "default", "multiline", "action", "auto"].map((width) => (
    <div key={width} className="grid gap-2">
      <p className="text-sm text-[var(--bh-content-subtle)]">{width}</p>
      <MenuPreview aria-label={\`\${width} width menu\`} width={width}>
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
</div>`,
    children: (
      <div className="flex flex-wrap items-start gap-6">
        {menuWidths.map((width) => (
          <div key={width} className="grid gap-2">
            <p className={captionClass}>{width}</p>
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
    id: "groups",
    title: "Groups",
    code: `<MenuPreview aria-label="Grouped menu">
  <MenuLabel label="File" />
  <MenuItem>
    <MenuItemIcon>
      <FilePlusIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>New file</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <DownloadIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Export</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuSeparator />
  <MenuLabel caption="10 people" label="Atrib Labs" />
  <MenuItem>
    <MenuItemIcon>
      <PlusIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Invite teammates</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Grouped menu">
        <MenuLabel label="File" />
        <MenuItem>
          <MenuItemIcon>
            <FilePlusIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>New file</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <DownloadIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Export</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuSeparator />
        <MenuLabel caption="10 people" label="Atrib Labs" />
        <MenuItem>
          <MenuItemIcon>
            <PlusIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Invite teammates</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "structural",
    title: "Caption",
    code: `<MenuPreview aria-label="Leave menu" width="action">
  <MenuItem>
    <MenuItemText>
      <MenuItemTitle>Request leave</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem>
    <MenuItemText>
      <MenuItemTitle>View calendar</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuCaption>12 leave days left this year</MenuCaption>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Leave menu" width="action">
        <MenuItem>
          <MenuItemText>
            <MenuItemTitle>Request leave</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemText>
            <MenuItemTitle>View calendar</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuCaption>12 leave days left this year</MenuCaption>
      </MenuPreview>
    ),
  },
  {
    id: "avatar",
    title: "With avatar",
    code: `<MenuPreview aria-label="Assign to">
  <MenuLabel label="Assign to" />
  <MenuItem>
    <MenuItemAvatar src="/avatars/avatar-02.jpg">MH</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Menna Hassan</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem>
    <MenuItemAvatar src="/avatars/avatar-03.jpg">MA</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Malek Adel</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Assign to">
        <MenuLabel label="Assign to" />
        <MenuItem>
          <MenuItemAvatar src={castPortrait("Menna")}>MH</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Menna Hassan</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemAvatar src={castPortrait("Malek")}>MA</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Malek Adel</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "badge",
    title: "With badge",
    code: `<MenuPreview aria-label="Workspace menu">
  <MenuItem>
    <MenuItemIcon>
      <BellIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Notifications</MenuItemTitle>
    </MenuItemText>
    <MenuItemBadge>3</MenuItemBadge>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <BarChartIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Reports</MenuItemTitle>
    </MenuItemText>
    <MenuItemBadge>New</MenuItemBadge>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Workspace menu">
        <MenuItem>
          <MenuItemIcon>
            <BellIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Notifications</MenuItemTitle>
          </MenuItemText>
          <MenuItemBadge>3</MenuItemBadge>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <BarChartIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Reports</MenuItemTitle>
          </MenuItemText>
          <MenuItemBadge>New</MenuItemBadge>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "item-kinds",
    title: "Multiline",
    code: `<MenuPreview aria-label="Account menu" width="multiline">
  <MenuItem kind="multiline">
    <MenuItemAvatar size="lg" src="/avatars/avatar-01.jpg">AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Ahmed Galal</MenuItemTitle>
      <MenuItemDescription>ahmed@ahmedgalal.com</MenuItemDescription>
    </MenuItemText>
    <MenuItemBadge>Owner</MenuItemBadge>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Account menu" width="multiline">
        <MenuItem kind="multiline">
          <MenuItemAvatar size="lg" src={castPortrait("Ahmed Galal")}>AG</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Ahmed Galal</MenuItemTitle>
            <MenuItemDescription>ahmed@ahmedgalal.com</MenuItemDescription>
          </MenuItemText>
          <MenuItemBadge>Owner</MenuItemBadge>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "action",
    title: "Call to action",
    code: `<MenuPreview aria-label="Billing menu" width="action">
  <MenuItem kind="action">
    <MenuItemText>
      <MenuItemTitle>Billing</MenuItemTitle>
      <MenuItemDescription>EGP 2,400 due</MenuItemDescription>
    </MenuItemText>
    <MenuItemAction>Pay</MenuItemAction>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Billing menu" width="action">
        <MenuItem kind="action">
          <MenuItemText>
            <MenuItemTitle>Billing</MenuItemTitle>
            <MenuItemDescription>EGP 2,400 due</MenuItemDescription>
          </MenuItemText>
          <MenuItemAction>Pay</MenuItemAction>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "progress",
    title: "Progress",
    code: `<MenuPreview aria-label="Setup menu">
  <MenuItem kind="progress">
    <MenuProgress indicator="40%" label="Profile setup" optional="(Optional)" value={40} />
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Setup menu">
        <MenuItem kind="progress">
          <MenuProgress indicator="40%" label="Profile setup" optional="(Optional)" value={40} />
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "button",
    title: "Button",
    code: `<MenuPreview aria-label="Session menu">
  <MenuItem kind="button">Sign out</MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Session menu">
        <MenuItem kind="button">Sign out</MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "states",
    title: "Disabled",
    code: `<MenuPreview aria-label="File menu with a disabled item">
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
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="File menu with a disabled item">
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
      </MenuPreview>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl">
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
</div>`,
    children: (
      <div dir="rtl">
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
    ),
  },
]
