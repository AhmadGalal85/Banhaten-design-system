# Command

Command is a cmdk-backed command menu with search input, grouped results, keyboard navigation, shortcuts, separators, and empty state.

## API

```tsx
<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem value="profile">
        Profile
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

| Part | Purpose |
| --- | --- |
| `Command` | cmdk root |
| `CommandInput` | search input |
| `CommandList` | result list |
| `CommandEmpty` | empty state |
| `CommandGroup` | grouped results |
| `CommandItem` | selectable command |
| `CommandSeparator`, `CommandShortcut` | supporting row UI |

## Token Contract

Command uses Banhaten raised surface, menu shadow, border, ghost hover, body typography, muted content, and radius tokens.

## RTL

Command inherits direction. Labels and shortcuts use logical spacing.

## Accessibility

cmdk handles keyboard navigation and selection. Provide stable `value` props for dynamic items.
