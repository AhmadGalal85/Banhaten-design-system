import type { ReactNode } from "react"

import { NewComponentsPage } from "../new-components-page"
import { AccordionPage as AccordionComponentPage } from "../pages/AccordionPage"
import { AlertDialogPage as AlertDialogComponentPage } from "../pages/AlertDialogPage"
import { AlertPage as AlertComponentPage } from "../pages/AlertPage"
import { AspectRatioPage as AspectRatioComponentPage } from "../pages/AspectRatioPage"
import { AutocompletePage as AutocompleteComponentPage } from "../pages/AutocompletePage"
import { AssetsPage } from "../pages/AssetsPage"
import { AttributePage as AttributeComponentPage } from "../pages/AttributePage"
import { AvatarPage as AvatarComponentPage } from "../pages/AvatarPage"
import { BadgePage as BadgeComponentPage } from "../pages/BadgePage"
import { ButtonPage as ButtonComponentPage } from "../pages/ButtonPage"
import { ButtonGroupPage as ButtonGroupComponentPage } from "../pages/ButtonGroupPage"
import { CardPage as CardComponentPage } from "../pages/CardPage"
import { CarouselPage as CarouselComponentPage } from "../pages/CarouselPage"
import { ChartPage as ChartComponentPage } from "../pages/ChartPage"
import { CheckboxPage as CheckboxComponentPage } from "../pages/CheckboxPage"
import { CollapsiblePage as CollapsibleComponentPage } from "../pages/CollapsiblePage"
import { CommandPage as CommandComponentPage } from "../pages/CommandPage"
import { ContextMenuPage as ContextMenuComponentPage } from "../pages/ContextMenuPage"
import { DatePickerPage as DatePickerComponentPage } from "../pages/DatePickerPage"
import { DividerPage as DividerComponentPage } from "../pages/DividerPage"
import { FieldPage as FieldComponentPage } from "../pages/FieldPage"
import { InputOtpPage as InputOtpComponentPage } from "../pages/InputOtpPage"
import { InputGroupPage as InputGroupComponentPage } from "../pages/InputGroupPage"
import { InputPage as InputComponentPage } from "../pages/InputPage"
import { KbdPage as KbdComponentPage } from "../pages/KbdPage"
import { LabelPage as LabelComponentPage } from "../pages/LabelPage"
import { MenuPage as MenuComponentPage } from "../pages/MenuPage"
import { MenubarPage as MenubarComponentPage } from "../pages/MenubarPage"
import { ModalPage as ModalComponentPage } from "../pages/ModalPage"
import { NativeSelectPage as NativeSelectComponentPage } from "../pages/NativeSelectPage"
import { NavigationMenuPage as NavigationMenuComponentPage } from "../pages/NavigationMenuPage"
import { PaginationPage as PaginationComponentPage } from "../pages/PaginationPage"
import { PopoverPage as PopoverComponentPage } from "../pages/PopoverPage"
import { ProgressPage as ProgressComponentPage } from "../pages/ProgressPage"
import { ProgressSliderPage as ProgressSliderComponentPage } from "../pages/ProgressSliderPage"
import { RadioCardPage as RadioCardComponentPage } from "../pages/RadioCardPage"
import { RadioGroupPage as RadioGroupComponentPage } from "../pages/RadioGroupPage"
import { ResizablePage as ResizableComponentPage } from "../pages/ResizablePage"
import { SelectPage as SelectComponentPage } from "../pages/SelectPage"
import { SheetPage as SheetComponentPage } from "../pages/SheetPage"
import { SidebarPage as SidebarComponentPage } from "../pages/SidebarPage"
import { SkeletonPage as SkeletonComponentPage } from "../pages/SkeletonPage"
import { SliderPage as SliderComponentPage } from "../pages/SliderPage"
import { SocialButtonPage as SocialButtonComponentPage } from "../pages/SocialButtonPage"
import { SpinnerPage as SpinnerComponentPage } from "../pages/SpinnerPage"
import { ScrollAreaPage as ScrollAreaComponentPage } from "../pages/ScrollAreaPage"
import { TagPage as TagComponentPage } from "../pages/TagPage"
import { TabsPage as TabsComponentPage } from "../pages/TabsPage"
import { TextareaPage as TextareaComponentPage } from "../pages/TextareaPage"
import { ToastPage as ToastComponentPage } from "../pages/ToastPage"
import { TogglePage as ToggleComponentPage } from "../pages/TogglePage"
import { ToolbarPage as ToolbarComponentPage } from "../pages/ToolbarPage"
import { TooltipPage as TooltipComponentPage } from "../pages/TooltipPage"
import { HoverCardPage as HoverCardComponentPage } from "../pages/HoverCardPage"
import {
  getBackgroundIdFromPageId,
  isBackgroundPageId,
} from "./backgrounds/manifest"
import { BackgroundsPage, MissingItemsPage } from "./backgrounds"
import { ComponentMatrixPage } from "./component-matrix"
import {
  newComponentPageDefinitions,
  staticPageDefinitions,
  type NewComponentPageId,
  type StaticPlaygroundPage,
} from "./page-definitions"
import {
  ColorsPage,
  OpacityPage,
  OverviewPage,
  RadiusTokensPage,
  ShadowsPage,
  SpacingPage,
  ThemesPage,
  TypographyPage,
} from "./token-pages"
import { ThemeLabPage } from "./theme-lab"
import { ThemeTestPage } from "./theme-test"
import type { PlaygroundPage } from "./navigation"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./types"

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
  if (page === "missing") return <MissingItemsPage />

  if (isBackgroundPageId(page)) {
    return <BackgroundsPage activeBackgroundId={getBackgroundIdFromPageId(page)} />
  }

  const renderPage = staticPageRouteMap.get(page)

  if (!renderPage) return <OverviewPage />

  return (
    <>
      {renderPage({
        brandTheme,
        direction,
        radiusMode,
        theme,
        tokens,
      })}
    </>
  )
}
