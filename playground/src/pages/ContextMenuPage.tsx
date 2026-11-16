import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

const triggerClassName =
  "flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm"

const baseCode = `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function ContextMenuBase() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
        Right click
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Nile Shipping tracker</ContextMenuLabel>
        <ContextMenuItem>
          Open
          <ContextMenuShortcut>⌘O</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Archive</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`

const submenuCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click for submenus
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      Open
      <ContextMenuShortcut>⌘O</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>Backlog</ContextMenuItem>
        <ContextMenuItem>In progress</ContextMenuItem>
        <ContextMenuItem>Done</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
    <ContextMenuSub>
      <ContextMenuSubTrigger>Share with</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>Menna Hassan</ContextMenuItem>
        <ContextMenuItem>Malek Adel</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
  </ContextMenuContent>
</ContextMenu>`

const selectionCode = `import * as React from "react"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function ContextMenuSelectionExample() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showRulers, setShowRulers] = React.useState(false)
  const [density, setDensity] = React.useState("comfortable")

  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
        Right click for view options
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>View</ContextMenuLabel>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          Show grid
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem
          checked={showRulers}
          onCheckedChange={setShowRulers}
        >
          Show rulers
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>Density</ContextMenuLabel>
        <ContextMenuRadioGroup onValueChange={setDensity} value={density}>
          <ContextMenuRadioItem value="comfortable">
            Comfortable
          </ContextMenuRadioItem>
          <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}`

const insetCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click for inset rows
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuLabel inset>Layout</ContextMenuLabel>
    <ContextMenuGroup>
      <ContextMenuItem inset>
        Align left
        <ContextMenuShortcut>⌘[</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem inset>Align center</ContextMenuItem>
      <ContextMenuItem inset>Align right</ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuSub>
      <ContextMenuSubTrigger inset>Distribute</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>Horizontally</ContextMenuItem>
        <ContextMenuItem>Vertically</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
  </ContextMenuContent>
</ContextMenu>`

const statesCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click for item states
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      Rename
      <ContextMenuShortcut>⌘R</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem disabled>
      Restore version
      <ContextMenuShortcut>⌘Z</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem className="text-[var(--bh-content-danger-default)]">
      Delete project
      <ContextMenuShortcut>⌫</ContextMenuShortcut>
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`

const rtlCode = `<div dir="rtl">
  <ContextMenu dir="rtl">
    <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
      انقر بزر الفأرة الأيمن
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuLabel>متتبع النيل للشحن</ContextMenuLabel>
      <ContextMenuItem>
        فتح
        <ContextMenuShortcut>⌘O</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem>تكرار</ContextMenuItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>نقل إلى</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuItem>قيد التنفيذ</ContextMenuItem>
          <ContextMenuItem>مكتملة</ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSeparator />
      <ContextMenuItem className="text-[var(--bh-content-danger-default)]">
        حذف
      </ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</div>`

export function ContextMenuPage() {
  return (
    <ComponentDocPage
      componentId="context-menu"
      title="Context Menu"
      description="Radix ContextMenu-backed right-click menu: labels, shortcuts, separators, submenus, checkbox and radio rows, inset alignment, disabled and destructive items, and mirrored RTL layout."
      base={{
        children: (
          <ContextMenu>
            <ContextMenuTrigger className={triggerClassName}>
              Right click
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuLabel>Nile Shipping tracker</ContextMenuLabel>
              <ContextMenuItem>
                Open
                <ContextMenuShortcut>⌘O</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>Duplicate</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>Archive</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        ),
        code: baseCode,
        description:
          "Right click inside the dashed area to open the menu. The trigger is an unstyled region you own; every tokenized surface lives in the portalled content.",
      }}
      alternatives={contextMenuAlternatives}
    />
  )
}

const contextMenuAlternatives: DocAlternative[] = [
  {
    id: "submenus",
    title: "Submenus",
    description:
      "ContextMenuSub nests a second panel behind a sub trigger; the trailing chevron flips automatically in RTL.",
    code: submenuCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for submenus
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>
            Open
            <ContextMenuShortcut>⌘O</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Backlog</ContextMenuItem>
              <ContextMenuItem>In progress</ContextMenuItem>
              <ContextMenuItem>Done</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Share with</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Menna Hassan</ContextMenuItem>
              <ContextMenuItem>Malek Adel</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    id: "selection",
    title: "Checkbox and radio rows",
    description:
      "Checkable rows reserve an indicator column on the inline-start edge, so a check mark and a radio dot land on the same axis.",
    code: selectionCode,
    children: <ContextMenuSelectionExample />,
  },
  {
    id: "inset",
    title: "Inset items and labels",
    description:
      "`inset` pads a row by the width of the indicator column, so plain items line up with checkable ones in the same menu.",
    code: insetCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for inset rows
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel inset>Layout</ContextMenuLabel>
          <ContextMenuGroup>
            <ContextMenuItem inset>
              Align left
              <ContextMenuShortcut>⌘[</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem inset>Align center</ContextMenuItem>
            <ContextMenuItem inset>Align right</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>Distribute</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Horizontally</ContextMenuItem>
              <ContextMenuItem>Vertically</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    id: "states",
    title: "Disabled and destructive items",
    description:
      "A disabled row drops to the disabled content token and stops receiving pointer events; a destructive row only overrides its text color, keeping the shared hover surface.",
    code: statesCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for item states
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>
            Rename
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>
            Restore version
            <ContextMenuShortcut>⌘Z</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem className="text-[var(--bh-content-danger-default)]">
            Delete project
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content with `dir=\"rtl\"` on the root: the panel anchors from the right, shortcuts move to the left edge, and the submenu chevron flips.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <ContextMenu dir="rtl">
          <ContextMenuTrigger className={triggerClassName}>
            انقر بزر الفأرة الأيمن
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuLabel>متتبع النيل للشحن</ContextMenuLabel>
            <ContextMenuItem>
              فتح
              <ContextMenuShortcut>⌘O</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>تكرار</ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>نقل إلى</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>قيد التنفيذ</ContextMenuItem>
                <ContextMenuItem>مكتملة</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSeparator />
            <ContextMenuItem className="text-[var(--bh-content-danger-default)]">
              حذف
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
    ),
  },
]

function ContextMenuSelectionExample() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showRulers, setShowRulers] = React.useState(false)
  const [density, setDensity] = React.useState("comfortable")

  return (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClassName}>
        Right click for view options
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>View</ContextMenuLabel>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          Show grid
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem
          checked={showRulers}
          onCheckedChange={setShowRulers}
        >
          Show rulers
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>Density</ContextMenuLabel>
        <ContextMenuRadioGroup onValueChange={setDensity} value={density}>
          <ContextMenuRadioItem value="comfortable">
            Comfortable
          </ContextMenuRadioItem>
          <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}
