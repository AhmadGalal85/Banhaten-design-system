import * as React from "react"
import { createRoot } from "react-dom/client"

import { App } from "./App"
import { PlaygroundSounds } from "./app/sound-settings"
import "./index.css"

const ExampleViewPage = React.lazy(() => import("./app/examples/view"))

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

function Root() {
  const hash = React.useSyncExternalStore(subscribeToRoute, () => window.location.hash)
  if (hash.startsWith("#example-view/")) {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <PlaygroundSounds><ExampleViewPage hash={hash} /></PlaygroundSounds>
      </React.Suspense>
    )
  }
  return <PlaygroundSounds><App /></PlaygroundSounds>
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
)
