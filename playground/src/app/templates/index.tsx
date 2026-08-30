import * as React from "react"

import { getTemplateById } from "./catalog"
import { TemplateDetailPage } from "./template-detail"
import { TemplateDirectory } from "./template-directory"
import { getTemplateIdFromHash } from "./template-route"
import "./templates.css"
import "./template-browser.css"

export function TemplatesPage() {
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
  }, [activeTemplate?.id])

  React.useEffect(() => {
    document.title = activeTemplate
      ? `${activeTemplate.title} – Templates – Banhaten design system`
      : "Template Catalog – Banhaten design system"
  }, [activeTemplate])

  return activeTemplate ? (
    <TemplateDetailPage template={activeTemplate} />
  ) : (
    <TemplateDirectory />
  )
}

export default TemplatesPage
