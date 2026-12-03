import {
  Add as AddIcon,
  ChevronRight as ChevronRightIcon,
  ContentCopy as ContentCopyIcon,
  DockToLeft as DockToLeftIcon,
  Download as DownloadIcon,
  Edit as EditIcon,
  Folder as FolderIcon,
  InventoryTwo as InventoryTwoIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  NoteAdd as NoteAddIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
            <AddIcon aria-hidden="true" data-icon="inline-start" />
            Actions
            <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent align="start" aria-label="Actions menu" sideOffset={6}>
            <MenuLabel label="Actions" />
            <MenuItem>
              <MenuItemIcon>
                <NoteAddIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>New file</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>N</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <EditIcon aria-hidden="true" />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>Rename</MenuItemTitle>
              </MenuItemText>
              <MenuItemMeta>R</MenuItemMeta>
            </MenuItem>
            <MenuItem>
              <MenuItemIcon>
                <ContentCopyIcon aria-hidden="true" />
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
                <MenuItem>Design</MenuItem>
                <MenuItem>Marketing</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuSubContent>
            </MenuSub>
            <MenuSeparator />
            <MenuItem onSelect={(event: Event) => event.preventDefault()}>
              <MenuItemIcon>
                <DockToLeftIcon aria-hidden="true" />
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
                <InventoryTwoIcon aria-hidden="true" />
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
