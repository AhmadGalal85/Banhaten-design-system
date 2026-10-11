import { ArrowUpRight, Check, Languages, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/hooks/use-direction"
import type { BrandTheme, Direction, RadiusMode, Theme } from "../app/types"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href
const themes: { id: BrandTheme; label: string; color: string }[] = [
  { id: "gray", label: "Mono", color: "#52525b" },
  { id: "purple", label: "Bloom", color: "#8756d9" },
  { id: "blue", label: "Ocean", color: "#3276ff" },
  { id: "green", label: "Forest", color: "#047857" },
]
const corners: { id: RadiusMode; label: string }[] = [
  { id: "sharp", label: "Sharp" }, { id: "default", label: "Soft" }, { id: "rounded", label: "Round" },
]
type GalleryToolbarProps = {
  direction: Direction; theme: Theme; brand: BrandTheme; radius: RadiusMode
  onDirectionChange: (direction: Direction) => void; onThemeChange: (theme: Theme) => void
  onBrandChange: (brand: BrandTheme) => void; onRadiusChange: (radius: RadiusMode) => void
}

export function GalleryToolbar({ direction, theme, brand, radius, onDirectionChange, onThemeChange, onBrandChange, onRadiusChange }: GalleryToolbarProps) {
  return (
    <DirectionProvider dir="ltr">
      <header className="landing-topbar" dir="ltr" lang="en">
        <a className="landing-wordmark" href="#landing" aria-label="Banhaten playground"><img src={logo} alt="" width="30" height="30" /><span>banhaten<small>COMPONENT PLAYGROUND</small></span></a>
        <div className="landing-controls" aria-label="Gallery appearance">
          <div className="landing-control-group" role="group" aria-label="Language">
            <Languages aria-hidden="true" className="landing-control-icon" />
            <div className="landing-segment">
              <Button size="sm" variant={direction === "ltr" ? "secondary" : "ghost"} aria-pressed={direction === "ltr"} lang="en" onClick={() => onDirectionChange("ltr")}>English</Button>
              <Button size="sm" variant={direction === "rtl" ? "secondary" : "ghost"} aria-pressed={direction === "rtl"} lang="ar" onClick={() => onDirectionChange("rtl")}>العربية</Button>
            </div>
          </div>
          <div className="landing-control-group landing-theme-control" role="group" aria-label="Color style">
            <span className="landing-control-label">Palette</span>
            {themes.map((item) => <Button key={item.id} size="sm" variant="ghost" className="landing-theme-choice" aria-label={item.label} aria-pressed={brand === item.id} title={item.label} onClick={() => onBrandChange(item.id)}><span style={{ backgroundColor: item.color }}>{brand === item.id && <Check aria-hidden="true" />}</span></Button>)}
          </div>
          <div className="landing-control-group" role="group" aria-label="Corner style">
            <span className="landing-control-label">Corners</span>
            <div className="landing-segment">{corners.map((item) => <Button key={item.id} size="sm" variant={radius === item.id ? "secondary" : "ghost"} aria-pressed={radius === item.id} onClick={() => onRadiusChange(item.id)}>{item.label}</Button>)}</div>
          </div>
        </div>
        <div className="landing-header-actions">
          <Button variant="ghost" size="icon" aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"} onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}>{theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}</Button>
          <Button asChild variant="outline" size="sm"><a href="#overview">Docs<ArrowUpRight data-icon="inline-end" aria-hidden="true" /></a></Button>
        </div>
      </header>
    </DirectionProvider>
  )
}
