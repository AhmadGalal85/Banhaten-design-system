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
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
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

const submenusCode = `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New file
        <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
      <MenubarSub>
        <MenubarSubTrigger>Open recent</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem>Invoice template</MenubarItem>
          <MenubarItem>Team handbook</MenubarItem>
          <MenubarItem>Launch plan</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
      <MenubarSeparator />
      <MenubarSub>
        <MenubarSubTrigger>Export as</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem>PDF</MenubarItem>
          <MenubarItem>Word document</MenubarItem>
          <MenubarItem disabled>Web page</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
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
        <MenubarItem>Website redesign</MenubarItem>
        <MenubarItem>Clinic booking app</MenubarItem>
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

const insetCode = `function MenubarLayout() {
  const [sidebar, setSidebar] = React.useState(true)

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Layout</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel inset>Panels</MenubarLabel>
          <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
            Sidebar
          </MenubarCheckboxItem>
          <MenubarItem inset>Reset layout</MenubarItem>
          <MenubarItem inset>Full screen</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`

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

function MenubarLayout() {
  const [sidebar, setSidebar] = React.useState(true)

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Layout</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel inset>Panels</MenubarLabel>
          <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
            Sidebar
          </MenubarCheckboxItem>
          <MenubarItem inset>Reset layout</MenubarItem>
          <MenubarItem inset>Full screen</MenubarItem>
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
      description="A row of menus across the top of an app, like File and Edit."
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
    id: "submenus",
    title: "Submenus",
    code: submenusCode,
    children: (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              New file
              <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger>Open recent</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>Invoice template</MenubarItem>
                <MenubarItem>Team handbook</MenubarItem>
                <MenubarItem>Launch plan</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>Export as</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>PDF</MenubarItem>
                <MenubarItem>Word document</MenubarItem>
                <MenubarItem disabled>Web page</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
  },
  {
    id: "checkbox-items",
    title: "Checkbox items",
    code: checkboxItemsCode,
    children: <MenubarPanels />,
  },
  {
    id: "radio-items",
    title: "Radio items",
    code: radioItemsCode,
    children: <MenubarAppearance />,
  },
  {
    id: "groups",
    title: "Groups",
    code: groupsCode,
    children: (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>Atrib Labs</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Recent</MenubarLabel>
            <MenubarGroup>
              <MenubarItem>Website redesign</MenubarItem>
              <MenubarItem>Clinic booking app</MenubarItem>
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
    id: "inset",
    title: "Inset items",
    code: insetCode,
    children: <MenubarLayout />,
  },
  {
    id: "disabled",
    title: "Disabled",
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
    title: "Right to left",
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
