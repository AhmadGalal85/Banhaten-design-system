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
        <ContextMenuLabel>Website redesign</ContextMenuLabel>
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
    <ContextMenuItem>Open</ContextMenuItem>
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

const checkboxCode = `const [showGrid, setShowGrid] = React.useState(true)
const [showRulers, setShowRulers] = React.useState(false)

return (
  <ContextMenu>
    <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
      Right click for view options
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
        Show grid
      </ContextMenuCheckboxItem>
      <ContextMenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
        Show rulers
      </ContextMenuCheckboxItem>
    </ContextMenuContent>
  </ContextMenu>
)`

const radioCode = `const [density, setDensity] = React.useState("comfortable")

return (
  <ContextMenu>
    <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
      Right click for density
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuRadioGroup onValueChange={setDensity} value={density}>
        <ContextMenuRadioItem value="comfortable">Comfortable</ContextMenuRadioItem>
        <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
    </ContextMenuContent>
  </ContextMenu>
)`

const shortcutsCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click for shortcuts
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      Open
      <ContextMenuShortcut>⌘O</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem>
      Duplicate
      <ContextMenuShortcut>⌘D</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem>
      Rename
      <ContextMenuShortcut>⌘R</ContextMenuShortcut>
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`

const groupsCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click for groups
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuLabel>File</ContextMenuLabel>
    <ContextMenuGroup>
      <ContextMenuItem>Open</ContextMenuItem>
      <ContextMenuItem>Download</ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuLabel>Share</ContextMenuLabel>
    <ContextMenuGroup>
      <ContextMenuItem>Copy link</ContextMenuItem>
      <ContextMenuItem>Invite people</ContextMenuItem>
    </ContextMenuGroup>
  </ContextMenuContent>
</ContextMenu>`

const insetCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click for inset rows
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuLabel inset>Align</ContextMenuLabel>
    <ContextMenuItem inset>Left</ContextMenuItem>
    <ContextMenuItem inset>Center</ContextMenuItem>
    <ContextMenuItem inset>Right</ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger inset>Distribute</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>Horizontally</ContextMenuItem>
        <ContextMenuItem>Vertically</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
  </ContextMenuContent>
</ContextMenu>`

const disabledCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click for disabled items
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Rename</ContextMenuItem>
    <ContextMenuItem disabled>Restore version</ContextMenuItem>
    <ContextMenuItem disabled>Move to shared drive</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`

const destructiveCode = `<ContextMenu>
  <ContextMenuTrigger className="flex h-32 w-64 items-center justify-center rounded-xl border border-dashed border-[var(--bh-border-default)] text-sm">
    Right click to delete
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Rename</ContextMenuItem>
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
      <ContextMenuLabel>إعادة تصميم الموقع</ContextMenuLabel>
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
      description="A menu of actions that opens when people right-click an item."
      base={{
        children: (
          <ContextMenu>
            <ContextMenuTrigger className={triggerClassName}>
              Right click
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuLabel>Website redesign</ContextMenuLabel>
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function CheckboxItemsExample() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showRulers, setShowRulers] = React.useState(false)

  return (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClassName}>
        Right click for view options
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          Show grid
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
          Show rulers
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function RadioItemsExample() {
  const [density, setDensity] = React.useState("comfortable")

  return (
    <ContextMenu>
      <ContextMenuTrigger className={triggerClassName}>
        Right click for density
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuRadioGroup onValueChange={setDensity} value={density}>
          <ContextMenuRadioItem value="comfortable">Comfortable</ContextMenuRadioItem>
          <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const contextMenuAlternatives: DocAlternative[] = [
  {
    id: "submenus",
    title: "Submenus",
    code: submenuCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for submenus
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Open</ContextMenuItem>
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
    title: "Checkbox items",
    code: checkboxCode,
    children: <CheckboxItemsExample />,
  },
  {
    id: "radio",
    title: "Radio items",
    code: radioCode,
    children: <RadioItemsExample />,
  },
  {
    id: "shortcuts",
    title: "Shortcuts",
    code: shortcutsCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for shortcuts
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>
            Open
            <ContextMenuShortcut>⌘O</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Duplicate
            <ContextMenuShortcut>⌘D</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Rename
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    id: "groups",
    title: "Groups and labels",
    code: groupsCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for groups
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>File</ContextMenuLabel>
          <ContextMenuGroup>
            <ContextMenuItem>Open</ContextMenuItem>
            <ContextMenuItem>Download</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuLabel>Share</ContextMenuLabel>
          <ContextMenuGroup>
            <ContextMenuItem>Copy link</ContextMenuItem>
            <ContextMenuItem>Invite people</ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    id: "inset",
    title: "Inset",
    code: insetCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for inset rows
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel inset>Align</ContextMenuLabel>
          <ContextMenuItem inset>Left</ContextMenuItem>
          <ContextMenuItem inset>Center</ContextMenuItem>
          <ContextMenuItem inset>Right</ContextMenuItem>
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
    title: "Disabled",
    code: disabledCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click for disabled items
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Rename</ContextMenuItem>
          <ContextMenuItem disabled>Restore version</ContextMenuItem>
          <ContextMenuItem disabled>Move to shared drive</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    id: "destructive",
    title: "Destructive",
    code: destructiveCode,
    children: (
      <ContextMenu>
        <ContextMenuTrigger className={triggerClassName}>
          Right click to delete
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Rename</ContextMenuItem>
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
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <ContextMenu dir="rtl">
          <ContextMenuTrigger className={triggerClassName}>
            انقر بزر الفأرة الأيمن
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuLabel>إعادة تصميم الموقع</ContextMenuLabel>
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
