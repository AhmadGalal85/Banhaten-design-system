import { NewComponentsPage, type NewComponentPageId } from "../new-components-page"
import { BackgroundsPage, MissingItemsPage } from "./backgrounds"
import { ComponentMatrixPage } from "./component-matrix"
import {
  getBackgroundIdFromPageId,
  isBackgroundPageId,
} from "./backgrounds/registry"
import { AccordionPage as AccordionComponentPage } from "../pages/AccordionPage"
import { AlertPage as AlertComponentPage } from "../pages/AlertPage"
import { AssetsPage } from "../pages/AssetsPage"
import { AttributePage as AttributeComponentPage } from "../pages/AttributePage"
import { AvatarPage as AvatarComponentPage } from "../pages/AvatarPage"
import { BadgePage as BadgeComponentPage } from "../pages/BadgePage"
import { ButtonPage as ButtonComponentPage } from "../pages/ButtonPage"
import { ButtonGroupPage as ButtonGroupComponentPage } from "../pages/ButtonGroupPage"
import { CardPage as CardComponentPage } from "../pages/CardPage"
import { CheckboxPage as CheckboxComponentPage } from "../pages/CheckboxPage"
import { DatePickerPage as DatePickerComponentPage } from "../pages/DatePickerPage"
import { DividerPage as DividerComponentPage } from "../pages/DividerPage"
import { InputPage as InputComponentPage } from "../pages/InputPage"
import { MenuPage as MenuComponentPage } from "../pages/MenuPage"
import { ModalPage as ModalComponentPage } from "../pages/ModalPage"
import { PaginationPage as PaginationComponentPage } from "../pages/PaginationPage"
import { ProgressPage as ProgressComponentPage } from "../pages/ProgressPage"
import { ProgressSliderPage as ProgressSliderComponentPage } from "../pages/ProgressSliderPage"
import { RadioCardPage as RadioCardComponentPage } from "../pages/RadioCardPage"
import { RadioGroupPage as RadioGroupComponentPage } from "../pages/RadioGroupPage"
import { SelectPage as SelectComponentPage } from "../pages/SelectPage"
import { SliderPage as SliderComponentPage } from "../pages/SliderPage"
import { SocialButtonPage as SocialButtonComponentPage } from "../pages/SocialButtonPage"
import { SpinnerPage as SpinnerComponentPage } from "../pages/SpinnerPage"
import { TagPage as TagComponentPage } from "../pages/TagPage"
import { TextareaPage as TextareaComponentPage } from "../pages/TextareaPage"
import { TooltipPage as TooltipComponentPage } from "../pages/TooltipPage"
import { TogglePage as ToggleComponentPage } from "../pages/TogglePage"
import { ToolbarPage as ToolbarComponentPage } from "../pages/ToolbarPage"
import {
  ColorsPage,
  OpacityPage,
  OverviewPage,
  RadiusTokensPage,
  SpacingPage,
  ThemesPage,
  TypographyPage,
} from "./token-pages"
import { ThemeTestPage } from "./theme-test"
import { ThemeLabPage } from "./theme-lab"
import { newComponentPageIds, type PlaygroundPage } from "./navigation"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./types"
import { VisualAuditPage } from "./visual-audit"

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
  if (page === "overview") return <OverviewPage />
  if (page === "component-matrix") return <ComponentMatrixPage />
  if (page === "colors") return <ColorsPage activeMode={theme} tokens={tokens} />
  if (page === "spacing") return <SpacingPage tokens={tokens} />
  if (page === "opacity") return <OpacityPage tokens={tokens} />
  if (page === "radius") {
    return <RadiusTokensPage activeMode={radiusMode} tokens={tokens} />
  }
  if (page === "themes") return <ThemesPage activeTheme={brandTheme} tokens={tokens} />
  if (page === "theme-test") return <ThemeTestPage />
  if (page === "theme-lab") return <ThemeLabPage />
  if (page === "typography") return <TypographyPage tokens={tokens} />
  if (page === "assets") return <AssetsPage />
  if (page === "button") return <ButtonComponentPage direction={direction} tokens={tokens} />
  if (page === "card") return <CardComponentPage direction={direction} tokens={tokens} />
  if (page === "social-button") {
    return <SocialButtonComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "input") return <InputComponentPage direction={direction} tokens={tokens} />
  if (page === "select") return <SelectComponentPage direction={direction} tokens={tokens} />
  if (page === "date-picker") {
    return <DatePickerComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "slider") return <SliderComponentPage direction={direction} tokens={tokens} />
  if (page === "progress") {
    return <ProgressComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "progress-slider") {
    return <ProgressSliderComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "spinner") return <SpinnerComponentPage />
  if (page === "textarea") {
    return <TextareaComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "button-group") {
    return <ButtonGroupComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "toggle") return <ToggleComponentPage direction={direction} tokens={tokens} />
  if (page === "checkbox") return <CheckboxComponentPage tokens={tokens} />
  if (page === "radio-card") {
    return <RadioCardComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "radio-group") {
    return <RadioGroupComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "divider") return <DividerComponentPage tokens={tokens} />
  if (page === "menu") return <MenuComponentPage direction={direction} tokens={tokens} />
  if (page === "tooltip") {
    return <TooltipComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "modal") {
    return <ModalComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "pagination") {
    return <PaginationComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "toolbar") {
    return <ToolbarComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "badge") return <BadgeComponentPage tokens={tokens} />
  if (page === "tag") return <TagComponentPage direction={direction} tokens={tokens} />
  if (page === "attribute") {
    return <AttributeComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "accordion") return <AccordionComponentPage tokens={tokens} />
  if (page === "avatar") return <AvatarComponentPage tokens={tokens} />
  if (page === "alert") return <AlertComponentPage direction={direction} tokens={tokens} />
  if (newComponentPageIds.has(page)) {
    return <NewComponentsPage page={page as NewComponentPageId} />
  }
  if (page === "audit") {
    return (
      <VisualAuditPage
        brandTheme={brandTheme}
        direction={direction}
        radiusMode={radiusMode}
        theme={theme}
        tokens={tokens}
      />
    )
  }
  if (page === "backgrounds") return <BackgroundsPage />
  if (page === "missing") return <MissingItemsPage />
  if (isBackgroundPageId(page)) {
    return <BackgroundsPage activeBackgroundId={getBackgroundIdFromPageId(page)} />
  }

  return <OverviewPage />
}
