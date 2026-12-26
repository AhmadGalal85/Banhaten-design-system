import { lazy, type ComponentType } from "react"

const Gallery = lazy(() => import("./Gallery"))
const ReelPage = lazy(() => import("./ReelPage"))
const Bento = lazy(() => import("@/landing/bento/BentoPage"))
const CoverView = lazy(() => import("@/covers/CoverView"))
const DrawingFilm = lazy(() => import("@/dimensional/FilmView"))
const StoreView = lazy(() => import("@/app/examples/view"))
const ShapeShift = lazy(() => import("@/morph/ShapeShift"))
const MorphLibrary = lazy(() => import("@/morph/MorphPage"))

export const fullScreenPages: Record<string, ComponentType<{ hash: string }>> = {
  "#breakpoint-ruler": lazy(() => import("./BreakpointsPage")),
  "#brand": lazy(() => import("./BrandPage")),
  "#ground-up": lazy(() => import("./GroundUpPage")),
  "#inspect-spacing": lazy(() => import("./SpacingPage")),
  "#pulse": lazy(() => import("./PulsePage")),
  "#style-board": lazy(() => import("./StyleBoardPage")),
  "#dinner-club": lazy(() => import("./SplitPage")),
  "#focus": lazy(() => import("./FocusPage")),
  "#illustrations": lazy(() => import("./IllustrationsPage")),
  "#bento": ({ hash }) => <Bento studio={hash === "#bento/studio"} />,
  "#inspect": lazy(() => import("@/landing/InspectPage")),
  "#welcome": lazy(() => import("@/landing/HomePage")),
  "#landing": lazy(() => import("@/landing/LandingPage")),
  "#covers": lazy(() => import("@/covers/CoversPage")),
  "#popovers": ({ hash }) => <ReelPage name={hash === "#popovers/storage" ? "popover-storage" : "popovers"} />,
  "#signal": () => <ReelPage name="signal" />,
  "#orbit": () => <ReelPage name="orbit" />,
  "#anatomy": () => <ReelPage name="anatomy" />,
  "#ping": () => <ReelPage name="ping" />,
  "#mark-reel": () => <ReelPage name="mark-reel" />,
  "#store-film": lazy(() => import("@/film/store/StoreFilmPage")),
  "#film": lazy(() => import("@/film/FilmPage")),
  "#reveal": lazy(() => import("@/reveal/RevealPage")),
  "#wall": lazy(() => import("@/wall/WallPage")),
  "#cole": lazy(() => import("@/cole/ColePage")),
  "#wireframe": lazy(() => import("@/wireframe/WireframePage")),
  "#morph": ({ hash }) => hash === "#morph/library" ? <MorphLibrary /> : <ShapeShift />,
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
