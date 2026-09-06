import type { TemplateDefinition } from "./catalog"
import {
  AuthenticationFamily,
  CommerceFamily,
  DashboardFamily,
  DataFamily,
  FinanceFamily,
} from "./families-primary"
import {
  CollaborationFamily,
  MarketingFamily,
  OperationsFamily,
  SettingsFamily,
} from "./families-secondary"
import { WidgetFamily } from "./families-widget"
import { TemplateCanvasFrame } from "./template-parts"

export function TemplateCanvas({
  expanded = false,
  showHeader = true,
  template,
}: {
  expanded?: boolean
  showHeader?: boolean
  template: TemplateDefinition
}) {
  return (
    <TemplateCanvasFrame expanded={expanded} showHeader={showHeader} template={template}>
      <TemplateFamily template={template} />
    </TemplateCanvasFrame>
  )
}

function TemplateFamily({ template }: { template: TemplateDefinition }) {
  if (template.layout === "authentication") {
    return <AuthenticationFamily template={template} />
  }

  if (template.layout === "dashboard") {
    return <DashboardFamily template={template} />
  }

  if (template.layout === "finance") {
    return <FinanceFamily template={template} />
  }

  if (template.layout === "commerce") {
    return <CommerceFamily template={template} />
  }

  if (template.layout === "data") {
    return <DataFamily template={template} />
  }

  if (template.layout === "collaboration") {
    return <CollaborationFamily template={template} />
  }

  if (template.layout === "operations") {
    return <OperationsFamily template={template} />
  }

  if (template.layout === "settings") {
    return <SettingsFamily template={template} />
  }

  if (template.layout === "marketing") {
    return <MarketingFamily template={template} />
  }

  return <WidgetFamily template={template} />
}
