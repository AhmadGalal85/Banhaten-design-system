import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"

const baseCode = `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function MenubarBase() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Open</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Export</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Toggle sidebar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`

const shortcutsCode = `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Edit</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        Undo
        <MenubarShortcut>⌘Z</MenubarShortcut>
      </MenubarItem>
      <MenubarItem>
        Redo
        <MenubarShortcut>⇧⌘Z</MenubarShortcut>
      </MenubarItem>
      <MenubarSeparator />
      <MenubarItem>
        Cut
        <MenubarShortcut>⌘X</MenubarShortcut>
      </MenubarItem>
      <MenubarItem>
        Copy
        <MenubarShortcut>⌘C</MenubarShortcut>
      </MenubarItem>
      <MenubarItem>
        Paste
        <MenubarShortcut>⌘V</MenubarShortcut>
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`

const checkboxItemsCode = `function MenubarPanels() {
  const [sidebar, setSidebar] = React.useState(true)
  const [rulers, setRulers] = React.useState(false)
  const [grid, setGrid] = React.useState(true)

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Panels</MenubarLabel>
          <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
            Sidebar
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={rulers} onCheckedChange={setRulers}>
            Rulers
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid}>
            Pixel grid
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`

const radioItemsCode = `function MenubarAppearance() {
  const [theme, setTheme] = React.useState("system")

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Appearance</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Theme</MenubarLabel>
          <MenubarRadioGroup value={theme} onValueChange={setTheme}>
            <MenubarRadioItem value="light">Light</MenubarRadioItem>
            <MenubarRadioItem value="dark">Dark</MenubarRadioItem>
            <MenubarRadioItem value="system">System</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`

const groupsCode = `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Atrib Labs</MenubarTrigger>
    <MenubarContent>
      <MenubarLabel>Recent</MenubarLabel>
      <MenubarGroup>
        <MenubarItem inset>Nile Shipping tracker</MenubarItem>
        <MenubarItem inset>Atrib Clinics booking</MenubarItem>
      </MenubarGroup>
      <MenubarSeparator />
      <MenubarLabel>Actions</MenubarLabel>
      <MenubarGroup>
        <MenubarItem>
          New workspace
          <MenubarShortcut>⌘⇧N</MenubarShortcut>
        </MenubarItem>
        <MenubarItem>Invite members</MenubarItem>
      </MenubarGroup>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`

const disabledCode = `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New</MenubarItem>
      <MenubarItem disabled>
        Import
        <MenubarShortcut>⌘I</MenubarShortcut>
      </MenubarItem>
      <MenubarSeparator />
      <MenubarItem disabled>Move to trash</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger disabled>Publish</MenubarTrigger>
  </MenubarMenu>
</Menubar>`

const rtlCode = `<div dir="rtl">
  <Menubar dir="rtl">
    <MenubarMenu>
      <MenubarTrigger>ملف</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          جديد
          <MenubarShortcut>⌘N</MenubarShortcut>
        </MenubarItem>
        <MenubarItem>فتح</MenubarItem>
        <MenubarSeparator />
        <MenubarItem disabled>تصدير</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>عرض</MenubarTrigger>
      <MenubarContent>
        <MenubarLabel>اللوحات</MenubarLabel>
        <MenubarItem inset>الشريط الجانبي</MenubarItem>
        <MenubarItem inset>المساطر</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</div>`

function MenubarPanels() {
  const [sidebar, setSidebar] = React.useState(true)
  const [rulers, setRulers] = React.useState(false)
  const [grid, setGrid] = React.useState(true)

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Panels</MenubarLabel>
          <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
            Sidebar
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={rulers} onCheckedChange={setRulers}>
            Rulers
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid}>
            Pixel grid
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

function MenubarAppearance() {
  const [theme, setTheme] = React.useState("system")

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Appearance</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Theme</MenubarLabel>
          <MenubarRadioGroup value={theme} onValueChange={setTheme}>
            <MenubarRadioItem value="light">Light</MenubarRadioItem>
            <MenubarRadioItem value="dark">Dark</MenubarRadioItem>
            <MenubarRadioItem value="system">System</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

export function MenubarPage() {
  return (
    <ComponentDocPage
      componentId="menubar"
      title="Menubar"
      description="Radix Menubar-backed application menu: triggers, shortcut rows, checkbox and radio items, grouped and inset items, disabled affordances, and an RTL menubar."
      base={{
        children: (
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  New
                  <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>Open</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Export</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Toggle sidebar</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        ),
        code: baseCode,
        description:
          "The canonical menubar with two menus. Open a trigger to see the tokenized menu surface; every alternative below varies one axis of this component.",
      }}
      alternatives={menubarAlternatives}
    />
  )
}

const menubarAlternatives: DocAlternative[] = [
  {
    id: "shortcuts",
    title: "Shortcuts",
    description:
      "`MenubarShortcut` pushes the hint to the inline end with the muted content token, so item labels stay left aligned.",
    code: shortcutsCode,
    children: (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              Undo
              <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Redo
              <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>
              Cut
              <MenubarShortcut>⌘X</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Copy
              <MenubarShortcut>⌘C</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Paste
              <MenubarShortcut>⌘V</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
  },
  {
    id: "checkbox-items",
    title: "Checkbox items",
    description:
      "Multi-select rows reserve an inline-start indicator column so checked and unchecked labels never shift.",
    code: checkboxItemsCode,
    children: <MenubarPanels />,
  },
  {
    id: "radio-items",
    title: "Radio items",
    description:
      "A single-choice group inside one menu; the dot indicator reuses the same reserved indicator column as checkbox items.",
    code: radioItemsCode,
    children: <MenubarAppearance />,
  },
  {
    id: "groups",
    title: "Labels, groups, and inset items",
    description:
      "Section labels and separators split one menu into scannable groups; `inset` aligns plain items with indicator rows.",
    code: groupsCode,
    children: (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>Atrib Labs</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Recent</MenubarLabel>
            <MenubarGroup>
              <MenubarItem inset>Nile Shipping tracker</MenubarItem>
              <MenubarItem inset>Atrib Clinics booking</MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarLabel>Actions</MenubarLabel>
            <MenubarGroup>
              <MenubarItem>
                New workspace
                <MenubarShortcut>⌘⇧N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>Invite members</MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    description:
      "Disabled items drop to the disabled content token and stop receiving pointer and keyboard highlight; a disabled trigger never opens.",
    code: disabledCode,
    children: (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New</MenubarItem>
            <MenubarItem disabled>
              Import
              <MenubarShortcut>⌘I</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem disabled>Move to trash</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger disabled>Publish</MenubarTrigger>
        </MenubarMenu>
      </Menubar>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic menus mirror trigger order, item padding, inset offset, and shortcut placement from the direction alone.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <Menubar dir="rtl">
          <MenubarMenu>
            <MenubarTrigger>ملف</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                جديد
                <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>فتح</MenubarItem>
              <MenubarSeparator />
              <MenubarItem disabled>تصدير</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>عرض</MenubarTrigger>
            <MenubarContent>
              <MenubarLabel>اللوحات</MenubarLabel>
              <MenubarItem inset>الشريط الجانبي</MenubarItem>
              <MenubarItem inset>المساطر</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>
    ),
  },
]
