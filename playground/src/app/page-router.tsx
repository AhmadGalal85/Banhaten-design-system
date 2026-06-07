import { NewComponentsPage, type NewComponentPageId } from "../new-components-page"
import { BackgroundsPage, MissingItemsPage } from "./backgrounds"
import { AccordionPage as AccordionComponentPage } from "../pages/AccordionPage"
import { AvatarPage as AvatarComponentPage } from "../pages/AvatarPage"
import { BadgePage as BadgeComponentPage } from "../pages/BadgePage"
import { ButtonPage as ButtonComponentPage } from "../pages/ButtonPage"
import { ButtonGroupPage as ButtonGroupComponentPage } from "../pages/ButtonGroupPage"
import { CheckboxPage as CheckboxComponentPage } from "../pages/CheckboxPage"
import { DividerPage as DividerComponentPage } from "../pages/DividerPage"
import { InputPage as InputComponentPage } from "../pages/InputPage"
import { MenuPage as MenuComponentPage } from "../pages/MenuPage"
import { PaginationPage as PaginationComponentPage } from "../pages/PaginationPage"
import { RadioCardPage as RadioCardComponentPage } from "../pages/RadioCardPage"
import { SelectPage as SelectComponentPage } from "../pages/SelectPage"
import { SocialButtonPage as SocialButtonComponentPage } from "../pages/SocialButtonPage"
import { TagPage as TagComponentPage } from "../pages/TagPage"
import { TextareaPage as TextareaComponentPage } from "../pages/TextareaPage"
import {
  ColorsPage,
  OpacityPage,
  OverviewPage,
  RadiusTokensPage,
  SpacingPage,
  ThemesPage,
  TypographyPage,
} from "./token-pages"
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
  if (page === "colors") return <ColorsPage activeMode={theme} tokens={tokens} />
  if (page === "spacing") return <SpacingPage tokens={tokens} />
  if (page === "opacity") return <OpacityPage tokens={tokens} />
  if (page === "radius") {
    return <RadiusTokensPage activeMode={radiusMode} tokens={tokens} />
  }
  if (page === "themes") return <ThemesPage activeTheme={brandTheme} tokens={tokens} />
  if (page === "typography") return <TypographyPage tokens={tokens} />
  if (page === "button") return <ButtonComponentPage direction={direction} tokens={tokens} />
  if (page === "social-button") {
    return <SocialButtonComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "input") return <InputComponentPage direction={direction} tokens={tokens} />
  if (page === "select") return <SelectComponentPage direction={direction} tokens={tokens} />
  if (page === "textarea") {
    return <TextareaComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "button-group") {
    return <ButtonGroupComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "checkbox") return <CheckboxComponentPage tokens={tokens} />
  if (page === "radio-card") {
    return <RadioCardComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "divider") return <DividerComponentPage tokens={tokens} />
  if (page === "menu") return <MenuComponentPage direction={direction} tokens={tokens} />
  if (page === "pagination") {
    return <PaginationComponentPage direction={direction} tokens={tokens} />
  }
  if (page === "badge") return <BadgeComponentPage tokens={tokens} />
  if (page === "tag") return <TagComponentPage direction={direction} tokens={tokens} />
  if (page === "accordion") return <AccordionComponentPage tokens={tokens} />
  if (page === "avatar") return <AvatarComponentPage tokens={tokens} />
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
  if (page === "background-ai-growth-marketing") {
    return <BackgroundsPage activeBackgroundId="ai-growth-marketing" />
  }
  if (page === "background-crm-intelligence") {
    return <BackgroundsPage activeBackgroundId="crm-intelligence" />
  }
  if (page === "background-mcp-settings") {
    return <BackgroundsPage activeBackgroundId="mcp-settings" />
  }
  if (page === "background-model-overview") {
    return <BackgroundsPage activeBackgroundId="model-overview" />
  }
  if (page === "background-email-compose") {
    return <BackgroundsPage activeBackgroundId="email-compose" />
  }
  if (page === "background-investor-profile") {
    return <BackgroundsPage activeBackgroundId="investor-profile" />
  }
  if (page === "background-profile-menu") {
    return <BackgroundsPage activeBackgroundId="profile-menu" />
  }
  if (page === "background-refund-simulation") {
    return <BackgroundsPage activeBackgroundId="refund-simulation" />
  }
  if (page === "background-dashboard-filter") {
    return <BackgroundsPage activeBackgroundId="dashboard-filter" />
  }
  if (page === "background-school-assignments") {
    return <BackgroundsPage activeBackgroundId="school-assignments" />
  }
  if (page === "background-audit-log") {
    return <BackgroundsPage activeBackgroundId="audit-log" />
  }
  if (page === "background-order-shipment-timeline") {
    return <BackgroundsPage activeBackgroundId="order-shipment-timeline" />
  }
  if (page === "background-data-source-browser") {
    return <BackgroundsPage activeBackgroundId="data-source-browser" />
  }

  return <OverviewPage />
}
