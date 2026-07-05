# Sidebar

Sidebar is a composable app navigation surface with collapse state, grouped menu items, logical start/end placement, and generated `--bh-sidebar-*` tokens.

## API

```tsx
<SidebarProvider>
  <Sidebar>
    <SidebarHeader>
      Workspace
      <SidebarToggle />
    </SidebarHeader>
    <SidebarBody>
      <SidebarGroup>
        <SidebarGroupLabel>Main</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active>Overview</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>
```

| Part | Purpose |
| --- | --- |
| `SidebarProvider` | controlled or uncontrolled collapsed state |
| `Sidebar` | navigation surface |
| `SidebarHeader`, `SidebarBody`, `SidebarFooter` | layout regions |
| `SidebarGroup`, `SidebarGroupLabel` | grouped navigation |
| `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton` | menu structure |
| `SidebarToggle`, `SidebarRail` | collapse controls |
| `SidebarTrigger` | shadcn-compatible alias for `SidebarToggle` |
| `SidebarInset` | main content wrapper for app-shell layouts |

## Token Contract

Sidebar uses generated `--bh-sidebar-width`, `--bh-sidebar-width-collapsed`, `--bh-sidebar-item-height`, `--bh-sidebar-padding`, `--bh-sidebar-bg`, `--bh-sidebar-border`, and `--shadow-sidebar` tokens.

## RTL

Use `dir="rtl"` on `SidebarProvider` and `side="start"` or `side="end"` for logical placement.

## Accessibility

Use clear labels for collapsed icon-only menu buttons. `SidebarToggle` announces the pressed collapse state.
Sidebar composition parts must be rendered inside `SidebarProvider`.

## Install

```bash
npx banhaten add sidebar
```

## Examples

Primary registry example: `examples/sidebar-demo.tsx`.

Open the live component page or run `npx banhaten docs sidebar` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `placement`: Use side="start" or side="end" with dir on SidebarProvider for logical placement.
- `spacing`: Menu item icon and label spacing uses flex gaps and logical text alignment.
