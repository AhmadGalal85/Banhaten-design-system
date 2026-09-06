import * as React from "react"

import { getTemplateById, type TemplateKind } from "./catalog"
import { TemplateDetailPage } from "./template-detail"
import { TemplateDirectory } from "./template-directory"
import { getTemplateIdFromHash } from "./template-route"
import { TemplateSpacingInspector } from "./spacing-inspector"
import "./templates.css"
import "./template-browser.css"

export function TemplatesPage({ kind = "page" }: { kind?: TemplateKind }) {
  const [templateId, setTemplateId] = React.useState<string | null>(() =>
    getTemplateIdFromHash(window.location.hash)
  )

  React.useEffect(() => {
    const syncRoute = () => setTemplateId(getTemplateIdFromHash(window.location.hash))

    window.addEventListener("hashchange", syncRoute)
    return () => window.removeEventListener("hashchange", syncRoute)
  }, [])

  const activeTemplate = templateId ? getTemplateById(templateId) : undefined

  React.useLayoutEffect(() => {
    window.scrollTo({ left: 0, top: 0 })
  }, [activeTemplate?.id, kind])

  React.useEffect(() => {
    document.title = activeTemplate
      ? `${activeTemplate.title} – Templates – Banhaten design system`
      : `${kind === "page" ? "Pages" : kind === "flow" ? "Flows" : "Widgets"} – Templates – Banhaten design system`
  }, [activeTemplate, kind])

  return <TemplateSpacingInspector key={activeTemplate?.id ?? kind}>{activeTemplate ? (
    <TemplateDetailPage template={activeTemplate} />
  ) : (
    <TemplateDirectory key={kind} kind={kind} />
  )}</TemplateSpacingInspector>
}

export default TemplatesPage
