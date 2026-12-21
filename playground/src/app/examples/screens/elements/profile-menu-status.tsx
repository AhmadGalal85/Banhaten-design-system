import * as React from "react"
import {
  Keyboard as KeyboardIcon,
  Logout as LogoutIcon,
  NotificationsOff as NotificationsOffIcon,
  Person as PersonIcon,
  PersonAdd as PersonAddIcon,
  Schedule as ScheduleIcon,
  Settings as SettingsIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Divider } from "@/components/ui/divider"
import {
  MenuItem,
  MenuItemBadge,
  MenuItemIcon,
  MenuItemMeta,
  MenuItemSwitch,
  MenuItemText,
  MenuItemTitle,
  MenuPreview,
} from "@/components/ui/menu"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "An open profile menu: who is signed in, a status picker and account actions with a do-not-disturb switch.",
  components: ["Avatar", "Badge", "Select", "Divider", "Menu"],
}

export function Screen() {
  const [doNotDisturb, setDoNotDisturb] = React.useState(true)

  return (
    <div className={`${blockClass} flex w-full max-w-[288px] flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-03)]`}>
      <div className="flex items-center gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)]">
        <Avatar size="xl">
          <AvatarImage alt="" src={castPortrait("Salma Nabil")} />
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <span className="bh-text-body-md-semibold text-[var(--bh-content-default)]">Salma Nabil</span>
          <span className="truncate bh-text-body-xs-regular text-[var(--bh-content-subtle)]">salma@banhalabs.com</span>
        </div>
        <Badge badgeStyle="light" color="purple" size="sm">
          Pro
        </Badge>
      </div>

      <div className="px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-3xl-16)]">
        <Select
          aria-label="Status"
          defaultSelectValue="meeting"
          leadingIcon={<ScheduleIcon aria-hidden="true" />}
          size="sm"
          state="filled"
        >
          <SelectMenuItem label="Available" value="available" />
          <SelectMenuItem label="In a meeting" value="meeting" />
          <SelectMenuItem label="Out sick" value="sick" />
          <SelectMenuItem label="On leave" value="leave" />
        </Select>
      </div>

      <Divider className="w-full" />

      <MenuPreview
        aria-label="Account"
        className="w-full rounded-none px-[var(--bh-space-sm-6)] shadow-none outline-none"
        width="auto"
      >
        <MenuItem>
          <MenuItemIcon>
            <PersonIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Your profile</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <SettingsIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Workspace settings</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘,</MenuItemMeta>
        </MenuItem>
        <MenuItem onClick={() => setDoNotDisturb((value) => !value)}>
          <MenuItemIcon>
            <NotificationsOffIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Do not disturb</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active={doNotDisturb} />
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <PersonAddIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Invite teammates</MenuItemTitle>
          </MenuItemText>
          <MenuItemBadge>3 left</MenuItemBadge>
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
        <MenuItem>
          <MenuItemIcon>
            <LogoutIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Sign out</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
    </div>
  )
}
