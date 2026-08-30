import type {
  PopoverAlign,
  PopoverOffset,
  PopoverSide,
  PopoverSize,
} from "@/components/ui/popover"

export const popoverSides: {
  description: string
  id: PopoverSide
  label: string
}[] = [
  {
    id: "bottom",
    label: "Bottom",
    description: "Default placement for contextual content below a trigger.",
  },
  {
    id: "top",
    label: "Top",
    description: "Places content above the trigger when vertical space is limited.",
  },
  {
    id: "left",
    label: "Left",
    description: "Places content on the visual left side of the trigger.",
  },
  {
    id: "right",
    label: "Right",
    description: "Places content on the visual right side of the trigger.",
  },
]

export const popoverAlignments: {
  description: string
  id: PopoverAlign
  label: string
}[] = [
  {
    id: "start",
    label: "Start",
    description: "Aligns panel and arrow to the logical inline start.",
  },
  {
    id: "center",
    label: "Center",
    description: "Centers the panel on the trigger.",
  },
  {
    id: "end",
    label: "End",
    description: "Aligns panel and arrow to the logical inline end.",
  },
]

export const popoverSizes: {
  description: string
  id: PopoverSize
  label: string
}[] = [
  {
    id: "sm",
    label: "Small",
    description: "Brief copy or help content.",
  },
  {
    id: "md",
    label: "Medium",
    description: "Filters, settings, and compact forms.",
  },
  {
    id: "lg",
    label: "Large",
    description: "Richer detail surfaces with supporting actions.",
  },
  {
    id: "auto",
    label: "Auto",
    description: "Content-sized action lists and menus.",
  },
]

export const popoverOffsets: {
  description: string
  id: PopoverOffset
  label: string
}[] = [
  {
    id: "tight",
    label: "Tight",
    description: "Compact spacing for dense toolbars.",
  },
  {
    id: "default",
    label: "Default",
    description: "Standard spacing for most triggers.",
  },
  {
    id: "loose",
    label: "Loose",
    description: "Extra breathing room for larger content.",
  },
]

export const popoverUseCases = [
  "filter popover",
  "settings popover",
  "actions popover",
  "focus trigger",
  "text link trigger",
  "icon button trigger",
  "small content",
  "large content",
  "RTL",
]

export const popoverTokenNames = [
  "--bh-popover-bg",
  "--bh-popover-border",
  "--bh-popover-radius",
  "--bh-popover-padding",
  "--bh-popover-content-gap",
  "--bh-popover-header-gap",
  "--bh-popover-body-gap",
  "--bh-popover-footer-gap",
  "--bh-popover-sm-width",
  "--bh-popover-md-width",
  "--bh-popover-lg-width",
  "--bh-popover-offset-tight",
  "--bh-popover-offset-default",
  "--bh-popover-offset-loose",
  "--bh-popover-arrow-depth",
  "--bh-popover-arrow-overlap",
  "--bh-popover-arrow-width",
  "--elevation-popover",
]
