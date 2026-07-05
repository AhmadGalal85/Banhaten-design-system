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

## Install

```bash
npx banhaten add command
```

## Examples

Primary registry example: `examples/command-demo.tsx`.

Open the live component page or run `npx banhaten docs command` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Command rows and shortcuts use logical spacing so shortcut placement mirrors naturally.
- `textDirection`: Command copy inherits document direction; individual row labels can use dir="auto" when needed.
