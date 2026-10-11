import * as React from "react"
import { DirectionProvider } from "@/hooks/use-direction"
import { getInitialBrandTheme, getInitialDirection, getInitialRadiusMode, getInitialTheme, useDocumentMode } from "../app/app-mode"
import type { BrandTheme } from "../app/types"
import { GalleryToolbar } from "./GalleryToolbar"
import { Showcase } from "./Showcase"
import "./landing.css"

export default function LandingPage() {
  const [direction, setDirection] = React.useState(getInitialDirection)
  const [theme, setTheme] = React.useState(getInitialTheme)
  const [brand, setBrand] = React.useState<BrandTheme>(() => new URLSearchParams(window.location.search).has("brand") ? getInitialBrandTheme() : "purple")
  const [radius, setRadius] = React.useState(getInitialRadiusMode)
  const arabic = direction === "rtl"

  // Keep the surrounding interface stable; direction belongs to each example.
  useDocumentMode(theme, "ltr", brand, radius, "geist-sans", "ibm-plex-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Component playground" }, [])
  React.useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="landing-page" dir="ltr" lang="en">
      <a className="landing-skip" href="#landing" onClick={(event) => { event.preventDefault(); document.getElementById("landing-main")?.focus() }}>Skip to components</a>
      <GalleryToolbar direction={direction} theme={theme} brand={brand} radius={radius}
        onDirectionChange={setDirection} onThemeChange={setTheme} onBrandChange={setBrand} onRadiusChange={setRadius} />
      <main id="landing-main" className="landing-gallery" tabIndex={-1} lang={arabic ? "ar" : "en"}>
        <h1 className="sr-only">{arabic ? "معرض مكونات بنهاتن التفاعلي" : "Banhaten interactive component gallery"}</h1>
        <DirectionProvider dir={direction}><Showcase arabic={arabic} /></DirectionProvider>
      </main>
    </div>
  )
}
