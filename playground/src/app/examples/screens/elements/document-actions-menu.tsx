import * as React from "react"
import {
  ChevronRight as ChevronRightIcon,
  ContentCopy as ContentCopyIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Edit as EditIcon,
  Folder as FolderIcon,
  Group as GroupIcon,
  MoreHoriz as MoreHorizIcon,
  OpenInNew as OpenInNewIcon,
  Star as StarIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import {
  MenuItem,
  MenuItemIcon,
  MenuItemMeta,
  MenuItemSwitch,
  MenuItemText,
  MenuItemTitle,
  MenuPreview,
} from "@/components/ui/menu"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A file's more-actions button with its menu open: open, rename, share, copy, move, offline and starred switches, delete.",
  components: ["Button", "Menu"],
}

export function Screen() {
  const [offline, setOffline] = React.useState(true)
  const [starred, setStarred] = React.useState(false)

  return (
    <div className={`${blockClass} flex w-full max-w-[224px] flex-col gap-[var(--bh-space-md-8)]`}>
      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <span className="bh-text-body-sm-regular text-[var(--bh-content-default)]">Q1 budget.xlsx</span>
        <Button aria-expanded="true" aria-haspopup="menu" aria-label="More actions for Q1 budget.xlsx" size="icon-sm" variant="secondary">
          <MoreHorizIcon aria-hidden="true" />
        </Button>
      </div>

      <MenuPreview aria-label="Q1 budget.xlsx actions">
        <MenuItem>
          <MenuItemIcon>
            <OpenInNewIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Open</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘O</MenuItemMeta>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <EditIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Rename</MenuItemTitle>
          </MenuItemText>
          <MenuItemMeta>⌘R</MenuItemMeta>
        </MenuItem>
        <MenuItem aria-haspopup="menu">
          <MenuItemIcon>
            <GroupIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Share with team</MenuItemTitle>
          </MenuItemText>
          <MenuItemIcon position="trailing">
            <ChevronRightIcon data-rtl-flip="true" />
          </MenuItemIcon>
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <ContentCopyIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Make a copy</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
        <MenuItem aria-haspopup="menu">
          <MenuItemIcon>
            <FolderIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Move to folder</MenuItemTitle>
          </MenuItemText>
          <MenuItemIcon position="trailing">
            <ChevronRightIcon data-rtl-flip="true" />
          </MenuItemIcon>
        </MenuItem>
        <MenuItem onClick={() => setOffline((value) => !value)}>
          <MenuItemIcon>
            <DownloadIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Offline access</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active={offline} />
        </MenuItem>
        <MenuItem onClick={() => setStarred((value) => !value)}>
          <MenuItemIcon>
            <StarIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Starred</MenuItemTitle>
          </MenuItemText>
          <MenuItemSwitch active={starred} />
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <DeleteIcon />
          </MenuItemIcon>
          <MenuItemText>
            <MenuItemTitle>Delete</MenuItemTitle>
          </MenuItemText>
        </MenuItem>
      </MenuPreview>
    </div>
  )
}
