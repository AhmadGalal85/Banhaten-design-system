import * as React from "react"
import { createRoot } from "react-dom/client"

import { ShowcaseRoute } from "./routes"
import "./index.css"

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

function Root() {
  const hash = React.useSyncExternalStore(subscribe, () => window.location.hash)
  return (
    <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
      <ShowcaseRoute hash={hash} />
    </React.Suspense>
  )
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
)
