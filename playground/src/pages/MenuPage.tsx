import * as React from "react"
import {
  Add as AddIcon,
  Archive as ArchiveIcon,
  CalendarToday as CalendarTodayIcon,
  ChevronRight as ChevronRightIcon,
  ContentCopy as ContentCopyIcon,
  CreditCard as CreditCardIcon,
  DarkMode as DarkModeIcon,
  Download as DownloadIcon,
  Edit as EditIcon,
  Event as EventIcon,
  Folder as FolderIcon,
  Groups as GroupsIcon,
  Help as HelpIcon,
  Keyboard as KeyboardIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Language as LanguageIcon,
  Link as LinkIcon,
  Logout as LogoutIcon,
  Mail as MailIcon,
  NoteAdd as NoteAddIcon,
  Notifications as NotificationsIcon,
  OpenInNew as OpenInNewIcon,
  Person as PersonIcon,
  PersonAdd as PersonAddIcon,
  RocketLaunch as RocketLaunchIcon,
  Settings as SettingsIcon,
  Share as ShareIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
          <NoteAddIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>New file</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>N</MenuItemMeta>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <EditIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Rename</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>R</MenuItemMeta>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <ContentCopyIcon />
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
                <NoteAddIcon />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>New file</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>N</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <EditIcon />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Rename</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>R</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <ContentCopyIcon />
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
              <AddIcon />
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

function NotificationsExample() {
  const [email, setEmail] = React.useState(true)
  const [push, setPush] = React.useState(false)
  const [summary, setSummary] = React.useState(true)
  const [dark, setDark] = React.useState(false)

  return (
    <MenuPreview aria-label="Notification settings" className="w-[var(--bh-width-3xs-256)]">
      <MenuLabel label="Notifications" />
      <MenuItem onClick={() => setEmail((value) => !value)}>
        <MenuItemIcon>
          <MailIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Email</MenuItemTitle>
        </MenuItemText>
        <MenuItemSwitch active={email} />
      </MenuItem>
      <MenuItem onClick={() => setPush((value) => !value)}>
        <MenuItemIcon>
          <NotificationsIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Push</MenuItemTitle>
        </MenuItemText>
        <MenuItemSwitch active={push} />
      </MenuItem>
      <MenuItem onClick={() => setSummary((value) => !value)}>
        <MenuItemIcon>
          <CalendarTodayIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Weekly summary</MenuItemTitle>
        </MenuItemText>
        <MenuItemSwitch active={summary} />
      </MenuItem>
      <MenuSeparator />
      <MenuItem onClick={() => setDark((value) => !value)}>
        <MenuItemIcon>
          <DarkModeIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Dark mode</MenuItemTitle>
        </MenuItemText>
        <MenuItemSwitch active={dark} />
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <LanguageIcon />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Language</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>English</MenuItemMeta>
        <MenuItemIcon position="trailing">
          <ChevronRightIcon data-rtl-flip="true" />
        </MenuItemIcon>
      </MenuItem>
    </MenuPreview>
  )
}

function RadioItemsExample() {
  const [sort, setSort] = React.useState("newest")

  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button size="md" variant="outline">
          Sort by
          <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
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
/* Examples, matching the Figma Menu examples board                    */
/* ------------------------------------------------------------------ */

const menuAlternatives: DocAlternative[] = [
  {
    id: "dropdown",
    title: "Dropdown",
    code: `<MenuRoot>
  <MenuTrigger asChild>
    <Button size="md" variant="outline">
      <AddIcon aria-hidden="true" data-icon="inline-start" />
      Actions
      <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
    </Button>
  </MenuTrigger>
  <MenuPortal>
    <MenuContent align="start" aria-label="Actions menu" sideOffset={6}>
      <MenuItem>
        <MenuItemIcon>
          <NoteAddIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>New file</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>⌘N</MenuItemMeta>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <EditIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Rename</MenuItemTitle>
        </MenuItemText>
        <MenuItemMeta>⌘R</MenuItemMeta>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <ContentCopyIcon aria-hidden="true" />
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
            <AddIcon aria-hidden="true" data-icon="inline-start" />
            Actions
            <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent align="start" aria-label="Actions menu" sideOffset={6}>
            <MenuItem>
              <MenuItemIcon>
                <NoteAddIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>New file</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>⌘N</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <EditIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Rename</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>⌘R</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <ContentCopyIcon aria-hidden="true" />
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
    id: "account",
    title: "Account",
    code: `<MenuPreview aria-label="Account menu" className="w-[var(--bh-width-3xs-256)]">
  <MenuItem kind="multiline">
    <MenuItemAvatar size="lg" src="/avatars/avatar-01.jpg">AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Ahmed Galal</MenuItemTitle>
      <MenuItemDescription>Product designer</MenuItemDescription>
    </MenuItemText>
  </MenuItem>
  <MenuSeparator />
  <MenuItem>
    <MenuItemIcon>
      <PersonIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Profile</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <SettingsIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Settings</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⌘,</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <CreditCardIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Billing</MenuItemTitle>
    </MenuItemText>
    <MenuItemBadge color="blue">Pro</MenuItemBadge>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <KeyboardIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Keyboard shortcuts</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>?</MenuItemMeta>
  </MenuItem>
  <MenuSeparator />
  <MenuItem>
    <MenuItemIcon>
      <HelpIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Help center</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <LogoutIcon data-rtl-flip="true" />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Sign out</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Account menu" className="w-[var(--bh-width-3xs-256)]">
        <MenuItem kind="multiline">
          <MenuItemAvatar size="lg" src={castPortrait("Ahmed Galal")}>AG</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Ahmed Galal</MenuItemTitle>
            <MenuItemDescription>Product designer</MenuItemDescription>
          </MenuItemText>
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon>
            <PersonIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Profile</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <SettingsIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Settings</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘,</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <CreditCardIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Billing</MenuItemTitle>
          </MenuItemText>
          <MenuItemBadge color="blue">Pro</MenuItemBadge>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <KeyboardIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Keyboard shortcuts</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>?</MenuItemMeta>
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon>
            <HelpIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Help center</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <LogoutIcon data-rtl-flip="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Sign out</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "switch-account",
    title: "Switch account",
    code: `<MenuPreview aria-label="Switch account" className="w-[var(--bh-width-2xs-288)]">
  <MenuLabel label="Signed in as" />
  <MenuItem kind="multiline">
    <MenuItemAvatar size="lg" src="/avatars/avatar-01.jpg">AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Ahmed Galal</MenuItemTitle>
      <MenuItemDescription>Work · Atrib Labs</MenuItemDescription>
    </MenuItemText>
    <MenuItemBadge color="green">Current</MenuItemBadge>
  </MenuItem>
  <MenuItem kind="multiline">
    <MenuItemAvatar size="lg" src="/avatars/avatar-01.jpg">AG</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Ahmed Galal</MenuItemTitle>
      <MenuItemDescription>Personal</MenuItemDescription>
    </MenuItemText>
  </MenuItem>
  <MenuSeparator />
  <MenuItem>
    <MenuItemIcon>
      <PersonAddIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Add another account</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <LogoutIcon data-rtl-flip="true" />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Sign out of all accounts</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Switch account" className="w-[var(--bh-width-2xs-288)]">
        <MenuLabel label="Signed in as" />
        <MenuItem kind="multiline">
          <MenuItemAvatar size="lg" src={castPortrait("Ahmed Galal")}>AG</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Ahmed Galal</MenuItemTitle>
            <MenuItemDescription>Work · Atrib Labs</MenuItemDescription>
          </MenuItemText>
          <MenuItemBadge color="green">Current</MenuItemBadge>
        </MenuItem>
        <MenuItem kind="multiline">
          <MenuItemAvatar size="lg" src={castPortrait("Ahmed Galal")}>AG</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Ahmed Galal</MenuItemTitle>
            <MenuItemDescription>Personal</MenuItemDescription>
          </MenuItemText>
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon>
            <PersonAddIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Add another account</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <LogoutIcon data-rtl-flip="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Sign out of all accounts</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "assign-to",
    title: "Assign to",
    code: `<MenuPreview aria-label="Assign to" className="w-[var(--bh-width-3xs-256)]">
  <MenuLabel label="Assign to" />
  <MenuItem>
    <MenuItemAvatar src="/avatars/avatar-02.jpg">MH</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Menna Hassan</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>4 tasks</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemAvatar src="/avatars/avatar-03.jpg">MA</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Malek Adel</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>2 tasks</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemAvatar src="/avatars/avatar-04.jpg">LM</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Laila Mansour</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>7 tasks</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemAvatar src="/avatars/avatar-06.jpg">SN</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Salma Nabil</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>1 task</MenuItemMeta>
  </MenuItem>
  <MenuItem disabled>
    <MenuItemAvatar src="/avatars/avatar-09.jpg">SM</MenuItemAvatar>
    <MenuItemText>
      <MenuItemTitle>Seif Mahmoud</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>On leave</MenuItemMeta>
  </MenuItem>
  <MenuSeparator />
  <MenuItem>
    <MenuItemIcon>
      <PersonAddIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Invite someone</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuCaption>Only people on this team are shown</MenuCaption>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Assign to" className="w-[var(--bh-width-3xs-256)]">
        <MenuLabel label="Assign to" />
        <MenuItem>
          <MenuItemAvatar src={castPortrait("Menna")}>MH</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Menna Hassan</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>4 tasks</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemAvatar src={castPortrait("Malek")}>MA</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Malek Adel</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>2 tasks</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemAvatar src={castPortrait("Laila")}>LM</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Laila Mansour</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>7 tasks</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemAvatar src={castPortrait("Salma")}>SN</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Salma Nabil</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>1 task</MenuItemMeta>
        </MenuItem>
        <MenuItem disabled>
          <MenuItemAvatar src={castPortrait("Seif")}>SM</MenuItemAvatar>
          <MenuItemText>
            <MenuItemTitle>Seif Mahmoud</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>On leave</MenuItemMeta>
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon>
            <PersonAddIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Invite someone</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuCaption>Only people on this team are shown</MenuCaption>
      </MenuPreview>
    ),
  },
  {
    id: "shortcuts",
    title: "With shortcuts",
    code: `<MenuPreview aria-label="File actions" width="action">
  <MenuItem>
    <MenuItemIcon>
      <EditIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Edit</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⌘E</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <ContentCopyIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Duplicate</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⌘D</MenuItemMeta>
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <LinkIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Copy link</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⌘L</MenuItemMeta>
  </MenuItem>
  <MenuItem disabled>
    <MenuItemIcon>
      <DownloadIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Download</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⌘S</MenuItemMeta>
  </MenuItem>
  <MenuSeparator />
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
  <MenuItem>
    <MenuItemIcon>
      <ArchiveIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Archive</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>⇧⌘A</MenuItemMeta>
  </MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="File actions" width="action">
        <MenuItem>
          <MenuItemIcon>
            <EditIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Edit</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘E</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <ContentCopyIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Duplicate</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘D</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <LinkIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Copy link</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘L</MenuItemMeta>
        </MenuItem>
        <MenuItem disabled>
          <MenuItemIcon>
            <DownloadIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Download</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘S</MenuItemMeta>
        </MenuItem>
        <MenuSeparator />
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
        <MenuItem>
          <MenuItemIcon>
            <ArchiveIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Archive</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⇧⌘A</MenuItemMeta>
        </MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "submenu",
    title: "Submenu",
    code: `<MenuRoot>
  <MenuTrigger asChild>
    <Button size="md" variant="outline">
      File
      <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
    </Button>
  </MenuTrigger>
  <MenuPortal>
    <MenuContent align="start" aria-label="File menu" sideOffset={6}>
      <MenuItem>
        <MenuItemIcon>
          <OpenInNewIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Open</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
      <MenuItem>
        <MenuItemIcon>
          <EditIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Rename</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
      <MenuSub>
        <MenuSubTrigger>
          <MenuItemIcon>
            <ShareIcon aria-hidden="true" />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Share</MenuItemTitle>
          </MenuItemText>
          <MenuItemIcon position="trailing">
            <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
          </MenuItemIcon>
        </MenuSubTrigger>
        <MenuPortal>
          <MenuSubContent aria-label="Share with">
            <MenuLabel label="Share with" />
            <MenuItem>
              <MenuItemAvatar src="/avatars/avatar-04.jpg">LM</MenuItemAvatar>
              <MenuItemText>
                <MenuItemTitle>Laila Mansour</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
            <MenuItem>
              <MenuItemAvatar src="/avatars/avatar-05.jpg">WT</MenuItemAvatar>
              <MenuItemText>
                <MenuItemTitle>Wesam Tarek</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
            <MenuItem>
              <MenuItemAvatar src="/avatars/avatar-08.jpg">ZF</MenuItemAvatar>
              <MenuItemText>
                <MenuItemTitle>Zeina Farouk</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
            <MenuSeparator />
            <MenuItem>
              <MenuItemIcon>
                <LinkIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Copy link</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <MailIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Send by email</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
          </MenuSubContent>
        </MenuPortal>
      </MenuSub>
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
        <MenuPortal>
          <MenuSubContent aria-label="Move to">
            <MenuItem>Design</MenuItem>
            <MenuItem>Marketing</MenuItem>
            <MenuItem>Finance</MenuItem>
          </MenuSubContent>
        </MenuPortal>
      </MenuSub>
      <MenuSeparator />
      <MenuItem>
        <MenuItemIcon>
          <ArchiveIcon aria-hidden="true" />
        </MenuItemIcon>
        <MenuItemText>
          <MenuItemTitle>Archive</MenuItemTitle>
        </MenuItemText>
      </MenuItem>
    </MenuContent>
  </MenuPortal>
</MenuRoot>`,
    children: (
      <MenuRoot>
        <MenuTrigger asChild>
          <Button size="md" variant="outline">
            File
            <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent align="start" aria-label="File menu" sideOffset={6}>
            <MenuItem>
              <MenuItemIcon>
                <OpenInNewIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Open</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <EditIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Rename</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
            <MenuSub>
              <MenuSubTrigger>
                <MenuItemIcon>
                  <ShareIcon aria-hidden="true" />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>Share</MenuItemTitle>
                </MenuItemText>
                <MenuItemIcon position="trailing">
                  <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
                </MenuItemIcon>
              </MenuSubTrigger>
              <MenuPortal>
                <MenuSubContent aria-label="Share with">
                  <MenuLabel label="Share with" />
                  <MenuItem>
                    <MenuItemAvatar src={castPortrait("Laila")}>LM</MenuItemAvatar>
                    <MenuItemText>
                      <MenuItemTitle>Laila Mansour</MenuItemTitle>
                    </MenuItemText>
                  </MenuItem>
                  <MenuItem>
                    <MenuItemAvatar src={castPortrait("Wesam")}>WT</MenuItemAvatar>
                    <MenuItemText>
                      <MenuItemTitle>Wesam Tarek</MenuItemTitle>
                    </MenuItemText>
                  </MenuItem>
                  <MenuItem>
                    <MenuItemAvatar src={castPortrait("Zeina")}>ZF</MenuItemAvatar>
                    <MenuItemText>
                      <MenuItemTitle>Zeina Farouk</MenuItemTitle>
                    </MenuItemText>
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem>
                    <MenuItemIcon>
                      <LinkIcon aria-hidden="true" />
                    </MenuItemIcon>
                    <MenuItemText>
                      <MenuItemTitle>Copy link</MenuItemTitle>
                    </MenuItemText>
                  </MenuItem>
                  <MenuItem>
                    <MenuItemIcon>
                      <MailIcon aria-hidden="true" />
                    </MenuItemIcon>
                    <MenuItemText>
                      <MenuItemTitle>Send by email</MenuItemTitle>
                    </MenuItemText>
                  </MenuItem>
                </MenuSubContent>
              </MenuPortal>
            </MenuSub>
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
              <MenuPortal>
                <MenuSubContent aria-label="Move to">
                  <MenuItem>Design</MenuItem>
                  <MenuItem>Marketing</MenuItem>
                  <MenuItem>Finance</MenuItem>
                </MenuSubContent>
              </MenuPortal>
            </MenuSub>
            <MenuSeparator />
            <MenuItem>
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
    ),
  },
  {
    id: "switches",
    title: "With switches",
    code: `const [email, setEmail] = React.useState(true)

<MenuPreview aria-label="Notification settings" className="w-[var(--bh-width-3xs-256)]">
  <MenuLabel label="Notifications" />
  <MenuItem onClick={() => setEmail((value) => !value)}>
    <MenuItemIcon>
      <MailIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Email</MenuItemTitle>
    </MenuItemText>
    <MenuItemSwitch active={email} />
  </MenuItem>
  {/* Push and Weekly summary follow the same pattern */}
  <MenuSeparator />
  <MenuItem onClick={() => setDark((value) => !value)}>
    <MenuItemIcon>
      <DarkModeIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Dark mode</MenuItemTitle>
    </MenuItemText>
    <MenuItemSwitch active={dark} />
  </MenuItem>
  <MenuItem>
    <MenuItemIcon>
      <LanguageIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Language</MenuItemTitle>
    </MenuItemText>
    <MenuItemMeta>English</MenuItemMeta>
    <MenuItemIcon position="trailing">
      <ChevronRightIcon data-rtl-flip="true" />
    </MenuItemIcon>
  </MenuItem>
</MenuPreview>`,
    children: <NotificationsExample />,
  },
  {
    id: "usage",
    title: "Usage and plan",
    code: `<MenuPreview aria-label="Plan usage" className="w-[var(--bh-width-3xs-256)]">
  <MenuLabel label="Free plan" />
  <MenuItem kind="progress">
    <MenuProgress indicator="7 of 10 GB" label="Storage" showSpinner={false} value={70} />
  </MenuItem>
  <MenuItem kind="progress">
    <MenuProgress indicator="4 of 5" label="Team seats" showSpinner={false} value={80} />
  </MenuItem>
  <MenuSeparator />
  <MenuItem>
    <MenuItemIcon>
      <RocketLaunchIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Compare plans</MenuItemTitle>
    </MenuItemText>
  </MenuItem>
  <MenuItem kind="button">Upgrade plan</MenuItem>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Plan usage" className="w-[var(--bh-width-3xs-256)]">
        <MenuLabel label="Free plan" />
        <MenuItem kind="progress">
          <MenuProgress indicator="7 of 10 GB" label="Storage" showSpinner={false} value={70} />
        </MenuItem>
        <MenuItem kind="progress">
          <MenuProgress indicator="4 of 5" label="Team seats" showSpinner={false} value={80} />
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon>
            <RocketLaunchIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Compare plans</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem kind="button">Upgrade plan</MenuItem>
      </MenuPreview>
    ),
  },
  {
    id: "actions",
    title: "With actions",
    code: `<MenuPreview aria-label="Invites" className="w-[var(--bh-width-xs-320)]">
  <MenuLabel label="Invites" />
  <MenuItem kind="action">
    <MenuItemIcon>
      <GroupsIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Hiring team</MenuItemTitle>
      <MenuItemDescription>Laila invited you</MenuItemDescription>
    </MenuItemText>
    <MenuItemAction>Join</MenuItemAction>
  </MenuItem>
  <MenuItem kind="action">
    <MenuItemIcon>
      <FolderIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Q3 budget</MenuItemTitle>
      <MenuItemDescription>Shared by Naguib</MenuItemDescription>
    </MenuItemText>
    <MenuItemAction>Open</MenuItemAction>
  </MenuItem>
  <MenuItem kind="action">
    <MenuItemIcon>
      <EventIcon />
    </MenuItemIcon>
    <MenuItemText>
      <MenuItemTitle>Team offsite</MenuItemTitle>
      <MenuItemDescription>Wesam added you</MenuItemDescription>
    </MenuItemText>
    <MenuItemAction>View</MenuItemAction>
  </MenuItem>
  <MenuCaption>Invites expire after 7 days</MenuCaption>
</MenuPreview>`,
    children: (
      <MenuPreview aria-label="Invites" className="w-[var(--bh-width-xs-320)]">
        <MenuLabel label="Invites" />
        <MenuItem kind="action">
          <MenuItemIcon>
            <GroupsIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Hiring team</MenuItemTitle>
            <MenuItemDescription>Laila invited you</MenuItemDescription>
          </MenuItemText>
          <MenuItemAction>Join</MenuItemAction>
        </MenuItem>
        <MenuItem kind="action">
          <MenuItemIcon>
            <FolderIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Q3 budget</MenuItemTitle>
            <MenuItemDescription>Shared by Naguib</MenuItemDescription>
          </MenuItemText>
          <MenuItemAction>Open</MenuItemAction>
        </MenuItem>
        <MenuItem kind="action">
          <MenuItemIcon>
            <EventIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Team offsite</MenuItemTitle>
            <MenuItemDescription>Wesam added you</MenuItemDescription>
          </MenuItemText>
          <MenuItemAction>View</MenuItemAction>
        </MenuItem>
        <MenuCaption>Invites expire after 7 days</MenuCaption>
      </MenuPreview>
    ),
  },
  {
    id: "radio-items",
    title: "Radio items",
    code: `function SortMenu() {
  const [sort, setSort] = React.useState("newest")

  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button size="md" variant="outline">
          Sort by
          <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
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
}`,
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
            <NoteAddIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>New file</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘N</MenuItemMeta>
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
                  <NoteAddIcon />
                </MenuItemIcon>
                <MenuItemText>
                  <MenuItemTitle>New file</MenuItemTitle>
                </MenuItemText>
                <MenuItemMeta>⌘N</MenuItemMeta>
              </MenuItem>
            </MenuPreview>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl">
  <MenuPreview aria-label="قائمة الحساب" className="w-[var(--bh-width-3xs-256)]">
    <MenuItem kind="multiline">
      <MenuItemAvatar size="lg" src="/avatars/avatar-01.jpg">أج</MenuItemAvatar>
      <MenuItemText>
        <MenuItemTitle>أحمد جلال</MenuItemTitle>
        <MenuItemDescription>مصمم منتجات</MenuItemDescription>
      </MenuItemText>
    </MenuItem>
    <MenuSeparator />
    <MenuItem>
      <MenuItemIcon>
        <PersonIcon />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>الملف الشخصي</MenuItemTitle>
      </MenuItemText>
    </MenuItem>
    <MenuItem>
      <MenuItemIcon>
        <SettingsIcon />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>الإعدادات</MenuItemTitle>
      </MenuItemText>
      <MenuItemMeta>⌘,</MenuItemMeta>
    </MenuItem>
    <MenuItem>
      <MenuItemIcon>
        <CreditCardIcon />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>الفوترة</MenuItemTitle>
      </MenuItemText>
      <MenuItemBadge color="blue">برو</MenuItemBadge>
    </MenuItem>
    <MenuSeparator />
    <MenuItem>
      <MenuItemIcon>
        <LogoutIcon data-rtl-flip="true" />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>تسجيل الخروج</MenuItemTitle>
      </MenuItemText>
    </MenuItem>
  </MenuPreview>
</div>`,
    children: (
      <div dir="rtl">
        <MenuPreview aria-label="قائمة الحساب" className="w-[var(--bh-width-3xs-256)]">
          <MenuItem kind="multiline">
            <MenuItemAvatar size="lg" src={castPortrait("Ahmed Galal")}>أج</MenuItemAvatar>
            <MenuItemText>
              <MenuItemTitle>أحمد جلال</MenuItemTitle>
              <MenuItemDescription>مصمم منتجات</MenuItemDescription>
            </MenuItemText>
          </MenuItem>
          <MenuSeparator />
          <MenuItem>
            <MenuItemIcon>
              <PersonIcon />
            </MenuItemIcon>
            <MenuItemText>
              <MenuItemTitle>الملف الشخصي</MenuItemTitle>
            </MenuItemText>
          </MenuItem>
          <MenuItem>
            <MenuItemIcon>
              <SettingsIcon />
            </MenuItemIcon>
            <MenuItemText>
              <MenuItemTitle>الإعدادات</MenuItemTitle>
            </MenuItemText>
            <MenuItemMeta>⌘,</MenuItemMeta>
          </MenuItem>
          <MenuItem>
            <MenuItemIcon>
              <CreditCardIcon />
            </MenuItemIcon>
            <MenuItemText>
              <MenuItemTitle>الفوترة</MenuItemTitle>
            </MenuItemText>
            <MenuItemBadge color="blue">برو</MenuItemBadge>
          </MenuItem>
          <MenuSeparator />
          <MenuItem>
            <MenuItemIcon>
              <LogoutIcon data-rtl-flip="true" />
            </MenuItemIcon>
            <MenuItemText>
              <MenuItemTitle>تسجيل الخروج</MenuItemTitle>
            </MenuItemText>
          </MenuItem>
        </MenuPreview>
      </div>
    ),
  },
]
