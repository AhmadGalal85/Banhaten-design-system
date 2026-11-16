import * as React from "react"
import {
  ArrowUpDownIcon,
  CalendarIcon,
  CornerDownLeftIcon,
  FileTextIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandFooterHint,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

const footerCode = `import { ArrowUpDownIcon, CornerDownLeftIcon } from "lucide-react"

<Command>
  <CommandInput shortcut="⌘K" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
      <CommandItem value="october-payroll">October payroll</CommandItem>
    </CommandGroup>
  </CommandList>
  <CommandFooter>
    <CommandFooterHint icon={<ArrowUpDownIcon />}>Navigate</CommandFooterHint>
    <CommandFooterHint icon={<CornerDownLeftIcon />}>Open</CommandFooterHint>
  </CommandFooter>
</Command>`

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
      <CommandInput shortcut="⌘K" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
          <CommandItem value="october-payroll">October payroll</CommandItem>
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
      <CommandItem value="atrib-clinics-app">
        Atrib Clinics app
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem value="october-payroll">
        October payroll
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
      <CommandItem
        description="People & HR lead"
        icon={<UserIcon />}
        shortcut="⌘P"
        value="laila-mansour"
      >
        Laila Mansour
      </CommandItem>
      <CommandItem
        description="Leave, payroll, and office hours"
        icon={<FileTextIcon />}
        shortcut="⌘D"
        value="atrib-labs-handbook"
      >
        Atrib Labs handbook
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Actions">
      <CommandItem icon={<CalendarIcon />} value="request-leave">
        Request leave
      </CommandItem>
      <CommandItem icon={<SettingsIcon />} value="settings">
        Settings
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const statesCode = `<Command defaultValue="october-payroll">
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
      <CommandItem value="october-payroll">October payroll</CommandItem>
      <CommandItem disabled value="run-payroll">
        Run payroll (HR only)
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
  const [search, setSearch] = React.useState("fiteer order")

  return (
    <Command>
      <CommandInput onValueChange={setSearch} value={search} />
      <CommandList>
        <CommandEmpty
          description="Try using different keywords"
          icon
          title="No results found"
        />
        <CommandGroup heading="Pages">
          <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
          <CommandItem value="october-payroll">October payroll</CommandItem>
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
          <CommandItem keywords={["people", "teammates"]} value="atrib-labs-team">
            Atrib Labs team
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
        <CommandItem icon={<UserIcon />} shortcut="⌘P" value="profile-ar">
          ليلى منصور
        </CommandItem>
        <CommandItem icon={<FileTextIcon />} shortcut="⌘D" value="docs-ar">
          دليل أتريب لابز
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="الإجراءات">
        <CommandItem icon={<UsersIcon />} value="members-ar">
          فريق أتريب لابز
        </CommandItem>
        <CommandItem icon={<SettingsIcon />} value="settings-ar">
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
            <CommandInput shortcut="⌘K" />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Pages">
                <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
                <CommandItem value="october-payroll">October payroll</CommandItem>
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
              { id: "icon-description", label: "icon + description" },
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
                description={
                  selection.row === "icon-description"
                    ? "People & HR lead"
                    : undefined
                }
                disabled={selection.state === "disabled"}
                icon={
                  selection.row === "icon" ||
                  selection.row === "icon-shortcut" ||
                  selection.row === "icon-description" ? (
                    <UserIcon data-anatomy-label="icon" />
                  ) : undefined
                }
                shortcut={
                  selection.row === "shortcut" ||
                  selection.row === "icon-shortcut"
                    ? "⌘P"
                    : undefined
                }
                value="laila-mansour"
              >
                Laila Mansour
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
            <CommandItem value="atrib-clinics-app">
              Atrib Clinics app
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem value="october-payroll">
              October payroll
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
    title: "Icon tiles and descriptions",
    description:
      "`icon` puts the glyph in a 32px soft tile, `description` adds a second line under the title, and `shortcut` pins a key chip to the inline-end edge.",
    code: iconsCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem
              description="People & HR lead"
              icon={<UserIcon />}
              shortcut="⌘P"
              value="laila-mansour"
            >
              Laila Mansour
            </CommandItem>
            <CommandItem
              description="Leave, payroll, and office hours"
              icon={<FileTextIcon />}
              shortcut="⌘D"
              value="atrib-labs-handbook"
            >
              Atrib Labs handbook
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem icon={<CalendarIcon />} value="request-leave">
              Request leave
            </CommandItem>
            <CommandItem icon={<SettingsIcon />} value="settings">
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
      <Command defaultValue="october-payroll">
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
            <CommandItem value="october-payroll">October payroll</CommandItem>
            <CommandItem disabled value="run-payroll">
              Run payroll (HR only)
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
      "When the query matches nothing, CommandEmpty takes over the list area with the Figma empty section: 80/20 padding around a centered column. `icon` (`true` for the search glyph) adds a 40px round tile, `title` a body-lg medium headline, and `description` a subtle line; plain children still render as before. The search here is held at a term no row matches.",
    code: emptyCode,
    children: <CommandEmptyExample />,
  },
  {
    id: "footer",
    title: "Footer hints",
    description:
      "CommandFooter is the Figma CommandBar footer: a 48px bar with 12 padding and a border-subtle top rule drawn inside, so it adds no height. Each CommandFooterHint pairs a 16px muted glyph with a body-sm subtle label, 16 apart; pass a Kbd as `icon` for key chips instead.",
    code: footerCode,
    children: (
      <Command>
        <CommandInput shortcut="⌘K" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
            <CommandItem value="october-payroll">October payroll</CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter>
          <CommandFooterHint icon={<ArrowUpDownIcon />}>Navigate</CommandFooterHint>
          <CommandFooterHint icon={<CornerDownLeftIcon />}>Open</CommandFooterHint>
        </CommandFooter>
      </Command>
    ),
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
              <CommandItem icon={<UserIcon />} shortcut="⌘P" value="profile-ar">
                ليلى منصور
              </CommandItem>
              <CommandItem icon={<FileTextIcon />} shortcut="⌘D" value="docs-ar">
                دليل أتريب لابز
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="الإجراءات">
              <CommandItem icon={<UsersIcon />} value="members-ar">
                فريق أتريب لابز
              </CommandItem>
              <CommandItem icon={<SettingsIcon />} value="settings-ar">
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
  const [search, setSearch] = React.useState("fiteer order")

  return (
    <Command>
      <CommandInput onValueChange={setSearch} value={search} />
      <CommandList>
        <CommandEmpty
          description="Try using different keywords"
          icon
          title="No results found"
        />
        <CommandGroup heading="Pages">
          <CommandItem value="atrib-clinics-app">Atrib Clinics app</CommandItem>
          <CommandItem value="october-payroll">October payroll</CommandItem>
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
          <CommandItem keywords={["people", "teammates"]} value="atrib-labs-team">
            Atrib Labs team
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
