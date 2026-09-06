import * as React from "react"

import type { TemplateDefinition } from "./catalog"
import { TemplateCanvas } from "./template-canvas"

/** Load designs near the viewport and preserve their interaction state after loading. */
export function TemplateThumbnail({ template }: { template: TemplateDefinition }) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: "400px" }
    )
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="bh-template-thumbnail"
      data-kind={template.kind}
      ref={viewportRef}
      style={visible ? undefined : { minHeight: "var(--bh-space-18xl-320)" }}
    >
      {visible ? (
        <div className="bh-template-thumbnail__canvas">
          <TemplateCanvas showHeader={false} template={template} />
        </div>
      ) : null}
    </div>
  )
}
