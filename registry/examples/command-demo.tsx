import {
  ArrowUpDownIcon,
  CornerDownLeftIcon,
  FileTextIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"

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

export function CommandDemo() {
  return (
    <Command>
      <CommandInput shortcut="⌘K" />
      <CommandList>
        <CommandEmpty
          description="Try using different keywords"
          icon
          title="No results found"
        />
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
          <CommandItem icon={<SettingsIcon />} value="settings">
            Settings
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter>
        <CommandFooterHint icon={<ArrowUpDownIcon />}>Navigate</CommandFooterHint>
        <CommandFooterHint icon={<CornerDownLeftIcon />}>Open</CommandFooterHint>
      </CommandFooter>
    </Command>
  )
}
