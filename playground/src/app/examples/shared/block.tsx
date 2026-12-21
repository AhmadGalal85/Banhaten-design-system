// Size the block from its own column, even when it is embedded inside a page.
// Keep the original hit areas and larger artwork in avatars and featured icons.
export const blockClass = [
  "@container/block min-w-0",
  "[--bh-icon-size-default:18px] [--bh-button-icon-size:18px] [--bh-button-group-icon-size:18px]",
  "[--bh-button-close-md-icon-size:18px] [--bh-button-close-lg-icon-size:18px] [--accordion-icon-size:18px]",
  "[--bh-input-icon-size:18px] [--bh-select-icon-size:18px] [--bh-select-item-icon-size:18px]",
  "[--bh-app-header-icon-size:18px] [--bh-sidebar-icon-size:18px] [--bh-sidebar-icon-size-collapsed:18px]",
  "[--bh-item-md-icon-size:18px] [--bh-item-lg-icon-size:18px] [--bh-task-list-icon-size:18px]",
  "[--bh-menu-leading-icon-size:18px] [--bh-pagination-icon-size:18px] [--bh-date-nav-icon-size:18px]",
  "[--bh-alert-icon-size:18px] [--bh-date-trigger-icon-size:18px] [--bh-tag-icon-size:18px]",
  // Some controls size the glyph directly. Cap only their icons, keeping smaller ones intact.
  "[&_:is([data-slot=tabs-trigger],[data-slot=button],[data-slot=tool-button],[data-slot=modal-close])_svg]:max-w-[18px]",
  "[&_:is([data-slot=tabs-trigger],[data-slot=button],[data-slot=tool-button],[data-slot=modal-close])_svg]:max-h-[18px]",
  // Use the label's own hue for status and inverse surfaces, with less emphasis.
  "[&_:is([data-slot=button],[data-slot=badge],[data-slot=tag-icon],[data-slot=tabs-trigger],[data-slot=checkbox-card-label],[data-slot=toggle-group-item],[data-slot=button-group-item])_svg]:opacity-80",
  "[&_:is([data-slot=sidebar-workspace-caret],[data-slot=menu-item-icon],[data-slot=tag-close])_svg]:opacity-80",
  "[&_:is([data-slot=sidebar-header-action-icon],[data-slot=sidebar-toggle-icon],[data-slot=pagination-icon])]:text-[var(--bh-content-subtle)]",
  "[&_[data-slot=item-media]>svg]:text-[var(--bh-content-subtle)]",
].join(" ")
