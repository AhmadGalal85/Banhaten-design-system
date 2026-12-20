import * as React from "react"
import type { ReactNode } from "react"

import {
  isNewComponentPageId,
  staticPageDefinitions,
  type NewComponentPageId,
  type StaticPlaygroundPage,
} from "./page-definitions"
import { getPageFromHash, type PlaygroundPage } from "./navigation"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./types"

const NewComponentsPage = lazyPage(() => import("../new-components-page"), (module) => module.default)
const IconsFoundationPage = lazyPage(() => import("./icons-page"), (module) => module.IconsPage)
const AssetsPage = lazyPage(() => import("../pages/AssetsPage"), (module) => module.AssetsPage)
const AccordionComponentPage = lazyPage(() => import("../pages/AccordionPage"), (module) => module.AccordionPage)
const AlertDialogComponentPage = lazyPage(() => import("../pages/AlertDialogPage"), (module) => module.AlertDialogPage)
const AlertComponentPage = lazyPage(() => import("../pages/AlertPage"), (module) => module.AlertPage)
const AspectRatioComponentPage = lazyPage(() => import("../pages/AspectRatioPage"), (module) => module.AspectRatioPage)
const AutocompleteComponentPage = lazyPage(() => import("../pages/AutocompletePage"), (module) => module.AutocompletePage)
const AttributeComponentPage = lazyPage(() => import("../pages/AttributePage"), (module) => module.AttributePage)
const AvatarComponentPage = lazyPage(() => import("../pages/AvatarPage"), (module) => module.AvatarPage)
const BadgeComponentPage = lazyPage(() => import("../pages/BadgePage"), (module) => module.BadgePage)
const CompanyLogoComponentPage = lazyPage(() => import("../pages/CompanyLogoPage"), (module) => module.CompanyLogoPage)
const FeaturedIconComponentPage = lazyPage(() => import("../pages/FeaturedIconPage"), (module) => module.FeaturedIconPage)
const PaymentIconComponentPage = lazyPage(() => import("../pages/PaymentIconPage"), (module) => module.PaymentIconPage)
const StatusDotComponentPage = lazyPage(() => import("../pages/StatusDotPage"), (module) => module.StatusDotPage)
const SparklineComponentPage = lazyPage(() => import("../pages/SparklinePage"), (module) => module.SparklinePage)
const ButtonComponentPage = lazyPage(() => import("../pages/ButtonPage"), (module) => module.ButtonPage)
const ButtonGroupComponentPage = lazyPage(() => import("../pages/ButtonGroupPage"), (module) => module.ButtonGroupPage)
const AppHeaderComponentPage = lazyPage(() => import("../pages/AppHeaderPage"), (module) => module.AppHeaderPage)
const SegmentedControlComponentPage = lazyPage(() => import("../pages/SegmentedControlPage"), (module) => module.SegmentedControlPage)
const CardComponentPage = lazyPage(() => import("../pages/CardPage"), (module) => module.CardPage)
const ChatBubbleComponentPage = lazyPage(() => import("../pages/ChatBubblePage"), (module) => module.ChatBubblePage)
const CarouselComponentPage = lazyPage(() => import("../pages/CarouselPage"), (module) => module.CarouselPage)
const ChartComponentPage = lazyPage(() => import("../pages/ChartPage"), (module) => module.ChartPage)
const ChartFamilyPage = lazyPage(() => import("../pages/ChartPage"), (module) => module.ChartFamilyPage)
const ChartBlocksPage = lazyPage(() => import("../pages/ChartPage"), (module) => module.ChartBlocksPage)
const ChartComponentsPage = lazyPage(() => import("../pages/ChartPage"), (module) => module.ChartComponentsPage)
const CheckboxComponentPage = lazyPage(() => import("../pages/CheckboxPage"), (module) => module.CheckboxPage)
const CollapsibleComponentPage = lazyPage(() => import("../pages/CollapsiblePage"), (module) => module.CollapsiblePage)
const CommandComponentPage = lazyPage(() => import("../pages/CommandPage"), (module) => module.CommandPage)
const ConfettiComponentPage = lazyPage(() => import("../pages/ConfettiPage"), (module) => module.ConfettiPage)
const SoundsComponentPage = lazyPage(() => import("../pages/SoundsPage"), (module) => module.SoundsPage)
const ContextMenuComponentPage = lazyPage(() => import("../pages/ContextMenuPage"), (module) => module.ContextMenuPage)
const DatePickerComponentPage = lazyPage(() => import("../pages/DatePickerPage"), (module) => module.DatePickerPage)
const DividerComponentPage = lazyPage(() => import("../pages/DividerPage"), (module) => module.DividerPage)
const FieldComponentPage = lazyPage(() => import("../pages/FieldPage"), (module) => module.FieldPage)
const InputOtpComponentPage = lazyPage(() => import("../pages/InputOtpPage"), (module) => module.InputOtpPage)
const InputGroupComponentPage = lazyPage(() => import("../pages/InputGroupPage"), (module) => module.InputGroupPage)
const InputComponentPage = lazyPage(() => import("../pages/InputPage"), (module) => module.InputPage)
const ItemComponentPage = lazyPage(() => import("../pages/ItemPage"), (module) => module.ItemPage)
const KbdComponentPage = lazyPage(() => import("../pages/KbdPage"), (module) => module.KbdPage)
const LabelComponentPage = lazyPage(() => import("../pages/LabelPage"), (module) => module.LabelPage)
const MenuComponentPage = lazyPage(() => import("../pages/MenuPage"), (module) => module.MenuPage)
const MenubarComponentPage = lazyPage(() => import("../pages/MenubarPage"), (module) => module.MenubarPage)
const ModalComponentPage = lazyPage(() => import("../pages/ModalPage"), (module) => module.ModalPage)
const NativeSelectComponentPage = lazyPage(() => import("../pages/NativeSelectPage"), (module) => module.NativeSelectPage)
const NavigationMenuComponentPage = lazyPage(() => import("../pages/NavigationMenuPage"), (module) => module.NavigationMenuPage)
const PaginationComponentPage = lazyPage(() => import("../pages/PaginationPage"), (module) => module.PaginationPage)
const PopoverComponentPage = lazyPage(() => import("../pages/PopoverPage"), (module) => module.PopoverPage)
const ProgressComponentPage = lazyPage(() => import("../pages/ProgressPage"), (module) => module.ProgressPage)
const ProgressSliderComponentPage = lazyPage(() => import("../pages/ProgressSliderPage"), (module) => module.ProgressSliderPage)
const RadioCardComponentPage = lazyPage(() => import("../pages/RadioCardPage"), (module) => module.RadioCardPage)
const RadioGroupComponentPage = lazyPage(() => import("../pages/RadioGroupPage"), (module) => module.RadioGroupPage)
const ResizableComponentPage = lazyPage(() => import("../pages/ResizablePage"), (module) => module.ResizablePage)
const SelectComponentPage = lazyPage(() => import("../pages/SelectPage"), (module) => module.SelectPage)
const SheetComponentPage = lazyPage(() => import("../pages/SheetPage"), (module) => module.SheetPage)
const SlideoutComponentPage = lazyPage(() => import("../pages/SlideoutPage"), (module) => module.SlideoutPage)
const SidebarComponentPage = lazyPage(() => import("../pages/SidebarPage"), (module) => module.SidebarPage)
const SkeletonComponentPage = lazyPage(() => import("../pages/SkeletonPage"), (module) => module.SkeletonPage)
const SliderComponentPage = lazyPage(() => import("../pages/SliderPage"), (module) => module.SliderPage)
const SocialButtonComponentPage = lazyPage(() => import("../pages/SocialButtonPage"), (module) => module.SocialButtonPage)
const SpinnerComponentPage = lazyPage(() => import("../pages/SpinnerPage"), (module) => module.SpinnerPage)
const ScrollAreaComponentPage = lazyPage(() => import("../pages/ScrollAreaPage"), (module) => module.ScrollAreaPage)
const TagComponentPage = lazyPage(() => import("../pages/TagPage"), (module) => module.TagPage)
const TabsComponentPage = lazyPage(() => import("../pages/TabsPage"), (module) => module.TabsPage)
const TextareaComponentPage = lazyPage(() => import("../pages/TextareaPage"), (module) => module.TextareaPage)
const ToastComponentPage = lazyPage(() => import("../pages/ToastPage"), (module) => module.ToastPage)
const ToggleComponentPage = lazyPage(() => import("../pages/TogglePage"), (module) => module.TogglePage)
const ToolbarComponentPage = lazyPage(() => import("../pages/ToolbarPage"), (module) => module.ToolbarPage)
const TooltipComponentPage = lazyPage(() => import("../pages/TooltipPage"), (module) => module.TooltipPage)
const HoverCardComponentPage = lazyPage(() => import("../pages/HoverCardPage"), (module) => module.HoverCardPage)
const AgentInputComponentPage = lazyPage(() => import("../pages/AgentInputPage"), (module) => module.AgentInputPage)
const ApprovalCardComponentPage = lazyPage(() => import("../pages/ApprovalCardPage"), (module) => module.ApprovalCardPage)
const InlineCitationsComponentPage = lazyPage(() => import("../pages/InlineCitationsPage"), (module) => module.InlineCitationsPage)
const StreamingTextComponentPage = lazyPage(() => import("../pages/StreamingTextPage"), (module) => module.StreamingTextPage)
const TaskListComponentPage = lazyPage(() => import("../pages/TaskListPage"), (module) => module.TaskListPage)
const ContextMeterComponentPage = lazyPage(() => import("../pages/ContextMeterPage"), (module) => module.ContextMeterPage)
const ContextWindowComponentPage = lazyPage(() => import("../pages/ContextWindowPage"), (module) => module.ContextWindowPage)
const ModelSelectorComponentPage = lazyPage(() => import("../pages/ModelSelectorPage"), (module) => module.ModelSelectorPage)
const ToolButtonComponentPage = lazyPage(() => import("../pages/ToolButtonPage"), (module) => module.ToolButtonPage)
const UsageCardComponentPage = lazyPage(() => import("../pages/UsageCardPage"), (module) => module.UsageCardPage)
const ThinkingReasoningComponentPage = lazyPage(() => import("../pages/ThinkingReasoningPage"), (module) => module.ThinkingReasoningPage)
const ThinkingStateComponentPage = lazyPage(() => import("../pages/ThinkingStatePage"), (module) => module.ThinkingStatePage)
const ShimmerTextComponentPage = lazyPage(() => import("../pages/ShimmerTextPage"), (module) => module.ShimmerTextPage)
const RollingCountComponentPage = lazyPage(() => import("../pages/RollingCountPage"), (module) => module.RollingCountPage)

const ComponentMatrixPage = lazyPage(() => import("./component-matrix"), (module) => module.ComponentMatrixPage)
const ColorsPage = lazyPage(() => import("./colors-page"), (module) => module.ColorsPage)
const OpacityPage = lazyPage(() => import("./foundation-pages"), (module) => module.OpacityPage)
const ChangelogPage = lazyPage(() => import("./changelog-page"), (module) => module.ChangelogPage)
const OverviewPage = lazyPage(() => import("./token-pages"), (module) => module.OverviewPage)
const InstallationPage = lazyPage(() => import("./installation-page"), (module) => module.InstallationPage)
const RadiusTokensPage = lazyPage(() => import("./foundation-pages"), (module) => module.RadiusTokensPage)
const ElevationPage = lazyPage(() => import("./foundation-pages"), (module) => module.ElevationPage)
const LayoutPage = lazyPage(() => import("./layout-page"), (module) => module.LayoutPage)
const SpacingPage = lazyPage(() => import("./foundation-pages"), (module) => module.SpacingPage)
const ThemesPage = lazyPage(() => import("./foundation-pages"), (module) => module.ThemesPage)
const TypographyPage = lazyPage(() => import("./foundation-pages"), (module) => module.TypographyPage)
const AiLabPage = lazyPage(() => import("../pages/ai-lab"), (module) => module.AiLabPage)
const ThemeLabPage = lazyPage(() => import("./theme-lab"), (module) => module.ThemeLabPage)
const TestLabV2Page = lazyPage(() => import("./test-lab-v2"), (module) => module.TestLabV2Page)
const ExamplesPage = lazyPage(() => import("./examples"), (module) => module.ExamplesPage)
const ShowcasePage = lazyPage(() => import("./showcase-page"), (module) => module.ShowcasePage)
const ExplorationsPage = lazyPage(() => import("./explorations-page"), (module) => module.ExplorationsPage)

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
  installation: ({ direction }) => <InstallationPage direction={direction} />,
  changelog: () => <ChangelogPage />,
  examples: () => <ExamplesPage />,
  showcase: () => <ShowcasePage />,
  explorations: () => <ExplorationsPage />,
  "component-matrix": () => <ComponentMatrixPage />,
  colors: ({ theme, tokens }) => <ColorsPage activeMode={theme} tokens={tokens} />,
  spacing: () => <SpacingPage />,
  layout: () => <LayoutPage />,
  opacity: () => <OpacityPage />,
  radius: ({ radiusMode }) => (
    <RadiusTokensPage activeMode={radiusMode} />
  ),
  elevation: ({ tokens }) => <ElevationPage tokens={tokens} />,
  themes: ({ brandTheme }) => (
    <ThemesPage activeTheme={brandTheme} />
  ),
  "test-lab-v2": () => <TestLabV2Page />,
  "theme-lab": () => <ThemeLabPage />,
  "ai-lab": () => <AiLabPage />,
  typography: () => <TypographyPage />,
  assets: () => <AssetsPage />,
  icons: () => <IconsFoundationPage />,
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
  "chat-bubble": () => <ChatBubbleComponentPage />,
  "inline-citations": () => <InlineCitationsComponentPage />,
  "streaming-text": () => <StreamingTextComponentPage />,
  "task-list": () => <TaskListComponentPage />,
  "context-meter": () => <ContextMeterComponentPage />,
  "context-window": () => <ContextWindowComponentPage />,
  "model-selector": () => <ModelSelectorComponentPage />,
  "tool-button": () => <ToolButtonComponentPage />,
  "usage-card": () => <UsageCardComponentPage />,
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
  confetti: () => <ConfettiComponentPage />,
  sounds: () => <SoundsComponentPage />,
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
  slideout: () => <SlideoutComponentPage />,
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
  toast: ({ direction }) => <ToastComponentPage direction={direction} />,
  badge: ({ tokens }) => <BadgeComponentPage tokens={tokens} />,
  "company-logo": () => <CompanyLogoComponentPage />,
  "featured-icon": () => <FeaturedIconComponentPage />,
  "payment-icon": () => <PaymentIconComponentPage />,
  "status-dot": () => <StatusDotComponentPage />,
  sparkline: () => <SparklineComponentPage />,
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

/**
 * Loads a page's code as soon as the reader points at or focuses a link to it,
 * so the page is usually ready by the time the click lands.
 */
export function usePreloadLinkedPages() {
  React.useEffect(() => {
    const onIntent = (event: Event) => {
      if (!(event.target instanceof Element)) return
      const href = event.target.closest("a[href^='#']")?.getAttribute("href")
      if (href && href.length > 1) preloadPlaygroundPage(getPageFromHash(href))
    }

    document.addEventListener("pointerover", onIntent, { passive: true })
    document.addEventListener("focusin", onIntent)
    return () => {
      document.removeEventListener("pointerover", onIntent)
      document.removeEventListener("focusin", onIntent)
    }
  }, [])
}

export function preloadPlaygroundPage(page: PlaygroundPage) {
  const component = isNewComponentPageId(page)
    ? NewComponentsPage
    : getRouteComponent(staticPageRouteMap.get(page))
  component?.preload().catch(() => {
    // A failed preload is retried when the page renders, which shows the error.
  })
}

const preloadProps: RouteContext = {
  brandTheme: "blue",
  direction: "ltr",
  radiusMode: "default",
  theme: "light",
  tokens: {},
}

function getRouteComponent(renderPage: StaticPageRenderer | undefined) {
  // Each route renders its lazy page component at the top, so its element type
  // tells which code to load without keeping a second page-to-module table.
  const element = renderPage?.(preloadProps)
  if (!React.isValidElement(element)) return undefined
  const type = element.type as Partial<PreloadablePage>
  return typeof type.preload === "function" ? (type as PreloadablePage) : undefined
}

type PreloadablePage = { preload: () => Promise<unknown> }

function lazyPage<Module, Component extends React.ComponentType<any>>(
  load: () => Promise<Module>,
  pick: (module: Module) => Component
) {
  let pending: Promise<Module> | undefined
  const preload = () => {
    pending ??= load().catch((error: unknown) => {
      pending = undefined
      throw error
    })
    return pending
  }
  return Object.assign(
    React.lazy(async () => ({ default: pick(await preload()) })),
    { preload }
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
