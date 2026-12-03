import * as React from "react"
import {
  CalendarToday as CalendarTodayIcon,
  Description as DescriptionIcon,
  Group as GroupIcon,
  KeyboardReturn as KeyboardReturnIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  SwapVert as SwapVertIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
      <CommandInput shortcut="⌘K" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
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
      <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
      <CommandItem value="october-payroll">October payroll</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Actions">
      <CommandItem value="invite">Invite member</CommandItem>
      <CommandItem value="settings">Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const shortcutsCode = `<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem shortcut="⌘N" value="new-invoice">New invoice</CommandItem>
      <CommandItem shortcut="⌘I" value="invite">Invite member</CommandItem>
      <CommandItem shortcut="⌘," value="settings">Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const iconsCode = `import {
  CalendarToday as CalendarTodayIcon,
  Group as GroupIcon,
  Settings as SettingsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem icon={<CalendarTodayIcon />} value="request-leave">
        Request leave
      </CommandItem>
      <CommandItem icon={<GroupIcon />} value="atrib-labs-team">
        Team members
      </CommandItem>
      <CommandItem icon={<SettingsIcon />} value="settings">
        Settings
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const descriptionsCode = `<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem description="People & HR lead" value="laila-mansour">
        Laila Mansour
      </CommandItem>
      <CommandItem
        description="Leave, payroll, and office hours"
        value="atrib-labs-handbook"
      >
        Team handbook
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const selectedCode = `<Command defaultValue="october-payroll">
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
      <CommandItem value="october-payroll">October payroll</CommandItem>
      <CommandItem value="settings">Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const disabledCode = `<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Payroll">
      <CommandItem value="october-payroll">October payroll</CommandItem>
      <CommandItem disabled value="run-payroll">
        Run payroll (HR only)
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

const emptyCode = `const [search, setSearch] = React.useState("pizza order")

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
        <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
        <CommandItem value="october-payroll">October payroll</CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
)`

const footerCode = `import {
  KeyboardReturn as KeyboardReturnIcon,
  SwapVert as SwapVertIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

<Command>
  <CommandInput shortcut="⌘K" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
      <CommandItem value="october-payroll">October payroll</CommandItem>
    </CommandGroup>
  </CommandList>
  <CommandFooter>
    <CommandFooterHint icon={<SwapVertIcon />}>Navigate</CommandFooterHint>
    <CommandFooterHint icon={<KeyboardReturnIcon />}>Open</CommandFooterHint>
  </CommandFooter>
</Command>`

const keywordsCode = `const [search, setSearch] = React.useState("prefs")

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
          Team members
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
)`

const rtlCode = `<div dir="rtl">
  <Command dir="rtl" label="لوحة الأوامر">
    <CommandInput placeholder="ابحث أو اكتب أمرًا" />
    <CommandList>
      <CommandEmpty>لا توجد نتائج.</CommandEmpty>
      <CommandGroup heading="الصفحات">
        <CommandItem icon={<PersonIcon />} shortcut="⌘P" value="profile-ar">
          ليلى منصور
        </CommandItem>
        <CommandItem icon={<DescriptionIcon />} shortcut="⌘D" value="docs-ar">
          دليل الفريق
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="الإجراءات">
        <CommandItem icon={<GroupIcon />} value="members-ar">
          أعضاء الفريق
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
      description="A searchable list of commands people can run from the keyboard."
      base={{
        children: (
          <Command>
            <CommandInput shortcut="⌘K" />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Pages">
                <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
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
                    <PersonIcon data-anatomy-label="icon" />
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function CommandEmptyExample() {
  const [search, setSearch] = React.useState("pizza order")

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
          <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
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
          <CommandItem keywords={["prefs", "preferences", "config"]} value="settings">
            Settings
          </CommandItem>
          <CommandItem keywords={["people", "teammates"]} value="atrib-labs-team">
            Team members
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const commandAlternatives: DocAlternative[] = [
  {
    id: "groups",
    title: "Groups",
    code: groupsCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
            <CommandItem value="october-payroll">October payroll</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem value="invite">Invite member</CommandItem>
            <CommandItem value="settings">Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    id: "shortcuts",
    title: "Shortcuts",
    code: shortcutsCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem shortcut="⌘N" value="new-invoice">New invoice</CommandItem>
            <CommandItem shortcut="⌘I" value="invite">Invite member</CommandItem>
            <CommandItem shortcut="⌘," value="settings">Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    id: "icons",
    title: "With icons",
    code: iconsCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem icon={<CalendarTodayIcon />} value="request-leave">
              Request leave
            </CommandItem>
            <CommandItem icon={<GroupIcon />} value="atrib-labs-team">
              Team members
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
    id: "descriptions",
    title: "With description",
    code: descriptionsCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem description="People & HR lead" value="laila-mansour">
              Laila Mansour
            </CommandItem>
            <CommandItem
              description="Leave, payroll, and office hours"
              value="atrib-labs-handbook"
            >
              Team handbook
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    id: "states",
    title: "Selected",
    code: selectedCode,
    children: (
      <Command defaultValue="october-payroll">
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
            <CommandItem value="october-payroll">October payroll</CommandItem>
            <CommandItem value="settings">Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Payroll">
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
    code: emptyCode,
    children: <CommandEmptyExample />,
  },
  {
    id: "footer",
    title: "With footer",
    code: footerCode,
    children: (
      <Command>
        <CommandInput shortcut="⌘K" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem value="atrib-clinics-app">Clinic booking app</CommandItem>
            <CommandItem value="october-payroll">October payroll</CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter>
          <CommandFooterHint icon={<SwapVertIcon />}>Navigate</CommandFooterHint>
          <CommandFooterHint icon={<KeyboardReturnIcon />}>Open</CommandFooterHint>
        </CommandFooter>
      </Command>
    ),
  },
  {
    id: "keywords",
    title: "Keywords",
    code: keywordsCode,
    children: <CommandKeywordsExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <Command dir="rtl" label="لوحة الأوامر">
          <CommandInput placeholder="ابحث أو اكتب أمرًا" />
          <CommandList>
            <CommandEmpty>لا توجد نتائج.</CommandEmpty>
            <CommandGroup heading="الصفحات">
              <CommandItem icon={<PersonIcon />} shortcut="⌘P" value="profile-ar">
                ليلى منصور
              </CommandItem>
              <CommandItem icon={<DescriptionIcon />} shortcut="⌘D" value="docs-ar">
                دليل الفريق
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="الإجراءات">
              <CommandItem icon={<GroupIcon />} value="members-ar">
                أعضاء الفريق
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
