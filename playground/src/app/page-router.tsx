import * as React from "react"
import type { ReactNode } from "react"

import {
  getBackgroundIdFromPageId,
  isBackgroundPageId,
} from "./backgrounds/manifest"
import {
  newComponentPageDefinitions,
  staticPageDefinitions,
  type NewComponentPageId,
  type StaticPlaygroundPage,
} from "./page-definitions"
import type { PlaygroundPage } from "./navigation"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./types"

type LazyPageModule = Record<string, unknown>

function lazyNamedPage(
  loader: () => Promise<LazyPageModule>,
  exportName: string
) {
  return React.lazy(async () => ({
    default: (await loader())[exportName] as React.ComponentType<
      Record<string, unknown>
    >,
  }))
}

const NewComponentsPage = lazyNamedPage(
  () => import("../new-components-page"),
  "NewComponentsPage"
)
const AssetsPage = lazyNamedPage(() => import("../pages/AssetsPage"), "AssetsPage")
const AccordionComponentPage = lazyNamedPage(() => import("../pages/AccordionPage"), "AccordionPage")
const AlertDialogComponentPage = lazyNamedPage(() => import("../pages/AlertDialogPage"), "AlertDialogPage")
const AlertComponentPage = lazyNamedPage(() => import("../pages/AlertPage"), "AlertPage")
const AspectRatioComponentPage = lazyNamedPage(() => import("../pages/AspectRatioPage"), "AspectRatioPage")
const AutocompleteComponentPage = lazyNamedPage(() => import("../pages/AutocompletePage"), "AutocompletePage")
const AttributeComponentPage = lazyNamedPage(() => import("../pages/AttributePage"), "AttributePage")
const AvatarComponentPage = lazyNamedPage(() => import("../pages/AvatarPage"), "AvatarPage")
const BadgeComponentPage = lazyNamedPage(() => import("../pages/BadgePage"), "BadgePage")
const ButtonComponentPage = lazyNamedPage(() => import("../pages/ButtonPage"), "ButtonPage")
const ButtonGroupComponentPage = lazyNamedPage(() => import("../pages/ButtonGroupPage"), "ButtonGroupPage")
const CardComponentPage = lazyNamedPage(() => import("../pages/CardPage"), "CardPage")
const CarouselComponentPage = lazyNamedPage(() => import("../pages/CarouselPage"), "CarouselPage")
const ChartComponentPage = lazyNamedPage(() => import("../pages/ChartPage"), "ChartPage")
const CheckboxComponentPage = lazyNamedPage(() => import("../pages/CheckboxPage"), "CheckboxPage")
const CollapsibleComponentPage = lazyNamedPage(() => import("../pages/CollapsiblePage"), "CollapsiblePage")
const CommandComponentPage = lazyNamedPage(() => import("../pages/CommandPage"), "CommandPage")
const ContextMenuComponentPage = lazyNamedPage(() => import("../pages/ContextMenuPage"), "ContextMenuPage")
const DatePickerComponentPage = lazyNamedPage(() => import("../pages/DatePickerPage"), "DatePickerPage")
const DividerComponentPage = lazyNamedPage(() => import("../pages/DividerPage"), "DividerPage")
const FieldComponentPage = lazyNamedPage(() => import("../pages/FieldPage"), "FieldPage")
const InputOtpComponentPage = lazyNamedPage(() => import("../pages/InputOtpPage"), "InputOtpPage")
const InputGroupComponentPage = lazyNamedPage(() => import("../pages/InputGroupPage"), "InputGroupPage")
const InputComponentPage = lazyNamedPage(() => import("../pages/InputPage"), "InputPage")
const ItemComponentPage = lazyNamedPage(() => import("../pages/ItemPage"), "ItemPage")
const KbdComponentPage = lazyNamedPage(() => import("../pages/KbdPage"), "KbdPage")
const LabelComponentPage = lazyNamedPage(() => import("../pages/LabelPage"), "LabelPage")
const MenuComponentPage = lazyNamedPage(() => import("../pages/MenuPage"), "MenuPage")
const MenubarComponentPage = lazyNamedPage(() => import("../pages/MenubarPage"), "MenubarPage")
const ModalComponentPage = lazyNamedPage(() => import("../pages/ModalPage"), "ModalPage")
const NativeSelectComponentPage = lazyNamedPage(() => import("../pages/NativeSelectPage"), "NativeSelectPage")
const NavigationMenuComponentPage = lazyNamedPage(() => import("../pages/NavigationMenuPage"), "NavigationMenuPage")
const PaginationComponentPage = lazyNamedPage(() => import("../pages/PaginationPage"), "PaginationPage")
const PopoverComponentPage = lazyNamedPage(() => import("../pages/PopoverPage"), "PopoverPage")
const ProgressComponentPage = lazyNamedPage(() => import("../pages/ProgressPage"), "ProgressPage")
const ProgressSliderComponentPage = lazyNamedPage(() => import("../pages/ProgressSliderPage"), "ProgressSliderPage")
const RadioCardComponentPage = lazyNamedPage(() => import("../pages/RadioCardPage"), "RadioCardPage")
const RadioGroupComponentPage = lazyNamedPage(() => import("../pages/RadioGroupPage"), "RadioGroupPage")
const ResizableComponentPage = lazyNamedPage(() => import("../pages/ResizablePage"), "ResizablePage")
const SelectComponentPage = lazyNamedPage(() => import("../pages/SelectPage"), "SelectPage")
const SheetComponentPage = lazyNamedPage(() => import("../pages/SheetPage"), "SheetPage")
const SidebarComponentPage = lazyNamedPage(() => import("../pages/SidebarPage"), "SidebarPage")
const SkeletonComponentPage = lazyNamedPage(() => import("../pages/SkeletonPage"), "SkeletonPage")
const SliderComponentPage = lazyNamedPage(() => import("../pages/SliderPage"), "SliderPage")
const SocialButtonComponentPage = lazyNamedPage(() => import("../pages/SocialButtonPage"), "SocialButtonPage")
const SpinnerComponentPage = lazyNamedPage(() => import("../pages/SpinnerPage"), "SpinnerPage")
const ScrollAreaComponentPage = lazyNamedPage(() => import("../pages/ScrollAreaPage"), "ScrollAreaPage")
const TagComponentPage = lazyNamedPage(() => import("../pages/TagPage"), "TagPage")
const TabsComponentPage = lazyNamedPage(() => import("../pages/TabsPage"), "TabsPage")
const TextareaComponentPage = lazyNamedPage(() => import("../pages/TextareaPage"), "TextareaPage")
const ToastComponentPage = lazyNamedPage(() => import("../pages/ToastPage"), "ToastPage")
const ToggleComponentPage = lazyNamedPage(() => import("../pages/TogglePage"), "TogglePage")
const ToolbarComponentPage = lazyNamedPage(() => import("../pages/ToolbarPage"), "ToolbarPage")
const TooltipComponentPage = lazyNamedPage(() => import("../pages/TooltipPage"), "TooltipPage")
const HoverCardComponentPage = lazyNamedPage(() => import("../pages/HoverCardPage"), "HoverCardPage")

const BackgroundsPage = lazyNamedPage(() => import("./backgrounds"), "BackgroundsPage")
const MissingItemsPage = lazyNamedPage(() => import("./backgrounds"), "MissingItemsPage")
const ComponentMatrixPage = lazyNamedPage(() => import("./component-matrix"), "ComponentMatrixPage")
const ColorContrastPage = lazyNamedPage(() => import("./color-contrast-page"), "ColorContrastPage")
const ColorsPage = lazyNamedPage(() => import("./token-pages"), "ColorsPage")
const OpacityPage = lazyNamedPage(() => import("./token-pages"), "OpacityPage")
const OverviewPage = lazyNamedPage(() => import("./token-pages"), "OverviewPage")
const RadiusTokensPage = lazyNamedPage(() => import("./token-pages"), "RadiusTokensPage")
const ShadowsPage = lazyNamedPage(() => import("./token-pages"), "ShadowsPage")
const SpacingPage = lazyNamedPage(() => import("./token-pages"), "SpacingPage")
const ThemesPage = lazyNamedPage(() => import("./token-pages"), "ThemesPage")
const TypographyPage = lazyNamedPage(() => import("./token-pages"), "TypographyPage")
const ThemeLabPage = lazyNamedPage(() => import("./theme-lab"), "ThemeLabPage")
const ThemeTestPage = lazyNamedPage(() => import("./theme-test"), "ThemeTestPage")

type RouteContext = {
  brandTheme: BrandTheme
  direction: Direction
  radiusMode: RadiusMode
  theme: Theme
  tokens: Record<string, string>
}

type StaticPageRenderer = (context: RouteContext) => ReactNode

const newComponentPageRoutes = Object.fromEntries(
  newComponentPageDefinitions.map((definition) => [
    definition.id,
    () => <NewComponentsPage page={definition.id} />,
  ])
) as unknown as Record<NewComponentPageId, StaticPageRenderer>

const staticPageRoutes = {
  overview: () => <OverviewPage />,
  "component-matrix": () => <ComponentMatrixPage />,
  colors: ({ theme, tokens }) => <ColorsPage activeMode={theme} tokens={tokens} />,
  "color-contrast": () => <ColorContrastPage />,
  spacing: ({ tokens }) => <SpacingPage tokens={tokens} />,
  opacity: ({ tokens }) => <OpacityPage tokens={tokens} />,
  radius: ({ radiusMode, tokens }) => (
    <RadiusTokensPage activeMode={radiusMode} tokens={tokens} />
  ),
  shadows: ({ tokens }) => <ShadowsPage tokens={tokens} />,
  themes: ({ brandTheme, tokens }) => (
    <ThemesPage activeTheme={brandTheme} tokens={tokens} />
  ),
  "theme-test": () => <ThemeTestPage />,
  "theme-lab": () => <ThemeLabPage />,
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
  "aspect-ratio": () => <AspectRatioComponentPage />,
  "button-group": ({ direction, tokens }) => (
    <ButtonGroupComponentPage direction={direction} tokens={tokens} />
  ),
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
  ...newComponentPageRoutes,
} satisfies Record<StaticPlaygroundPage, StaticPageRenderer>

const staticPageRouteMap = new Map(
  staticPageDefinitions.map((definition) => [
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
