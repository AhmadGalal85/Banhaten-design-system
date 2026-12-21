import { lazy, type ComponentType } from "react"

const Gallery = lazy(() => import("./Gallery"))
const Bento = lazy(() => import("@/landing/bento/BentoPage"))
const CoverView = lazy(() => import("@/covers/CoverView"))
const DrawingFilm = lazy(() => import("@/dimensional/FilmView"))
const StoreView = lazy(() => import("@/app/examples/view"))

export const fullScreenPages: Record<string, ComponentType<{ hash: string }>> = {
  "#bento": ({ hash }) => <Bento studio={hash === "#bento/studio"} />,
  "#inspect": lazy(() => import("@/landing/InspectPage")),
  "#welcome": lazy(() => import("@/landing/HomePage")),
  "#landing": lazy(() => import("@/landing/LandingPage")),
  "#covers": lazy(() => import("@/covers/CoversPage")),
  "#store-film": lazy(() => import("@/film/store/StoreFilmPage")),
  "#film": lazy(() => import("@/film/FilmPage")),
  "#reveal": lazy(() => import("@/reveal/RevealPage")),
  "#wall": lazy(() => import("@/wall/WallPage")),
  "#cole": lazy(() => import("@/cole/ColePage")),
  "#wireframe": lazy(() => import("@/wireframe/WireframePage")),
  "#morph": lazy(() => import("@/morph/MorphPage")),
  "#craft": lazy(() => import("@/craft/CraftPage")),
  "#dimensional-drawing": lazy(() => import("@/dimensional/DimensionalPage")),
  "#one-more-test": lazy(() => import("@/one-more-test/OneMoreTestPage")),
}

export function ShowcaseRoute({ hash }: { hash: string }) {
  if (hash.startsWith("#cover-view/")) return <CoverView hash={hash} />
  if (hash.startsWith("#dimensional-drawing/film")) {
    return <DrawingFilm subjectId={hash.split("/")[2] ?? ""} />
  }
  if (hash === "#store-film/dashboard") {
    return <StoreView hash="#example-view/dashboards/online-store-dashboard" />
  }
  const key = hash.split(/[/?]/, 1)[0]
  if (Object.hasOwn(fullScreenPages, key)) {
    const Page = fullScreenPages[key]
    return <Page hash={hash} />
  }
  return <Gallery hash={hash} />
}
