import * as React from "react"
import { createRoot } from "react-dom/client"

import { App } from "./App"
import { PlaygroundSounds } from "./app/sound-settings"
import "./index.css"

const LandingPage = React.lazy(() => import("./landing/LandingPage"))
const HomePage = React.lazy(() => import("./landing/HomePage"))
const InspectPage = React.lazy(() => import("./landing/InspectPage"))
const BentoPage = React.lazy(() => import("./landing/bento/BentoPage"))
const CraftPage = React.lazy(() => import("./craft/CraftPage"))
const RevealPage = React.lazy(() => import("./reveal/RevealPage"))
const WallPage = React.lazy(() => import("./wall/WallPage"))
const ColePage = React.lazy(() => import("./cole/ColePage"))
const FilmPage = React.lazy(() => import("./film/FilmPage"))
const StoreFilmPage = React.lazy(() => import("./film/store/StoreFilmPage"))
const WireframePage = React.lazy(() => import("./wireframe/WireframePage"))
const MorphPage = React.lazy(() => import("./morph/MorphPage"))
const DimensionalPage = React.lazy(() => import("./dimensional/DimensionalPage"))
const DimensionalFilmView = React.lazy(() => import("./dimensional/FilmView"))
const OneMoreTestPage = React.lazy(() => import("./one-more-test/OneMoreTestPage"))
const ExampleViewPage =React.lazy(() => import("./app/examples/view"))
const CoversPage = React.lazy(() => import("./covers/CoversPage"))
const CoverViewPage = React.lazy(() => import("./covers/CoverView"))

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

function Root() {
  const hash = React.useSyncExternalStore(subscribeToRoute, () => window.location.hash)
  if (hash === "#bento" || hash === "#bento/studio") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <BentoPage studio={hash === "#bento/studio"} />
      </React.Suspense>
    )
  }
  if (hash === "#inspect") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <InspectPage />
      </React.Suspense>
    )
  }
  if (hash === "#welcome") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <HomePage />
      </React.Suspense>
    )
  }
  if (hash.startsWith("#example-view/")) {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <PlaygroundSounds><ExampleViewPage hash={hash} /></PlaygroundSounds>
      </React.Suspense>
    )
  }
  if (hash === "#covers") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <CoversPage />
      </React.Suspense>
    )
  }
  if (hash.startsWith("#cover-view/")) {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <CoverViewPage hash={hash} />
      </React.Suspense>
    )
  }
  if (hash === "#craft") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <CraftPage />
      </React.Suspense>
    )
  }
  if (hash === "#reveal") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <RevealPage />
      </React.Suspense>
    )
  }
  if (hash === "#wall") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <WallPage />
      </React.Suspense>
    )
  }
  if (hash.startsWith("#dimensional-drawing/film")) {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <DimensionalFilmView subjectId={hash.split("/")[2] ?? ""} />
      </React.Suspense>
    )
  }
  if (hash === "#dimensional-drawing") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <DimensionalPage />
      </React.Suspense>
    )
  }
  if (hash === "#wireframe") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <WireframePage />
      </React.Suspense>
    )
  }
  if (hash === "#one-more-test" || hash.startsWith("#one-more-test/") || hash.startsWith("#one-more-test?")) {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <OneMoreTestPage />
      </React.Suspense>
    )
  }
  if (hash === "#morph") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <MorphPage />
      </React.Suspense>
    )
  }
  if (hash === "#store-film") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <StoreFilmPage />
      </React.Suspense>
    )
  }
  if (hash === "#film") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <FilmPage />
      </React.Suspense>
    )
  }
  if (hash === "#cole") {
    return (
      <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
        <ColePage />
      </React.Suspense>
    )
  }
  return hash === "#landing" ? (
    <React.Suspense fallback={<div role="status" className="p-8">Loading Banhaten…</div>}>
      <LandingPage />
    </React.Suspense>
  ) : <PlaygroundSounds><App /></PlaygroundSounds>
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
)
