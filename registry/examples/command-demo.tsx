import {
  Description as DescriptionIcon,
  KeyboardReturn as KeyboardReturnIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  SwapVert as SwapVertIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
            icon={<PersonIcon />}
            shortcut="⌘P"
            value="laila-mansour"
          >
            Laila Mansour
          </CommandItem>
          <CommandItem
            description="Leave, payroll, and office hours"
            icon={<DescriptionIcon />}
            shortcut="⌘D"
            value="atrib-labs-handbook"
          >
            Team handbook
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
        <CommandFooterHint icon={<SwapVertIcon />}>Navigate</CommandFooterHint>
        <CommandFooterHint icon={<KeyboardReturnIcon />}>Open</CommandFooterHint>
      </CommandFooter>
    </Command>
  )
}
