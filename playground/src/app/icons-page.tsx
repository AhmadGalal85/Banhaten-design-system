import * as React from "react"
import type { Icon as MaterialIcon } from "@nine-thirty-five/material-symbols-react"
import {
  Add as AddIcon,
  AlternateEmail as AlternateEmailIcon,
  Apartment as ApartmentIcon,
  ArrowBack as ArrowBackIcon,
  ArrowCircleRight as ArrowCircleRightIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowOutward as ArrowOutwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  AttachFile as AttachFileIcon,
  Block as BlockIcon,
  Bolt as BoltIcon,
  CalendarMonth as CalendarMonthIcon,
  Campaign as CampaignIcon,
  ChatBubble as ChatBubbleIcon,
  CheckCircle as CheckCircleIcon,
  Check as CheckIcon,
  Checklist as ChecklistIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Circle as CircleIcon,
  Close as CloseIcon,
  CloudUpload as CloudUploadIcon,
  ContactSupport as ContactSupportIcon,
  CreditCard as CreditCardIcon,
  Delete as DeleteIcon,
  DirectionsBike as DirectionsBikeIcon,
  DockToRight as DockToRightIcon,
  Download as DownloadIcon,
  Draft as DraftIcon,
  DragIndicator as DragIndicatorIcon,
  EditSquare as EditSquareIcon,
  Error as ErrorIcon,
  FilterAlt as FilterAltIcon,
  Folder as FolderIcon,
  Home as HomeIcon,
  Image as ImageIcon,
  Info as InfoIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  KeyboardCommandKey as KeyboardCommandKeyIcon,
  KeyboardReturn as KeyboardReturnIcon,
  Landscape as LandscapeIcon,
  ListAltCheck as ListAltCheckIcon,
  MenuBook as MenuBookIcon,
  Monitoring as MonitoringIcon,
  MoreHoriz as MoreHorizIcon,
  MoreVert as MoreVertIcon,
  Nutrition as NutritionIcon,
  OpenInFull as OpenInFullIcon,
  PenSizeTwo as PenSizeTwoIcon,
  Person as PersonIcon,
  ProgressActivity as ProgressActivityIcon,
  Remove as RemoveIcon,
  Search as SearchIcon,
  Speed as SpeedIcon,
  Star as StarIcon,
  StarsTwo as StarsTwoIcon,
  SwapVert as SwapVertIcon,
  Terminal as TerminalIcon,
  UnfoldMore as UnfoldMoreIcon,
  Visibility as VisibilityIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import {
  Cancel as CancelFilledIcon,
  CheckCircle as CheckCircleFilledIcon,
  Circle as CircleFilledIcon,
  Edit as EditFilledIcon,
  Error as ErrorFilledIcon,
  Star as StarFilledIcon,
  Verified as VerifiedFilledIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { ComponentPageHeader } from "../playground/shared"
import { DocsDisclosure } from "../pages/shared/docs"
import {
  EmptyResult,
  FoundationCanvas,
  FoundationSection,
  FoundationToolbar,
  TokenPopover,
  matchesQuery,
} from "./foundation-kit"

const IconPackReview = React.lazy(() => import("../pages/new-components/IconsPage"))

const outlineModule = "@nine-thirty-five/material-symbols-react/rounded/500"
const filledModule = `${outlineModule}/filled`

type IconGroupId = "navigation" | "actions" | "status" | "objects"

/**
 * Every Material Symbols icon imported under registry/components, with the
 * files that import it. Names ending in FilledIcon come from the filled set.
 * Refresh this list when a component starts using a new icon.
 */
const iconUsage: Record<string, string[]> = {
  AddIcon: ["agent-input", "avatar", "input", "select", "tag"],
  AlternateEmailIcon: ["input"],
  ApartmentIcon: ["radio-card", "sidebar"],
  ArrowBackIcon: ["carousel"],
  ArrowCircleRightIcon: ["task-list"],
  ArrowForwardIcon: ["carousel"],
  ArrowOutwardIcon: ["inline-citations"],
  ArrowUpwardIcon: ["agent-input"],
  AttachFileIcon: ["agent-input", "FileUpload"],
  BlockIcon: ["avatar"],
  BoltIcon: ["chart-block"],
  CalendarMonthIcon: ["date-picker"],
  CampaignIcon: ["Banner"],
  CancelFilledIcon: ["progress"],
  ChatBubbleIcon: ["social-button"],
  CheckCircleFilledIcon: ["FileUpload", "progress", "task-list"],
  CheckCircleIcon: ["alert", "modal", "OnboardingStep", "task-list", "toast"],
  CheckIcon: ["agent-input", "checkbox", "context-menu", "menu", "menubar", "select", "Steps", "Timeline"],
  ChecklistIcon: ["task-list"],
  ChevronLeftIcon: ["date-picker", "pagination"],
  ChevronRightIcon: ["Breadcrumbs", "context-menu", "date-picker", "menubar", "pagination", "sidebar"],
  CircleFilledIcon: ["context-menu", "menubar"],
  CircleIcon: ["task-list"],
  CloseIcon: ["agent-input", "alert", "approval-card", "avatar", "Banner", "button", "FileUpload", "modal", "popover", "slideout", "tag", "textarea", "tooltip"],
  CloudUploadIcon: ["FileUpload"],
  ContactSupportIcon: ["approval-questions"],
  CreditCardIcon: ["radio-card"],
  DeleteIcon: ["FileUpload", "Table"],
  DirectionsBikeIcon: ["chart-block"],
  DockToRightIcon: ["sidebar"],
  DownloadIcon: ["approval-card"],
  DraftIcon: ["Table"],
  DragIndicatorIcon: ["resizable"],
  EditFilledIcon: ["avatar"],
  EditSquareIcon: ["Table"],
  ErrorFilledIcon: ["FileUpload"],
  ErrorIcon: ["alert", "select", "textarea", "toast"],
  FilterAltIcon: ["toolbar"],
  FolderIcon: ["Breadcrumbs", "sidebar"],
  HomeIcon: ["Breadcrumbs", "PageHeader"],
  ImageIcon: ["agent-input"],
  InfoIcon: ["alert", "input", "modal", "native-select", "progress", "select", "textarea", "toast"],
  KeyboardArrowDownIcon: ["accordion", "approval-questions", "collapsible", "date-picker", "input", "native-select", "navigation-menu", "select", "sidebar", "task-list", "thinking-reasoning", "toolbar"],
  KeyboardArrowUpIcon: ["approval-questions", "date-picker"],
  KeyboardCommandKeyIcon: ["command", "kbd"],
  KeyboardReturnIcon: ["approval-frame"],
  LandscapeIcon: ["chart-block"],
  ListAltCheckIcon: ["approval-card"],
  MenuBookIcon: ["agent-input"],
  MonitoringIcon: ["select"],
  MoreHorizIcon: ["card", "FileUpload", "sidebar", "Table", "task-list"],
  MoreVertIcon: ["toolbar"],
  NutritionIcon: ["social-button"],
  OpenInFullIcon: ["approval-card"],
  PenSizeTwoIcon: ["agent-input"],
  PersonIcon: ["avatar", "radio-card", "select", "sidebar"],
  ProgressActivityIcon: ["FileUpload", "progress"],
  RemoveIcon: ["checkbox", "input", "task-list"],
  SearchIcon: ["autocomplete", "command", "EmptyState", "sidebar", "toolbar"],
  SpeedIcon: ["chart-block"],
  StarIcon: ["alert", "Table"],
  StarsTwoIcon: ["sidebar"],
  SwapVertIcon: ["Table"],
  TerminalIcon: ["approval-card"],
  UnfoldMoreIcon: ["sidebar"],
  VerifiedFilledIcon: ["avatar"],
  VisibilityIcon: ["Table"],
  WarningIcon: ["alert", "alert-dialog", "modal", "toast"],
}

const iconGroups: {
  id: IconGroupId
  title: string
  description: string
  icons: [string, MaterialIcon][]
}[] = [
  {
    id: "navigation",
    title: "Navigation",
    description: "Chevrons, arrows, and menus that move people around or open more.",
    icons: [
      ["KeyboardArrowDownIcon", KeyboardArrowDownIcon],
      ["KeyboardArrowUpIcon", KeyboardArrowUpIcon],
      ["ChevronLeftIcon", ChevronLeftIcon],
      ["ChevronRightIcon", ChevronRightIcon],
      ["UnfoldMoreIcon", UnfoldMoreIcon],
      ["ArrowBackIcon", ArrowBackIcon],
      ["ArrowForwardIcon", ArrowForwardIcon],
      ["ArrowUpwardIcon", ArrowUpwardIcon],
      ["ArrowOutwardIcon", ArrowOutwardIcon],
      ["SwapVertIcon", SwapVertIcon],
      ["ArrowCircleRightIcon", ArrowCircleRightIcon],
      ["KeyboardReturnIcon", KeyboardReturnIcon],
      ["KeyboardCommandKeyIcon", KeyboardCommandKeyIcon],
      ["HomeIcon", HomeIcon],
      ["DockToRightIcon", DockToRightIcon],
      ["MoreHorizIcon", MoreHorizIcon],
      ["MoreVertIcon", MoreVertIcon],
      ["DragIndicatorIcon", DragIndicatorIcon],
      ["OpenInFullIcon", OpenInFullIcon],
      ["PenSizeTwoIcon", PenSizeTwoIcon],
    ],
  },
  {
    id: "actions",
    title: "Actions",
    description: "Verbs on buttons and menu items: close, add, search, edit, remove.",
    icons: [
      ["CloseIcon", CloseIcon],
      ["CheckIcon", CheckIcon],
      ["AddIcon", AddIcon],
      ["RemoveIcon", RemoveIcon],
      ["SearchIcon", SearchIcon],
      ["FilterAltIcon", FilterAltIcon],
      ["EditFilledIcon", EditFilledIcon],
      ["EditSquareIcon", EditSquareIcon],
      ["DeleteIcon", DeleteIcon],
      ["DownloadIcon", DownloadIcon],
      ["CloudUploadIcon", CloudUploadIcon],
      ["AttachFileIcon", AttachFileIcon],
      ["VisibilityIcon", VisibilityIcon],
      ["ChecklistIcon", ChecklistIcon],
      ["ListAltCheckIcon", ListAltCheckIcon],
    ],
  },
  {
    id: "status",
    title: "Status and feedback",
    description: "Alerts, progress, and confirmation. Pair them with text; never rely on the icon alone.",
    icons: [
      ["InfoIcon", InfoIcon],
      ["CheckCircleIcon", CheckCircleIcon],
      ["CheckCircleFilledIcon", CheckCircleFilledIcon],
      ["ErrorIcon", ErrorIcon],
      ["ErrorFilledIcon", ErrorFilledIcon],
      ["CancelFilledIcon", CancelFilledIcon],
      ["WarningIcon", WarningIcon],
      ["VerifiedFilledIcon", VerifiedFilledIcon],
      ["BlockIcon", BlockIcon],
      ["ProgressActivityIcon", ProgressActivityIcon],
      ["CircleIcon", CircleIcon],
      ["CircleFilledIcon", CircleFilledIcon],
      ["StarIcon", StarIcon],
      ["StarsTwoIcon", StarsTwoIcon],
      ["CampaignIcon", CampaignIcon],
      ["ChatBubbleIcon", ChatBubbleIcon],
      ["ContactSupportIcon", ContactSupportIcon],
    ],
  },
  {
    id: "objects",
    title: "Objects",
    description: "Things people work with: people, files, places, dates, and payment.",
    icons: [
      ["PersonIcon", PersonIcon],
      ["ApartmentIcon", ApartmentIcon],
      ["FolderIcon", FolderIcon],
      ["DraftIcon", DraftIcon],
      ["ImageIcon", ImageIcon],
      ["MenuBookIcon", MenuBookIcon],
      ["CalendarMonthIcon", CalendarMonthIcon],
      ["CreditCardIcon", CreditCardIcon],
      ["AlternateEmailIcon", AlternateEmailIcon],
      ["TerminalIcon", TerminalIcon],
      ["MonitoringIcon", MonitoringIcon],
      ["NutritionIcon", NutritionIcon],
      ["DirectionsBikeIcon", DirectionsBikeIcon],
      ["LandscapeIcon", LandscapeIcon],
      ["SpeedIcon", SpeedIcon],
      ["BoltIcon", BoltIcon],
    ],
  },
]

/** The same glyph in both styles, for the anatomy panel. */
const stylePairs: [string, MaterialIcon, MaterialIcon][] = [
  ["Star", StarIcon, StarFilledIcon],
  ["Check circle", CheckCircleIcon, CheckCircleFilledIcon],
  ["Error", ErrorIcon, ErrorFilledIcon],
]

export const iconCount = iconGroups.reduce((count, group) => count + group.icons.length, 0)

function isFilled(name: string) {
  return name.endsWith("FilledIcon")
}

/** "CheckCircleFilledIcon" is the Material component "CheckCircle". */
function materialName(name: string) {
  return name.replace(/(Filled)?Icon$/, "")
}

function displayName(name: string) {
  return isFilled(name) ? `${materialName(name)} (filled)` : materialName(name)
}

function importLineFor(name: string) {
  return `import { ${materialName(name)} as ${name} } from "${isFilled(name) ? filledModule : outlineModule}"`
}

function IconPreview({
  icon: Icon,
  size = "var(--bh-icon-size-default)",
  className,
}: {
  icon: MaterialIcon
  size?: number | string
  className?: string
}) {
  return (
    <span
      className="bh-smooth-icon inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <Icon aria-hidden="true" className={className} size={size} />
    </span>
  )
}

export function IconsPage() {
  const [rawQuery, setRawQuery] = React.useState("")
  const [group, setGroup] = React.useState<IconGroupId | "all">("all")
  const query = rawQuery.trim().toLowerCase()

  const groups = iconGroups
    .filter((item) => group === "all" || group === item.id)
    .map((item) => ({
      ...item,
      icons: item.icons.filter(([name]) =>
        matchesQuery(query, name, displayName(name), ...(iconUsage[name] ?? []))
      ),
    }))
    .filter((item) => item.icons.length > 0)

  return (
    <section id="icons" className="@container/page pb-8">
      <ComponentPageHeader
        title="Icons"
        description="Material Symbols in the Rounded style, at one size and weight, so they line up with Banhaten text and controls."
      />
      <FoundationToolbar
        count={groups.reduce((count, item) => count + item.icons.length, 0)}
        filter={group}
        filterOptions={[
          { value: "all", label: "All" },
          ...iconGroups.map((item) => ({
            value: item.id,
            label: item.title.replace(" and feedback", ""),
          })),
        ]}
        note="These are the icons Banhaten components use. Any other Material Symbols icon works the same way."
        placeholder="Search by icon or component name"
        query={rawQuery}
        total={iconCount}
        unit="icons"
        onFilterChange={setGroup}
        onQueryChange={setRawQuery}
      />

      {!query && group === "all" && <IconAnatomy />}

      {groups.length === 0 && <EmptyResult query={rawQuery} />}

      {groups.map((item) => (
        <FoundationSection
          key={item.id}
          id={`icons-${item.id}`}
          title={item.title}
          description={item.description}
        >
          <FoundationCanvas>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
              {item.icons.map(([name, Icon]) => {
                const usedIn = iconUsage[name] ?? []
                const importLine = importLineFor(name)
                return (
                  <TokenPopover
                    key={name}
                    label={`${displayName(name)} icon details`}
                    details={{
                      title: displayName(name),
                      rows: [
                        ["Import", `${materialName(name)} as ${name}`],
                        ["Style", isFilled(name) ? "Rounded, filled" : "Rounded"],
                        ["Used in", usedIn.join(", ") || "-"],
                      ],
                      copyLabel: `Copy import for ${name}`,
                      copyValue: importLine,
                      cssVar: importLine,
                      preview: (
                        <span className="flex h-20 items-center justify-center gap-6 rounded-lg bg-[var(--bh-bg-subtle)]">
                          {[16, 20, 24].map((size) => (
                            <IconPreview key={size} icon={Icon} size={size} />
                          ))}
                        </span>
                      ),
                    }}
                  >
                    <span className="grid justify-items-center gap-2 rounded-lg px-1 py-3 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
                      <IconPreview icon={Icon} className="text-foreground" />
                      <span className="max-w-full truncate text-xs text-muted-foreground">
                        {displayName(name)}
                      </span>
                    </span>
                  </TokenPopover>
                )
              })}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      ))}

      <FoundationSection
        id="icons-pack-review"
        title="Icon pack review"
        description="The open-source packs that were compared. Banhaten uses Material Symbols."
      >
        <DocsDisclosure id="icons-pack-review-panel" summary="Open the pack explorer">
          <React.Suspense fallback={<p className="text-sm text-muted-foreground">Loading explorer…</p>}>
            <IconPackReview />
          </React.Suspense>
        </DocsDisclosure>
      </FoundationSection>
    </section>
  )
}

function IconAnatomy() {
  return (
    <FoundationSection
      id="icons-anatomy"
      title="Size and style"
      description="Icons draw at 20px and fill a 20px slot, so they sit on the same line as 14 and 15px text."
    >
      <div className="grid gap-3 @[44rem]/page:grid-cols-2">
        <FoundationCanvas className="grid content-start gap-4">
          <p className="text-xs font-medium text-muted-foreground">Size</p>
          <div className="flex flex-wrap items-end gap-6">
            <TokenPopover
              className="w-auto"
              label="Icon slot details"
              details={{
                title: "Icon slot",
                rows: [
                  ["Icon", "20px"],
                  ["Slot", "20px (space/4xl-20)"],
                  ["Inset", "0"],
                ],
                cssVar: "--bh-icon-size-default",
                utility: "size-[var(--bh-icon-size-default)]",
              }}
            >
              <span className="grid justify-items-center gap-2">
                {/* Drawn four times larger so the slot is visible. */}
                <span className="bh-smooth-icon relative flex size-20 items-center justify-center rounded-sm bg-[var(--bh-bg-accent-sky-subtle)] shadow-[inset_0_0_0_1px_var(--bh-border-accent-sky-strong)]">
                  <InfoIcon aria-hidden="true" className="size-20" />
                </span>
                <span className="text-xs text-muted-foreground">20 in 20, at 4×</span>
              </span>
            </TokenPopover>
            <div className="grid gap-3">
              {[
                ["Body 15/24", "--bh-text-body-md-regular"],
                ["Control 14/20", "--bh-text-body-sm-medium"],
              ].map(([label, token]) => (
                <span key={label} className="flex items-center gap-2">
                  <span className="bh-smooth-icon flex size-[var(--bh-icon-slot-size-default)] items-center justify-center">
                    <CheckCircleIcon
                      aria-hidden="true"
                      className="size-[var(--bh-icon-size-default)] text-[var(--bh-content-success-default)]"
                    />
                  </span>
                  <span
                    style={{
                      fontSize: `var(${token}-font-size)`,
                      fontWeight: `var(${token}-font-weight)`,
                      lineHeight: `var(${token}-line-height)`,
                    }}
                  >
                    Payment received
                  </span>
                  <span className="text-xs text-muted-foreground">{label}</span>
                </span>
              ))}
            </div>
          </div>
        </FoundationCanvas>

        <FoundationCanvas className="grid content-start gap-4">
          <p className="text-xs font-medium text-muted-foreground">Style</p>
          <div className="grid grid-cols-3 gap-2">
            {stylePairs.map(([label, Outline, Filled]) => (
              <span key={label} className="grid justify-items-center gap-2 rounded-lg py-2">
                <span className="flex items-center gap-3">
                  <IconPreview icon={Outline} size="var(--bh-space-6xl-32)" />
                  <IconPreview icon={Filled} size="var(--bh-space-6xl-32)" />
                </span>
                <span className="text-xs font-medium">{label}</span>
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Rounded style, weight 500. Use the outline by default. For selected or finished states,
            use the filled glyph from <code>/rounded/500/filled</code>.
          </p>
        </FoundationCanvas>
      </div>
    </FoundationSection>
  )
}
