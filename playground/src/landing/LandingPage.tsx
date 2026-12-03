import * as React from "react"
import { GridView as GridViewIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { DirectionProvider } from "@/hooks/use-direction"
import { getInitialBrandTheme, getInitialDirection, getInitialRadiusMode, getInitialTheme, useDocumentMode } from "../app/app-mode"
import type { BrandTheme } from "../app/types"
import { GalleryToolbar } from "./GalleryToolbar"
import { MoneySection } from "./MoneyWidgets"
import { PeopleSection } from "./PeopleWidgets"
import { SettingsSection } from "./SettingsWidgets"
import { LanguageProvider, useLanguage } from "./widget"
import { WorkSection } from "./WorkWidgets"

export default function LandingPage() {
  const [direction, setDirection] = React.useState(getInitialDirection)
  const [theme, setTheme] = React.useState(getInitialTheme)
  const [brand, setBrand] = React.useState<BrandTheme>(() => new URLSearchParams(window.location.search).has("brand") ? getInitialBrandTheme() : "purple")
  const [radius, setRadius] = React.useState(getInitialRadiusMode)
  const arabic = direction === "rtl"

  // The page chrome stays left to right; direction belongs to the examples.
  useDocumentMode(theme, "ltr", brand, radius, "geist-sans", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Component gallery" }, [])
  React.useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="min-h-screen bg-[var(--bh-bg-muted)] text-[var(--bh-content-default)]" dir="ltr" lang="en">
      <a
        href="#landing"
        className="fixed start-4 top-4 z-[var(--bh-z-overlay)] -translate-y-[calc(100%+var(--bh-space-4xl-20))] rounded-[var(--bh-control-default)] bg-[var(--bh-bg-raised)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-lg-10)] bh-text-body-sm-medium text-[var(--bh-content-default)] shadow-[var(--elevation-button-focus)] transition-transform focus:translate-y-0 motion-reduce:transition-none"
        onClick={(event) => { event.preventDefault(); document.getElementById("landing-main")?.focus() }}
      >
        Skip to the gallery
      </a>
      <GalleryToolbar
        direction={direction} theme={theme} brand={brand} radius={radius}
        onDirectionChange={setDirection} onThemeChange={setTheme} onBrandChange={setBrand} onRadiusChange={setRadius}
      />
      <main
        id="landing-main"
        tabIndex={-1}
        lang={arabic ? "ar" : "en"}
        className="mx-auto grid w-full max-w-[1440px] gap-[var(--bh-space-9xl-64)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] pt-[var(--bh-space-8xl-48)] focus:outline-none md:px-[var(--bh-space-6xl-32)]"
      >
        <DirectionProvider dir={direction}>
          <LanguageProvider arabic={arabic}>
            <Hero />
            <PeopleSection />
            <WorkSection />
            <MoneySection />
            <SettingsSection />
          </LanguageProvider>
        </DirectionProvider>
      </main>
    </div>
  )
}

function Hero() {
  const { t, n, dir } = useLanguage()
  return (
    <div dir={dir} className="grid max-w-[720px] gap-[var(--bh-space-4xl-20)]">
      <Badge color="neutral" badgeStyle="outline" type="leading-icon" className="justify-self-start">
        <GridViewIcon aria-hidden="true" />
        {t("Component gallery", "معرض المكونات")}
      </Badge>
      <h1 className="font-[var(--bh-text-heading-2xl-medium-font-weight)] text-[length:var(--bh-text-heading-lg-semibold-font-size)] leading-[var(--bh-text-heading-lg-semibold-line-height)] tracking-[var(--bh-text-heading-lg-semibold-letter-spacing)] text-[var(--bh-content-default)] md:text-[length:var(--bh-text-heading-2xl-medium-font-size)] md:leading-[var(--bh-text-heading-2xl-medium-line-height)] md:tracking-[var(--bh-text-heading-2xl-medium-letter-spacing)]">
        {t("Everyday screens, built only from Banhaten", "شاشات يومية، مبنية بالكامل من بنهاتن")}
      </h1>
      <p className="bh-text-body-lg-regular text-[var(--bh-content-muted)]">
        {t(
          `${n(15)} working widgets made from library components and tokens, nothing custom. Switch the language, palette, corners or theme above and every one adapts.`,
          `${n(15)} عنصراً تفاعلياً مصنوعاً من مكونات المكتبة ورموزها فقط. غيّر اللغة أو الألوان أو الزوايا أو المظهر من الأعلى وسيتكيف كل عنصر.`
        )}
      </p>
    </div>
  )
}
