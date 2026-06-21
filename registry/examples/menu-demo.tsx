import {
  BarChart3Icon,
  ChevronDownIcon,
  DownloadIcon,
  PlusIcon,
  SettingsIcon,
  UserPlusIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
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
  MenuProgress,
  MenuRoot,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"

export function MenuDemo() {
  return (
    <div className="flex min-h-[var(--bh-space-16xl-256)] items-start justify-center p-6">
      <MenuRoot>
        <MenuTrigger asChild>
          <Button size="sm" variant="outline">
            <PlusIcon aria-hidden="true" data-icon="inline-start" />
            Open menu
            <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent
            align="start"
            aria-label="Demo menu"
            sideOffset={4}
            width="default"
          >
            <MenuLabel caption="Menu" label="Workspace" />
            <MenuItem>
              <MenuItemIcon>
                <BarChart3Icon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Dashboard</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>Alt D</MenuItemMeta>
            </MenuItem>
            <MenuItem kind="multiline">
              <MenuItemAvatar size="lg">AG</MenuItemAvatar>
              <MenuItemText>
                <MenuItemTitle>Ahmed Galal</MenuItemTitle>
                <MenuItemDescription>Design system owner</MenuItemDescription>
              </MenuItemText>
              <MenuItemBadge>Admin</MenuItemBadge>
            </MenuItem>
            <MenuItem kind="action">
              <MenuItemIcon>
                <UserPlusIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Invite teammate</MenuItemTitle>
                <MenuItemDescription>Send an access link</MenuItemDescription>
              </MenuItemText>
              <MenuItemAction>Invite</MenuItemAction>
            </MenuItem>
            <MenuItem kind="progress">
              <MenuProgress indicator="65%" label="Syncing tokens" value={65} />
            </MenuItem>
            <MenuSeparator />
            <MenuItem>
              <MenuItemIcon>
                <SettingsIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Preferences</MenuItemTitle>
              </MenuItemText>
              <MenuItemSwitch active />
            </MenuItem>
            <MenuItem kind="button">
              <MenuItemAction fullWidth>
                <DownloadIcon aria-hidden="true" data-icon="inline-start" />
                Export report
              </MenuItemAction>
            </MenuItem>
          </MenuContent>
        </MenuPortal>
      </MenuRoot>
    </div>
  )
}
