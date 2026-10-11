import * as React from "react"
import { createRoot } from "react-dom/client"

import { App } from "./App"
import "./index.css"

const LandingPage = React.lazy(() => import("./landing/LandingPage"))

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

function Root() {
  const landing = React.useSyncExternalStore(subscribeToRoute, () => window.location.hash === "#landing")
  return landing ? (
    <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
      <LandingPage />
    </React.Suspense>
  ) : <App />
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
)
