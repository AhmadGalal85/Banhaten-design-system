import * as React from "react"
import type { ReactNode } from "react"

import {
  getBackgroundIdFromPageId,
  isBackgroundPageId,
} from "./backgrounds/manifest"
import {
  isNewComponentPageId,
  staticPageDefinitions,
  type NewComponentPageId,
  type StaticPlaygroundPage,
} from "./page-definitions"
import type { PlaygroundPage } from "./navigation"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./types"

const NewComponentsPage = React.lazy(() => import("../new-components-page"))
const AssetsPage = React.lazy(async () => ({
  default: (await import("../pages/AssetsPage")).AssetsPage,
}))
const AccordionComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AccordionPage")).AccordionPage,
}))
const AlertDialogComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AlertDialogPage")).AlertDialogPage,
}))
const AlertComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AlertPage")).AlertPage,
}))
const AspectRatioComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AspectRatioPage")).AspectRatioPage,
}))
const AutocompleteComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AutocompletePage")).AutocompletePage,
}))
const AttributeComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AttributePage")).AttributePage,
}))
const AvatarComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AvatarPage")).AvatarPage,
}))
const BadgeComponentPage = React.lazy(async () => ({
  default: (await import("../pages/BadgePage")).BadgePage,
}))
const ButtonComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ButtonPage")).ButtonPage,
}))
const ButtonGroupComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ButtonGroupPage")).ButtonGroupPage,
}))
const AppHeaderComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AppHeaderPage")).AppHeaderPage,
}))
const SegmentedControlComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SegmentedControlPage")).SegmentedControlPage,
}))
const CardComponentPage = React.lazy(async () => ({
  default: (await import("../pages/CardPage")).CardPage,
}))
const CarouselComponentPage = React.lazy(async () => ({
  default: (await import("../pages/CarouselPage")).CarouselPage,
}))
const ChartComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ChartPage")).ChartPage,
}))
const ChartFamilyPage = React.lazy(async () => ({
  default: (await import("../pages/ChartPage")).ChartFamilyPage,
}))
const ChartBlocksPage = React.lazy(async () => ({
  default: (await import("../pages/ChartPage")).ChartBlocksPage,
}))
const ChartComponentsPage = React.lazy(async () => ({
  default: (await import("../pages/ChartPage")).ChartComponentsPage,
}))
const CheckboxComponentPage = React.lazy(async () => ({
  default: (await import("../pages/CheckboxPage")).CheckboxPage,
}))
const CollapsibleComponentPage = React.lazy(async () => ({
  default: (await import("../pages/CollapsiblePage")).CollapsiblePage,
}))
const CommandComponentPage = React.lazy(async () => ({
  default: (await import("../pages/CommandPage")).CommandPage,
}))
const ContextMenuComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ContextMenuPage")).ContextMenuPage,
}))
const DatePickerComponentPage = React.lazy(async () => ({
  default: (await import("../pages/DatePickerPage")).DatePickerPage,
}))
const DividerComponentPage = React.lazy(async () => ({
  default: (await import("../pages/DividerPage")).DividerPage,
}))
const FieldComponentPage = React.lazy(async () => ({
  default: (await import("../pages/FieldPage")).FieldPage,
}))
const InputOtpComponentPage = React.lazy(async () => ({
  default: (await import("../pages/InputOtpPage")).InputOtpPage,
}))
const InputGroupComponentPage = React.lazy(async () => ({
  default: (await import("../pages/InputGroupPage")).InputGroupPage,
}))
const InputComponentPage = React.lazy(async () => ({
  default: (await import("../pages/InputPage")).InputPage,
}))
const ItemComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ItemPage")).ItemPage,
}))
const KbdComponentPage = React.lazy(async () => ({
  default: (await import("../pages/KbdPage")).KbdPage,
}))
const LabelComponentPage = React.lazy(async () => ({
  default: (await import("../pages/LabelPage")).LabelPage,
}))
const MenuComponentPage = React.lazy(async () => ({
  default: (await import("../pages/MenuPage")).MenuPage,
}))
const MenubarComponentPage = React.lazy(async () => ({
  default: (await import("../pages/MenubarPage")).MenubarPage,
}))
const ModalComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ModalPage")).ModalPage,
}))
const NativeSelectComponentPage = React.lazy(async () => ({
  default: (await import("../pages/NativeSelectPage")).NativeSelectPage,
}))
const NavigationMenuComponentPage = React.lazy(async () => ({
  default: (await import("../pages/NavigationMenuPage")).NavigationMenuPage,
}))
const PaginationComponentPage = React.lazy(async () => ({
  default: (await import("../pages/PaginationPage")).PaginationPage,
}))
const PopoverComponentPage = React.lazy(async () => ({
  default: (await import("../pages/PopoverPage")).PopoverPage,
}))
const ProgressComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ProgressPage")).ProgressPage,
}))
const ProgressSliderComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ProgressSliderPage")).ProgressSliderPage,
}))
const RadioCardComponentPage = React.lazy(async () => ({
  default: (await import("../pages/RadioCardPage")).RadioCardPage,
}))
const RadioGroupComponentPage = React.lazy(async () => ({
  default: (await import("../pages/RadioGroupPage")).RadioGroupPage,
}))
const ResizableComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ResizablePage")).ResizablePage,
}))
const SelectComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SelectPage")).SelectPage,
}))
const SheetComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SheetPage")).SheetPage,
}))
const SidebarComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SidebarPage")).SidebarPage,
}))
const SkeletonComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SkeletonPage")).SkeletonPage,
}))
const SliderComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SliderPage")).SliderPage,
}))
const SocialButtonComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SocialButtonPage")).SocialButtonPage,
}))
const SpinnerComponentPage = React.lazy(async () => ({
  default: (await import("../pages/SpinnerPage")).SpinnerPage,
}))
const ScrollAreaComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ScrollAreaPage")).ScrollAreaPage,
}))
const TagComponentPage = React.lazy(async () => ({
  default: (await import("../pages/TagPage")).TagPage,
}))
const TabsComponentPage = React.lazy(async () => ({
  default: (await import("../pages/TabsPage")).TabsPage,
}))
const TextareaComponentPage = React.lazy(async () => ({
  default: (await import("../pages/TextareaPage")).TextareaPage,
}))
const ToastComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ToastPage")).ToastPage,
}))
const ToggleComponentPage = React.lazy(async () => ({
  default: (await import("../pages/TogglePage")).TogglePage,
}))
const ToolbarComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ToolbarPage")).ToolbarPage,
}))
const TooltipComponentPage = React.lazy(async () => ({
  default: (await import("../pages/TooltipPage")).TooltipPage,
}))
const HoverCardComponentPage = React.lazy(async () => ({
  default: (await import("../pages/HoverCardPage")).HoverCardPage,
}))
const AgentInputComponentPage = React.lazy(async () => ({
  default: (await import("../pages/AgentInputPage")).AgentInputPage,
}))
const ApprovalCardComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ApprovalCardPage")).ApprovalCardPage,
}))
const InlineCitationsComponentPage = React.lazy(async () => ({
  default: (await import("../pages/InlineCitationsPage")).InlineCitationsPage,
}))
const StreamingTextComponentPage = React.lazy(async () => ({
  default: (await import("../pages/StreamingTextPage")).StreamingTextPage,
}))
const TaskListComponentPage = React.lazy(async () => ({
  default: (await import("../pages/TaskListPage")).TaskListPage,
}))
const ThinkingReasoningComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ThinkingReasoningPage")).ThinkingReasoningPage,
}))
const ThinkingStateComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ThinkingStatePage")).ThinkingStatePage,
}))
const ShimmerTextComponentPage = React.lazy(async () => ({
  default: (await import("../pages/ShimmerTextPage")).ShimmerTextPage,
}))
const RollingCountComponentPage = React.lazy(async () => ({
  default: (await import("../pages/RollingCountPage")).RollingCountPage,
}))

const BackgroundsPage = React.lazy(async () => ({
  default: (await import("./backgrounds")).BackgroundsPage,
}))
const MissingItemsPage = React.lazy(async () => ({
  default: (await import("./backgrounds")).MissingItemsPage,
}))
const ComponentMatrixPage = React.lazy(async () => ({
  default: (await import("./component-matrix")).ComponentMatrixPage,
}))
const ColorContrastPage = React.lazy(async () => ({
  default: (await import("./color-contrast-page")).ColorContrastPage,
}))
const ColorsPage = React.lazy(async () => ({
  default: (await import("./token-pages")).ColorsPage,
}))
const OpacityPage = React.lazy(async () => ({
  default: (await import("./token-pages")).OpacityPage,
}))
const OverviewPage = React.lazy(async () => ({
  default: (await import("./token-pages")).OverviewPage,
}))
const RadiusTokensPage = React.lazy(async () => ({
  default: (await import("./token-pages")).RadiusTokensPage,
}))
const ElevationPage = React.lazy(async () => ({
  default: (await import("./token-pages")).ElevationPage,
}))
const SpacingPage = React.lazy(async () => ({
  default: (await import("./token-pages")).SpacingPage,
}))
const ThemesPage = React.lazy(async () => ({
  default: (await import("./token-pages")).ThemesPage,
}))
const TypographyPage = React.lazy(async () => ({
  default: (await import("./token-pages")).TypographyPage,
}))
const AiLabPage = React.lazy(async () => ({
  default: (await import("../pages/ai-lab")).AiLabPage,
}))
const ThemeLabPage = React.lazy(async () => ({
  default: (await import("./theme-lab")).ThemeLabPage,
}))
const TestLabV2Page = React.lazy(async () => ({
  default: (await import("./test-lab-v2")).TestLabV2Page,
}))
const ThemeTestPage = React.lazy(async () => ({
  default: (await import("./theme-test")).ThemeTestPage,
}))
const TemplatesPage = React.lazy(async () => ({
  default: (await import("./templates")).TemplatesPage,
}))
const DemosPage = React.lazy(async () => ({
  default: (await import("./demos")).DemosPage,
}))

type RouteContext = {
  brandTheme: BrandTheme
  direction: Direction
  radiusMode: RadiusMode
  theme: Theme
  tokens: Record<string, string>
}

type StaticPageRenderer = (context: RouteContext) => ReactNode
type DirectStaticPageId = Exclude<StaticPlaygroundPage, NewComponentPageId>

const staticPageRoutes = {
  overview: () => <OverviewPage />,
  demos: () => <DemosPage />,
  "templates-pages": () => <TemplatesPage kind="page" />,
  "templates-flows": () => <TemplatesPage kind="flow" />,
  "templates-widgets": () => <TemplatesPage kind="widget" />,
  "component-matrix": () => <ComponentMatrixPage />,
  colors: ({ theme, tokens }) => <ColorsPage activeMode={theme} tokens={tokens} />,
  "color-contrast": () => <ColorContrastPage />,
  spacing: ({ tokens }) => <SpacingPage tokens={tokens} />,
  opacity: ({ tokens }) => <OpacityPage tokens={tokens} />,
  radius: ({ radiusMode, tokens }) => (
    <RadiusTokensPage activeMode={radiusMode} tokens={tokens} />
  ),
  elevation: ({ tokens }) => <ElevationPage tokens={tokens} />,
  themes: ({ brandTheme, tokens }) => (
    <ThemesPage activeTheme={brandTheme} tokens={tokens} />
  ),
  "test-lab-v2": () => <TestLabV2Page />,
  "theme-test": () => <ThemeTestPage />,
  "theme-lab": () => <ThemeLabPage />,
  "ai-lab": () => <AiLabPage />,
  typography: ({ tokens }) => <TypographyPage tokens={tokens} />,
  assets: () => <AssetsPage />,
  button: ({ direction, tokens }) => (
    <ButtonComponentPage direction={direction} tokens={tokens} />
  ),
  card: ({ direction, tokens }) => (
    <CardComponentPage direction={direction} tokens={tokens} />
  ),
  carousel: () => <CarouselComponentPage />,
  chart: () => <ChartComponentPage />,
  "area-chart": () => <ChartFamilyPage key="area" family="area" />,
  "line-chart": () => <ChartFamilyPage key="line" family="line" />,
  "bar-chart": () => <ChartFamilyPage key="bar" family="bar" />,
  "composed-chart": () => <ChartFamilyPage key="composed" family="composed" />,
  "radar-chart": () => <ChartFamilyPage key="radar" family="radar" />,
  "pie-chart": () => <ChartFamilyPage key="pie" family="pie" />,
  "radial-chart": () => <ChartFamilyPage key="radial" family="radial" />,
  "sankey-chart": () => <ChartFamilyPage key="sankey" family="sankey" />,
  "chart-blocks": () => <ChartBlocksPage />,
  "chart-components": () => <ChartComponentsPage />,
  "aspect-ratio": () => <AspectRatioComponentPage />,
  "button-group": ({ direction, tokens }) => (
    <ButtonGroupComponentPage direction={direction} tokens={tokens} />
  ),
  "segmented-control": () => <SegmentedControlComponentPage />,
  "agent-input": () => <AgentInputComponentPage />,
  "approval-card": () => <ApprovalCardComponentPage />,
  "inline-citations": () => <InlineCitationsComponentPage />,
  "streaming-text": () => <StreamingTextComponentPage />,
  "task-list": () => <TaskListComponentPage />,
  "thinking-reasoning": () => <ThinkingReasoningComponentPage />,
  "thinking-state": () => <ThinkingStateComponentPage />,
  "shimmer-text": () => <ShimmerTextComponentPage />,
  "rolling-count": () => <RollingCountComponentPage />,
  toggle: ({ direction, tokens }) => (
    <ToggleComponentPage direction={direction} tokens={tokens} />
  ),
  checkbox: ({ tokens }) => <CheckboxComponentPage tokens={tokens} />,
  "radio-group": ({ direction, tokens }) => (
    <RadioGroupComponentPage direction={direction} tokens={tokens} />
  ),
  "radio-card": ({ direction, tokens }) => (
    <RadioCardComponentPage direction={direction} tokens={tokens} />
  ),
  divider: ({ tokens }) => <DividerComponentPage tokens={tokens} />,
  menu: ({ direction, tokens }) => (
    <MenuComponentPage direction={direction} tokens={tokens} />
  ),
  menubar: () => <MenubarComponentPage />,
  command: () => <CommandComponentPage />,
  "context-menu": () => <ContextMenuComponentPage />,
  collapsible: () => <CollapsibleComponentPage />,
  tooltip: ({ direction, tokens }) => (
    <TooltipComponentPage direction={direction} tokens={tokens} />
  ),
  modal: ({ direction, tokens }) => (
    <ModalComponentPage direction={direction} tokens={tokens} />
  ),
  pagination: ({ direction, tokens }) => (
    <PaginationComponentPage direction={direction} tokens={tokens} />
  ),
  popover: ({ direction, tokens }) => (
    <PopoverComponentPage direction={direction} tokens={tokens} />
  ),
  "hover-card": () => <HoverCardComponentPage />,
  toolbar: ({ direction, tokens }) => (
    <ToolbarComponentPage direction={direction} tokens={tokens} />
  ),
  "social-button": ({ direction, tokens }) => (
    <SocialButtonComponentPage direction={direction} tokens={tokens} />
  ),
  input: ({ direction, tokens }) => (
    <InputComponentPage direction={direction} tokens={tokens} />
  ),
  item: () => <ItemComponentPage />,
  "input-group": () => <InputGroupComponentPage />,
  "input-otp": ({ direction, tokens }) => (
    <InputOtpComponentPage direction={direction} tokens={tokens} />
  ),
  kbd: () => <KbdComponentPage />,
  select: ({ direction, tokens }) => (
    <SelectComponentPage direction={direction} tokens={tokens} />
  ),
  "native-select": () => <NativeSelectComponentPage />,
  "navigation-menu": () => <NavigationMenuComponentPage />,
  sheet: () => <SheetComponentPage />,
  sidebar: () => <SidebarComponentPage />,
  "app-header": () => <AppHeaderComponentPage />,
  "scroll-area": () => <ScrollAreaComponentPage />,
  resizable: () => <ResizableComponentPage />,
  skeleton: () => <SkeletonComponentPage />,
  "date-picker": ({ direction, tokens }) => (
    <DatePickerComponentPage direction={direction} tokens={tokens} />
  ),
  field: () => <FieldComponentPage />,
  label: () => <LabelComponentPage />,
  slider: ({ direction, tokens }) => (
    <SliderComponentPage direction={direction} tokens={tokens} />
  ),
  progress: ({ direction, tokens }) => (
    <ProgressComponentPage direction={direction} tokens={tokens} />
  ),
  "progress-slider": ({ direction, tokens }) => (
    <ProgressSliderComponentPage direction={direction} tokens={tokens} />
  ),
  spinner: () => <SpinnerComponentPage />,
  textarea: ({ direction, tokens }) => (
    <TextareaComponentPage direction={direction} tokens={tokens} />
  ),
  toast: () => <ToastComponentPage />,
  badge: ({ tokens }) => <BadgeComponentPage tokens={tokens} />,
  tag: ({ direction, tokens }) => (
    <TagComponentPage direction={direction} tokens={tokens} />
  ),
  tabs: () => <TabsComponentPage />,
  attribute: ({ direction, tokens }) => (
    <AttributeComponentPage direction={direction} tokens={tokens} />
  ),
  accordion: ({ tokens }) => <AccordionComponentPage tokens={tokens} />,
  avatar: ({ tokens }) => <AvatarComponentPage tokens={tokens} />,
  alert: ({ direction, tokens }) => (
    <AlertComponentPage direction={direction} tokens={tokens} />
  ),
  "alert-dialog": () => <AlertDialogComponentPage />,
  autocomplete: ({ direction, tokens }) => (
    <AutocompleteComponentPage direction={direction} tokens={tokens} />
  ),
  backgrounds: () => <BackgroundsPage />,
} satisfies Record<DirectStaticPageId, StaticPageRenderer>

const staticPageRouteMap = new Map(
  staticPageDefinitions
    .filter((definition) => definition.kind !== "new-component")
    .map((definition) => [
      definition.id,
      staticPageRoutes[definition.id],
    ])
)

export function PlaygroundRoute({
  brandTheme,
  direction,
  page,
  radiusMode,
  theme,
  tokens,
}: {
  brandTheme: BrandTheme
  direction: Direction
  page: PlaygroundPage
  radiusMode: RadiusMode
  theme: Theme
  tokens: Record<string, string>
}) {
  if (page === "missing") {
    return (
      <React.Suspense fallback={<RouteLoadingState />}>
        <MissingItemsPage />
      </React.Suspense>
    )
  }

  if (isBackgroundPageId(page)) {
    return (
      <React.Suspense fallback={<RouteLoadingState />}>
        <BackgroundsPage
          activeBackgroundId={getBackgroundIdFromPageId(page)}
        />
      </React.Suspense>
    )
  }

  if (isNewComponentPageId(page)) {
    return (
      <React.Suspense fallback={<RouteLoadingState />}>
        <NewComponentsPage page={page} />
      </React.Suspense>
    )
  }

  const renderPage = staticPageRouteMap.get(page)

  if (!renderPage) {
    return (
      <React.Suspense fallback={<RouteLoadingState />}>
        <OverviewPage />
      </React.Suspense>
    )
  }

  return (
    <React.Suspense fallback={<RouteLoadingState />}>
      {renderPage({
        brandTheme,
        direction,
        radiusMode,
        theme,
        tokens,
      })}
    </React.Suspense>
  )
}

function RouteLoadingState() {
  return (
    <div
      aria-label="Loading playground page"
      className="m-6 h-48 animate-pulse rounded-lg border border-border bg-muted/30"
      role="status"
    />
  )
}
