import * as React from "react"
import {
  CheckIcon,
  DarkModeIcon,
  LightModeIcon,
  SwapHorizIcon,
} from "@/components/ui/icons"

import { arabicBrandNames, brandThemes } from "../../app/navigation"
import type { BrandTheme } from "../../app/types"
import { portrait } from "../../lib/portraits"
import { useLanguage } from "../widget"
import type { BentoSettings } from "./BentoPage"

// Order the actual brand swatches by hue. The neutral sits at the end.
const spectrum: BrandTheme[] = ["pink", "orange", "brown", "yellow", "olive", "green", "teal", "blue", "purple", "gray"]
const swatches = spectrum.map((id) => brandThemes.find((entry) => entry.id === id)!)

export function Palette({ brand, setBrand }: Pick<BentoSettings, "brand" | "setBrand">) {
  const { t, n } = useLanguage()
  const title = t(n(swatches.length) + " brand themes", n(swatches.length) + " سمات لونية")
  const selected = swatches.find(({ id }) => brand === id)!
  return (
    <section className="bento-tile bento-palette">
      <h2 className="bento-caption">{title}</h2>
      <div className="bento-swatches" role="group" aria-label={title} dir="ltr">
        {swatches.map(({ id, label, swatch }, index) => {
          const name = t(label, arabicBrandNames[id])
          return (
            <label
              key={id}
              title={name}
              style={{ "--swatch": swatch, "--index": index - (swatches.length - 1) / 2 } as React.CSSProperties}
            >
              <input
                type="radio"
                name="bento-brand"
                checked={id === brand}
                onChange={() => setBrand(id)}
                value={id}
                aria-label={name}
              />
              {id === brand && <CheckIcon aria-hidden />}
            </label>
          )
        })}
      </div>
      <span className="bento-brand-name">{t(selected.label, arabicBrandNames[brand])}</span>
    </section>
  )
}

export function Night({ dark, flipMode }: Pick<BentoSettings, "dark" | "flipMode">) {
  const { t } = useLanguage()
  return (
    <button
      type="button" className="bento-tile bento-night"
      role="switch" aria-checked={dark} aria-label={t("Dark mode", "الوضع الداكن")} onClick={flipMode}
    >
      <span className="bento-day-switch" dir="ltr">
        <LightModeIcon aria-hidden />
        <DarkModeIcon aria-hidden />
      </span>
      <span className="bento-caption">{t("Light & dark", "فاتح وداكن")}</span>
    </button>
  )
}

export function Language({ flipLanguage }: Pick<BentoSettings, "flipLanguage">) {
  const { t } = useLanguage()
  return (
    <button type="button" className="bento-tile bento-language" onClick={flipLanguage}
      aria-label={t("Switch to Arabic", "التبديل إلى الإنجليزية")}>
      <span className="bento-greetings" aria-hidden>
        <span className="bento-message">
          <img src={portrait(0)} alt="" />
          <span lang="en" dir="ltr">Hello!</span>
        </span>
        <span className="bento-message">
          <span lang="ar" dir="rtl">أهلًا!</span>
          <img src={portrait(1)} alt="" />
        </span>
      </span>
      <span className="bento-caption">
        {t("Fluent in English and Arabic", "بالعربية والإنجليزية")}
        <span className="bento-icon"><SwapHorizIcon aria-hidden /></span>
      </span>
    </button>
  )
}
