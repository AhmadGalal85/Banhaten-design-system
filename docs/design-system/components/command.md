# Command

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=259-4015), main components [CommandBar](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=259-4097).
<!-- component-status:end -->

Command is a cmdk-backed command menu with search input, grouped results, keyboard navigation, shortcuts, separators, and empty state.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A searchable command palette opened with Mod+K to run actions or jump anywhere
- Large sets of actions or destinations users find by typing

### Avoid

- Picking a form value from a list; use Select or Autocomplete
- A handful of actions; use Menu
- The only way to reach a feature; keep visible navigation too
<!-- usage-guidance:end -->

## API

```tsx
<Command>
  <CommandInput shortcut="⌘K" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem
        description="People & HR lead"
        icon={<UserIcon />}
        shortcut="⌘P"
        value="laila-mansour"
      >
        Laila Mansour
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

| Part | Purpose |
| --- | --- |
| `Command` | cmdk root, up to 672px wide (`--bh-width-2xl-672`) |
| `CommandInput` | 48px search row with an 18px search icon and 16px side padding; optional `shortcut` renders a key chip at the end; ⌘ and the other key symbols are drawn as icons |
| `CommandList` | result list |
| `CommandEmpty` | empty state, at least 260px tall with 80/20 padding (Figma empty section); optional `icon` (`true` for the search glyph in a 40px round tile), `title` (body-lg medium), and `description` (body-sm subtle) |
| `CommandGroup` | grouped results |
| `CommandItem` | selectable command with 6px top and bottom padding, 8px sides and an 8px gap, so it is 48px with a description and 44px on one line with an icon; optional `icon` (32px soft tile), `description` (second line, `children` is the title), and `shortcut` |
| `CommandSeparator`, `CommandShortcut` | supporting row UI; `CommandShortcut` is a 28px key chip |
| `CommandFooter` | 48px footer bar after `CommandList`: 12px padding and a `--bh-border-subtle` top rule drawn inside, so it adds no height |
| `CommandFooterHint` | one footer hint: a 16px muted `icon` and a body-sm subtle label, 16px apart from the next hint |

```tsx
<CommandFooter>
  <CommandFooterHint icon={<ArrowUpDownIcon />}>Navigate</CommandFooterHint>
  <CommandFooterHint icon={<CornerDownLeftIcon />}>Open</CommandFooterHint>
</CommandFooter>
```

Pass a `Kbd` as the hint `icon` when you want key chips instead of glyphs.

Plain children still work: a `CommandItem` without `icon` or `description` renders its children on one line, so a trailing `<CommandShortcut>` child keeps pinning to the inline-end edge. When you pass `description`, put the shortcut in the `shortcut` prop so it does not land in the title column.

## Token Contract

Command uses Banhaten raised surface, menu shadow, border, ghost hover, neutral soft icon tile, interactive soft key chip, body typography, muted content, and radius tokens.

## RTL

Command inherits direction. Labels and shortcuts use logical spacing.

<!-- keyboard:start -->
## Keyboard

Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.

| Keys | Action |
| --- | --- |
| `A-Z` | Typing in the search input filters the list. |
| `ArrowDown` or `ArrowUp` | Moves the highlight to the next or previous item. Focus stays in the search input. |
| `Ctrl+N` or `Ctrl+J` | Moves the highlight to the next item. |
| `Ctrl+P` or `Ctrl+K` | Moves the highlight to the previous item. |
| `Alt+ArrowDown` or `Alt+ArrowUp` | Moves the highlight to the first item of the next or previous group. |
| `Home` or `End` | Moves the highlight to the first or last item. |
| `Enter` | Runs the highlighted item. |
<!-- keyboard:end -->

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 3 tests | `playground/src/test/component-smoke.test.tsx` (2), `playground/src/test/modal-command-parts.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 8; the [changelog](../../../CHANGELOG.md) has the rest.

### 0.14.0 (2026-11-30)

- **Changed:** Command items are more compact, matching the Figma CommandBar Item: 6px top and bottom padding, 8px sides and an 8px gap between the icon, text and shortcut (was 12px padding and gap). They no longer have a 64px minimum height, so a row with a description is 48px and a single-line row with an icon is 44px. Rows also sit 8px from the sides and bottom of the list (were 12px): `CommandGroup` drops its 4px side and bottom padding, and group headings move to 12px side padding so they stay 20px from the edge.
- **Changed:** `CommandInput` search icon is 18px (was 24px), and the search row is 48px tall (was 60px) with 16px side padding (the end side was 20px).
- **Fixed:** Command: the search input paints after the list. A focused input's blinking caret gets its own GPU layer, and content painted after it was promoted with it.

### 0.12.0 (2026-11-17)

- **Added:** `CommandItem` takes `icon` (a 32px tile), `description` (a second line) and `shortcut`. `CommandInput` takes `shortcut`, shown as a key chip at the end of the search row.
- **Added:** Command:
  - `CommandFooter` and `CommandFooterHint` give a 48px hint bar.
  - `CommandEmpty` takes `icon`, `title` and `description`.
- **Changed:** **Command** is up to 640px wide with a 16px radius. The search row is 60px tall, items are 64px, and `CommandShortcut` renders as a key chip.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/command.tsx: Command, CommandEmpty, CommandFooter, CommandFooterHint, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut` |
| `parts` | `Command`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandSeparator`, `CommandShortcut`, `CommandFooter`, `CommandFooterHint` |
| `registryDependencies` | `kbd` |
| `features` | `search filtering`, `keyboard navigation`, `grouped results`, `shortcut slot`, `icon tile and description slots`, `empty state with optional icon tile, title, and description (Figma empty section, 80/20 padding)`, `footer bar with key hints (CommandFooter, CommandFooterHint)` |
| `tokens` | `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-default`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-font-family`, `--bh-icon-size-default`, `--bh-interactive-ghost-hover`, `--bh-interactive-soft-default`, `--bh-radius-3xl-16`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-space-10xl-80`, `--bh-space-16xl-256`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-surface-ring`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-lg-medium-font-size`, `--bh-text-body-lg-medium-font-weight`, `--bh-text-body-lg-medium-letter-spacing`, `--bh-text-body-lg-medium-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-width-2xl-672`, `--bh-z-raised`, `--elevation-menu-ring`, `--elevation-menu-shadow` |
<!-- registry-contract:end -->
