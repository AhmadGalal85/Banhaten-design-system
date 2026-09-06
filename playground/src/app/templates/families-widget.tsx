import type { TemplateDefinition } from "./catalog"
import { FunnelWidget, RevenueWidget } from "./widgets/analytics"
import { ExchangeWidget, TransactionsWidget } from "./widgets/finance"
import { ServerWidget, TaskWidget } from "./widgets/operations"
import { FocusWidget, SavingsWidget } from "./widgets/personal"
import { AgendaWidget, StorageWidget } from "./widgets/workspace"
import { HappinessWidget, LearningWidget } from "./widgets/growth"
import { ActionCenterWidget, MessagesWidget } from "./widgets/business-work"
import { BusinessRevenueWidget, BusinessSummaryWidget } from "./widgets/business-insights"
import { TodaysJobsWidget } from "./widgets/todays-jobs"
import { FlightWidget, WeatherWidget, QuickNoteWidget, MoodBoardWidget, UpNextWidget } from "./widgets/everyday"
import { MusicWidget } from "./widgets/music"
import "./widgets/widgets.css"
import "./widgets/collection.css"
import "./widgets/business.css"

const widgets = {
  "personal-music-widget": MusicWidget,
  "coastal-weather-widget": WeatherWidget,
  "flight-itinerary-widget": FlightWidget,
  "quick-note-widget": QuickNoteWidget,
  "mood-board-widget": MoodBoardWidget,
  "up-next-widget": UpNextWidget,
  "todays-jobs-widget": TodaysJobsWidget,
  "action-center-widget": ActionCenterWidget,
  "new-messages-widget": MessagesWidget,
  "service-revenue-widget": BusinessRevenueWidget,
  "business-summary-widget": BusinessSummaryWidget,
  "focus-session-widget": FocusWidget,
  "weekly-agenda-widget": AgendaWidget,
  "savings-goal-widget": SavingsWidget,
  "workspace-storage-widget": StorageWidget,
  "learning-progress-widget": LearningWidget,
  "customer-happiness-widget": HappinessWidget,
  "metric-comparison-widget": RevenueWidget,
  "conversion-funnel-widget": FunnelWidget,
  "task-progress-widget": TaskWidget,
  "exchange-rate-widget": ExchangeWidget,
  "server-status-widget": ServerWidget,
  "recent-transactions-widget": TransactionsWidget,
}

export function WidgetFamily({ template }: { template: TemplateDefinition }) {
  const Widget = widgets[template.id as keyof typeof widgets]
  if (!Widget) return null
  return <div className="bh-template-widget-stage"><Widget key={template.id} /></div>
}
