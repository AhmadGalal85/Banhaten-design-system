import {
  ArchiveIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  FilePlusIcon,
  FolderIcon,
  PencilIcon,
  PanelRightIcon,
  PlusIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuItemMeta,
  MenuItemSwitch,
  MenuItemText,
  MenuItemTitle,
  MenuLabel,
  MenuPortal,
  MenuRoot,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/menu"

export function MenuDemo() {
  return (
    <div className="flex min-h-[var(--bh-space-16xl-256)] items-start justify-center p-[var(--bh-space-5xl-24)]">
      <MenuRoot>
        <MenuTrigger asChild>
          <Button size="md" variant="outline">
            <PlusIcon aria-hidden="true" data-icon="inline-start" />
            Actions
            <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent align="start" aria-label="Actions menu" sideOffset={6}>
            <MenuLabel label="Actions" />
            <MenuItem>
              <MenuItemIcon>
                <FilePlusIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>New file</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>N</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <PencilIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Rename</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>R</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <CopyIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Duplicate</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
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
              <MenuSubContent aria-label="Move destination menu">
                <MenuItem>Nile Shipping</MenuItem>
                <MenuItem>Atrib Clinics</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuSubContent>
            </MenuSub>
            <MenuSeparator />
            <MenuItem onSelect={(event: Event) => event.preventDefault()}>
              <MenuItemIcon>
                <PanelRightIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Show sidebar</MenuItemTitle>
              </MenuItemText>
              <MenuItemSwitch active />
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <DownloadIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Export</MenuItemTitle>
              </MenuItemText>
            </MenuItem>
            <MenuItem disabled>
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
    </div>
  )
}
