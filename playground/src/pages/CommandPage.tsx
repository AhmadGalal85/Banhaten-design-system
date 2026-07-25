import * as React from "react"
import {
  CalendarIcon,
  FileTextIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

const baseCode = `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export function CommandBase() {
  return (
    <Command>
      <CommandInput />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem value="profile">Profile</CommandItem>
          <CommandItem value="docs">Docs</CommandItem>
          <CommandItem value="settings">Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}`

const groupsCode = `<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="profile">
        Profile
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem value="docs">
        Docs
        <CommandShortcut>⌘D</CommandShortcut>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Actions">
      <CommandItem value="invite">
        Invite member
        <CommandShortcut>⌘I</CommandShortcut>
      </CommandItem>
      <CommandItem value="settings">Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const iconsCode = `import { CalendarIcon, FileTextIcon, SettingsIcon, UserIcon } from "lucide-react"

<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="profile">
        <UserIcon className="size-4" />
        Profile
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem value="docs">
        <FileTextIcon className="size-4" />
        Docs
        <CommandShortcut>⌘D</CommandShortcut>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Actions">
      <CommandItem value="schedule">
        <CalendarIcon className="size-4" />
        Schedule review
      </CommandItem>
      <CommandItem value="settings">
        <SettingsIcon className="size-4" />
        Settings
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const statesCode = `<Command defaultValue="docs">
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="profile">Profile</CommandItem>
      <CommandItem value="docs">Docs</CommandItem>
      <CommandItem disabled value="billing">
        Billing (owner only)
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const emptyCode = `import * as React from "react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export function CommandEmptyExample() {
  const [search, setSearch] = React.useState("archive board")

  return (
    <Command>
      <CommandInput onValueChange={setSearch} value={search} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem value="profile">Profile</CommandItem>
          <CommandItem value="docs">Docs</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}`

const keywordsCode = `import * as React from "react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export function CommandKeywordsExample() {
  const [search, setSearch] = React.useState("prefs")

  return (
    <Command>
      <CommandInput onValueChange={setSearch} value={search} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem keywords={["prefs", "preferences", "config"]} value="settings">
            Settings
          </CommandItem>
          <CommandItem keywords={["people", "teammates"]} value="members">
            Members
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}`

const rtlCode = `<div dir="rtl">
  <Command dir="rtl" label="لوحة الأوامر">
    <CommandInput placeholder="ابحث أو اكتب أمرًا" />
    <CommandList>
      <CommandEmpty>لا توجد نتائج.</CommandEmpty>
      <CommandGroup heading="الصفحات">
        <CommandItem value="profile-ar">
          <UserIcon className="size-4" />
          الملف الشخصي
          <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem value="docs-ar">
          <FileTextIcon className="size-4" />
          المستندات
          <CommandShortcut>⌘D</CommandShortcut>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="الإجراءات">
        <CommandItem value="members-ar">
          <UsersIcon className="size-4" />
          الأعضاء
        </CommandItem>
        <CommandItem value="settings-ar">
          <SettingsIcon className="size-4" />
          الإعدادات
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
</div>`

export function CommandPage() {
  return (
    <ComponentDocPage
      componentId="command"
      title="Command"
      description="cmdk-backed command menu: search filtering, grouped results, separators, shortcut slots, keyword aliases, selected and disabled rows, the empty state, and bilingual RTL layout."
      base={{
        children: (
          <Command>
            <CommandInput />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Pages">
                <CommandItem value="profile">Profile</CommandItem>
                <CommandItem value="docs">Docs</CommandItem>
                <CommandItem value="settings">Settings</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        ),
        code: baseCode,
        description:
          "A single group of plain rows behind the search input. Type to filter; arrow keys move the highlight, which is what the data-selected row style renders.",
      }}
      anatomy={{
        description:
          "Measured on a command row, the repeating unit of the menu. The panel chrome is stripped back to the row so padding, gap, minimum height, and radius read directly off the item.",
        measureSelector: "[data-slot=command-item]",
        options: [
          {
            id: "row",
            label: "Row",
            values: [
              { id: "default", label: "default" },
              { id: "icon", label: "icon" },
              { id: "shortcut", label: "shortcut" },
              { id: "icon-shortcut", label: "icon + shortcut" },
            ],
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "disabled", label: "disabled" },
            ],
          },
        ],
        render: (selection) => (
          <Command className="w-fit bg-transparent shadow-none">
            <CommandList className="max-h-none p-0">
              <CommandItem
                disabled={selection.state === "disabled"}
                value="profile"
              >
                {(selection.row === "icon" ||
                  selection.row === "icon-shortcut") && (
                  <UserIcon data-anatomy-label="icon" className="size-4" />
                )}
                Profile
                {(selection.row === "shortcut" ||
                  selection.row === "icon-shortcut") && (
                  <CommandShortcut>⌘P</CommandShortcut>
                )}
              </CommandItem>
            </CommandList>
          </Command>
        ),
      }}
      alternatives={commandAlternatives}
    />
  )
}

const commandAlternatives: DocAlternative[] = [
  {
    id: "groups",
    title: "Groups, separators, and shortcuts",
    description:
      "Group headings label sections, CommandSeparator divides them, and CommandShortcut pins the key hint to the inline-end edge.",
    code: groupsCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="profile">
              Profile
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem value="docs">
              Docs
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem value="invite">
              Invite member
              <CommandShortcut>⌘I</CommandShortcut>
            </CommandItem>
            <CommandItem value="settings">Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    id: "icons",
    title: "Leading icons",
    description:
      "Icons are ordinary children: the row is a flex line with a token gap, so an icon, a label, and a shortcut all sit on the same baseline.",
    code: iconsCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="profile">
              <UserIcon className="size-4" />
              Profile
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem value="docs">
              <FileTextIcon className="size-4" />
              Docs
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem value="schedule">
              <CalendarIcon className="size-4" />
              Schedule review
            </CommandItem>
            <CommandItem value="settings">
              <SettingsIcon className="size-4" />
              Settings
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    id: "states",
    title: "Selected and disabled rows",
    description:
      "`defaultValue` pre-selects a row so the highlight is visible without keyboard input, and `disabled` rows drop to the disabled content token and stop receiving pointer events.",
    code: statesCode,
    children: (
      <Command defaultValue="docs">
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="profile">Profile</CommandItem>
            <CommandItem value="docs">Docs</CommandItem>
            <CommandItem disabled value="billing">
              Billing (owner only)
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    id: "empty",
    title: "Empty state",
    description:
      "When the query matches nothing, CommandEmpty takes over the list area. The search here is held at a term no row matches.",
    code: emptyCode,
    children: <CommandEmptyExample />,
  },
  {
    id: "keywords",
    title: "Keyword aliases",
    description:
      "`keywords` widens what a row matches without changing its label, so \"prefs\" still finds Settings.",
    code: keywordsCode,
    children: <CommandKeywordsExample />,
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors the search icon, row padding, and the shortcut slot — the shortcut uses `ms-auto`, so it moves to the left edge without any per-locale override.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <Command dir="rtl" label="لوحة الأوامر">
          <CommandInput placeholder="ابحث أو اكتب أمرًا" />
          <CommandList>
            <CommandEmpty>لا توجد نتائج.</CommandEmpty>
            <CommandGroup heading="الصفحات">
              <CommandItem value="profile-ar">
                <UserIcon className="size-4" />
                الملف الشخصي
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem value="docs-ar">
                <FileTextIcon className="size-4" />
                المستندات
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="الإجراءات">
              <CommandItem value="members-ar">
                <UsersIcon className="size-4" />
                الأعضاء
              </CommandItem>
              <CommandItem value="settings-ar">
                <SettingsIcon className="size-4" />
                الإعدادات
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    ),
  },
]

function CommandEmptyExample() {
  const [search, setSearch] = React.useState("archive board")

  return (
    <Command>
      <CommandInput onValueChange={setSearch} value={search} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem value="profile">Profile</CommandItem>
          <CommandItem value="docs">Docs</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

function CommandKeywordsExample() {
  const [search, setSearch] = React.useState("prefs")

  return (
    <Command>
      <CommandInput onValueChange={setSearch} value={search} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem
            keywords={["prefs", "preferences", "config"]}
            value="settings"
          >
            Settings
          </CommandItem>
          <CommandItem keywords={["people", "teammates"]} value="members">
            Members
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
