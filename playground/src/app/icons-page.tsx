import * as React from "react"
import {
  AlertCircleIcon,
  AppleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  AtSignIcon,
  BadgeCheckIcon,
  BanIcon,
  Bike,
  BookOpenIcon,
  Building2Icon,
  CalendarDaysIcon,
  ChartNoAxesCombinedIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  CircleAlertIcon,
  CircleArrowRightIcon,
  CircleCheckIcon,
  CircleIcon,
  CornerDownLeftIcon,
  CreditCardIcon,
  DownloadIcon,
  EditIcon,
  EllipsisIcon,
  EyeIcon,
  FileIcon,
  FilterIcon,
  FolderIcon,
  Gauge,
  GripVerticalIcon,
  HomeIcon,
  ImageIcon,
  InfoIcon,
  ListChecksIcon,
  ListTodoIcon,
  LoaderCircleIcon,
  Maximize2Icon,
  MegaphoneIcon,
  MessageCircleIcon,
  MessageCircleQuestionIcon,
  MinusIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  Mountain,
  PanelLeftIcon,
  PaperclipIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  SlashIcon,
  SparklesIcon,
  StarIcon,
  TerminalIcon,
  Trash2Icon,
  TriangleAlertIcon,
  UserIcon,
  XIcon,
  Zap,
  type LucideIcon,
} from "lucide-react"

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

type IconGroupId = "navigation" | "actions" | "status" | "objects"

/**
 * Every lucide-react icon imported under registry/components, with the files
 * that import it. Refresh this list when a component starts using a new icon.
 */
const iconUsage: Record<string, string[]> = {
  AlertCircleIcon: ["select-content"],
  AppleIcon: ["social-button"],
  ArrowLeftIcon: ["carousel"],
  ArrowRightIcon: ["carousel"],
  ArrowUpDownIcon: ["Table"],
  ArrowUpIcon: ["agent-input"],
  ArrowUpRightIcon: ["inline-citations"],
  AtSignIcon: ["input"],
  BadgeCheckIcon: ["avatar"],
  BanIcon: ["avatar"],
  Bike: ["chart-block"],
  BookOpenIcon: ["agent-input"],
  Building2Icon: ["radio-card", "sidebar"],
  CalendarDaysIcon: ["date-picker"],
  ChartNoAxesCombinedIcon: ["select"],
  CheckIcon: ["agent-input", "checkbox", "context-menu", "menu", "menubar", "select", "Steps", "Timeline", "toggle"],
  ChevronDownIcon: ["accordion", "approval-questions", "collapsible", "date-picker", "input", "native-select", "navigation-menu", "select", "sidebar", "task-list", "thinking-reasoning", "toolbar"],
  ChevronLeftIcon: ["date-picker", "pagination"],
  ChevronRightIcon: ["Breadcrumbs", "context-menu", "date-picker", "pagination", "sidebar"],
  ChevronsUpDownIcon: ["sidebar"],
  ChevronUpIcon: ["approval-questions", "date-picker"],
  CircleAlertIcon: ["alert", "textarea"],
  CircleArrowRightIcon: ["task-list"],
  CircleCheckIcon: ["alert", "modal", "OnboardingStep", "task-list"],
  CircleIcon: ["context-menu", "menubar"],
  CornerDownLeftIcon: ["approval-frame"],
  CreditCardIcon: ["radio-card"],
  DownloadIcon: ["approval-card"],
  EditIcon: ["Table"],
  EllipsisIcon: ["Table"],
  EyeIcon: ["Table"],
  FileIcon: ["Table"],
  FilterIcon: ["toolbar"],
  FolderIcon: ["Breadcrumbs", "sidebar"],
  Gauge: ["chart-block"],
  GripVerticalIcon: ["resizable"],
  HomeIcon: ["Breadcrumbs", "PageHeader"],
  ImageIcon: ["agent-input"],
  InfoIcon: ["alert", "input", "modal", "native-select", "progress", "select", "textarea"],
  ListChecksIcon: ["task-list"],
  ListTodoIcon: ["approval-card"],
  LoaderCircleIcon: ["progress"],
  Maximize2Icon: ["approval-card"],
  MegaphoneIcon: ["Banner"],
  MessageCircleIcon: ["social-button"],
  MessageCircleQuestionIcon: ["approval-questions"],
  MinusIcon: ["checkbox", "input"],
  MoreHorizontalIcon: ["card", "sidebar"],
  MoreVerticalIcon: ["toolbar"],
  Mountain: ["chart-block"],
  PanelLeftIcon: ["sidebar"],
  PaperclipIcon: ["agent-input"],
  PencilIcon: ["avatar"],
  PlusIcon: ["agent-input", "avatar", "input", "select", "tag"],
  SearchIcon: ["autocomplete", "command", "EmptyState", "sidebar", "toolbar"],
  SlashIcon: ["agent-input"],
  SparklesIcon: ["sidebar"],
  StarIcon: ["alert", "Table"],
  TerminalIcon: ["approval-card"],
  Trash2Icon: ["Table"],
  TriangleAlertIcon: ["alert", "alert-dialog", "modal"],
  UserIcon: ["avatar", "radio-card", "select", "sidebar"],
  XIcon: ["agent-input", "alert", "approval-card", "avatar", "Banner", "modal", "popover", "sheet", "Slideout", "tag", "textarea", "toggle", "tooltip"],
  Zap: ["chart-block"],
}

const iconGroups: {
  id: IconGroupId
  title: string
  description: string
  icons: [string, LucideIcon][]
}[] = [
  {
    id: "navigation",
    title: "Navigation",
    description: "Chevrons, arrows, and menus that move people around or open more.",
    icons: [
      ["ChevronDownIcon", ChevronDownIcon],
      ["ChevronUpIcon", ChevronUpIcon],
      ["ChevronLeftIcon", ChevronLeftIcon],
      ["ChevronRightIcon", ChevronRightIcon],
      ["ChevronsUpDownIcon", ChevronsUpDownIcon],
      ["ArrowLeftIcon", ArrowLeftIcon],
      ["ArrowRightIcon", ArrowRightIcon],
      ["ArrowUpIcon", ArrowUpIcon],
      ["ArrowUpRightIcon", ArrowUpRightIcon],
      ["ArrowUpDownIcon", ArrowUpDownIcon],
      ["CircleArrowRightIcon", CircleArrowRightIcon],
      ["CornerDownLeftIcon", CornerDownLeftIcon],
      ["HomeIcon", HomeIcon],
      ["PanelLeftIcon", PanelLeftIcon],
      ["MoreHorizontalIcon", MoreHorizontalIcon],
      ["MoreVerticalIcon", MoreVerticalIcon],
      ["EllipsisIcon", EllipsisIcon],
      ["GripVerticalIcon", GripVerticalIcon],
      ["Maximize2Icon", Maximize2Icon],
      ["SlashIcon", SlashIcon],
    ],
  },
  {
    id: "actions",
    title: "Actions",
    description: "Verbs on buttons and menu items: close, add, search, edit, remove.",
    icons: [
      ["XIcon", XIcon],
      ["CheckIcon", CheckIcon],
      ["PlusIcon", PlusIcon],
      ["MinusIcon", MinusIcon],
      ["SearchIcon", SearchIcon],
      ["FilterIcon", FilterIcon],
      ["PencilIcon", PencilIcon],
      ["EditIcon", EditIcon],
      ["Trash2Icon", Trash2Icon],
      ["DownloadIcon", DownloadIcon],
      ["PaperclipIcon", PaperclipIcon],
      ["EyeIcon", EyeIcon],
      ["ListChecksIcon", ListChecksIcon],
      ["ListTodoIcon", ListTodoIcon],
    ],
  },
  {
    id: "status",
    title: "Status and feedback",
    description: "Alerts, progress, and confirmation. Pair them with text; never rely on the icon alone.",
    icons: [
      ["InfoIcon", InfoIcon],
      ["CircleCheckIcon", CircleCheckIcon],
      ["CircleAlertIcon", CircleAlertIcon],
      ["AlertCircleIcon", AlertCircleIcon],
      ["TriangleAlertIcon", TriangleAlertIcon],
      ["BadgeCheckIcon", BadgeCheckIcon],
      ["BanIcon", BanIcon],
      ["LoaderCircleIcon", LoaderCircleIcon],
      ["CircleIcon", CircleIcon],
      ["StarIcon", StarIcon],
      ["SparklesIcon", SparklesIcon],
      ["MegaphoneIcon", MegaphoneIcon],
      ["MessageCircleIcon", MessageCircleIcon],
      ["MessageCircleQuestionIcon", MessageCircleQuestionIcon],
    ],
  },
  {
    id: "objects",
    title: "Objects",
    description: "Things people work with: people, files, places, dates, and payment.",
    icons: [
      ["UserIcon", UserIcon],
      ["Building2Icon", Building2Icon],
      ["FolderIcon", FolderIcon],
      ["FileIcon", FileIcon],
      ["ImageIcon", ImageIcon],
      ["BookOpenIcon", BookOpenIcon],
      ["CalendarDaysIcon", CalendarDaysIcon],
      ["CreditCardIcon", CreditCardIcon],
      ["AtSignIcon", AtSignIcon],
      ["TerminalIcon", TerminalIcon],
      ["ChartNoAxesCombinedIcon", ChartNoAxesCombinedIcon],
      ["AppleIcon", AppleIcon],
      ["Bike", Bike],
      ["Mountain", Mountain],
      ["Gauge", Gauge],
      ["Zap", Zap],
    ],
  },
]

const strokes = [
  { id: "thin", label: "Thin", value: "1.8" },
  { id: "default", label: "Default", value: "2" },
  { id: "medium", label: "Medium", value: "2.25" },
  { id: "strong", label: "Strong", value: "2.5" },
  { id: "bold", label: "Bold", value: "3" },
] as const
type StrokeId = (typeof strokes)[number]["id"]

const iconCount = iconGroups.reduce((count, group) => count + group.icons.length, 0)

function displayName(name: string) {
  return name.replace(/Icon$/, "")
}

export function IconsPage() {
  const [rawQuery, setRawQuery] = React.useState("")
  const [group, setGroup] = React.useState<IconGroupId | "all">("all")
  const [stroke, setStroke] = React.useState<StrokeId>("default")
  const query = rawQuery.trim().toLowerCase()
  const strokeVar = `var(--bh-icon-stroke-${stroke})`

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
        description="Lucide icons at one size and stroke, so they line up with Banhaten text and controls."
      />
      <FoundationToolbar
        count={groups.reduce((count, item) => count + item.icons.length, 0)}
        extraLabel="Stroke"
        extraOptions={strokes.map((item) => ({ value: item.id, label: item.label }))}
        extraValue={stroke}
        filter={group}
        filterOptions={[
          { value: "all", label: "All" },
          ...iconGroups.map((item) => ({
            value: item.id,
            label: item.title.replace(" and feedback", ""),
          })),
        ]}
        note="These are the icons Banhaten components use. Any other Lucide icon works the same way."
        placeholder="Search by icon or component name"
        query={rawQuery}
        total={iconCount}
        unit="icons"
        onExtraChange={setStroke}
        onFilterChange={setGroup}
        onQueryChange={setRawQuery}
      />

      {!query && group === "all" && <IconAnatomy strokeVar={strokeVar} />}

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
                const importLine = `import { ${name} } from "lucide-react"`
                return (
                  <TokenPopover
                    key={name}
                    label={`${displayName(name)} icon details`}
                    details={{
                      title: displayName(name),
                      rows: [
                        ["Import", name],
                        ["Used in", usedIn.join(", ") || "-"],
                      ],
                      copyLabel: `Copy import for ${name}`,
                      copyValue: importLine,
                      cssVar: importLine,
                      preview: (
                        <span className="flex h-20 items-center justify-center gap-6 rounded-lg bg-[var(--bh-bg-subtle)]">
                          {[16, 18, 24].map((size) => (
                            <Icon key={size} aria-hidden="true" style={{ height: size, strokeWidth: strokeVar, width: size }} />
                          ))}
                        </span>
                      ),
                    }}
                  >
                    <span className="grid justify-items-center gap-2 rounded-lg px-1 py-3 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
                      <Icon
                        aria-hidden="true"
                        className="size-[var(--bh-icon-size-default)] text-foreground"
                        style={{ strokeWidth: strokeVar }}
                      />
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
        description="The open-source packs that were compared before Lucide was chosen."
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

function IconAnatomy({ strokeVar }: { strokeVar: string }) {
  return (
    <FoundationSection
      id="icons-anatomy"
      title="Size and stroke"
      description="Icons draw at 18px inside a 20px slot, so they sit on the same line as 14 and 15px text."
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
                  ["Icon", "18px"],
                  ["Slot", "20px (space/4xl-20)"],
                  ["Inset", "1px each side"],
                ],
                cssVar: "--bh-icon-size-default",
                utility: "size-[var(--bh-icon-size-default)]",
              }}
            >
              <span className="grid justify-items-center gap-2">
                {/* Drawn four times larger so the slot and inset are visible. */}
                <span className="relative grid size-20 place-items-center rounded-sm bg-[var(--bh-bg-accent-sky-subtle)] shadow-[inset_0_0_0_1px_var(--bh-border-accent-sky-strong)]">
                  <InfoIcon aria-hidden="true" className="size-[72px]" style={{ strokeWidth: strokeVar }} />
                </span>
                <span className="text-xs text-muted-foreground">18 in 20, at 4×</span>
              </span>
            </TokenPopover>
            <div className="grid gap-3">
              {[
                ["Body 15/24", "--bh-text-body-md-regular"],
                ["Control 14/20", "--bh-text-body-sm-medium"],
              ].map(([label, token]) => (
                <span key={label} className="flex items-center gap-2">
                  <span className="grid size-[var(--bh-icon-slot-size-default)] place-items-center">
                    <CircleCheckIcon
                      aria-hidden="true"
                      className="size-[var(--bh-icon-size-default)] text-[var(--bh-content-success-default)]"
                      style={{ strokeWidth: strokeVar }}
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
          <p className="text-xs font-medium text-muted-foreground">Stroke</p>
          <div className="grid grid-cols-5 gap-2">
            {strokes.map((item) => (
              <TokenPopover
                key={item.id}
                label={`${item.label} stroke details`}
                details={{
                  title: `Stroke ${item.label.toLowerCase()}`,
                  rows: [["Width", item.value]],
                  cssVar: `--bh-icon-stroke-${item.id}`,
                }}
              >
                <span className="grid justify-items-center gap-2 rounded-lg py-2 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
                  <SparklesIcon
                    aria-hidden="true"
                    className="size-8"
                    style={{ strokeWidth: `var(--bh-icon-stroke-${item.id})` }}
                  />
                  <span className="text-xs font-medium">{item.label}</span>
                  <span className="-mt-1.5 text-xs tabular-nums text-muted-foreground">{item.value}</span>
                </span>
              </TokenPopover>
            ))}
          </div>
        </FoundationCanvas>
      </div>
    </FoundationSection>
  )
}
