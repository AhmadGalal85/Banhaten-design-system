import * as React from "react"
import {
  AddIcon,
  CheckIcon,
  ContentCopyIcon,
  SyncIcon,
} from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import { ModalBody, ModalClose, ModalCloseButton, ModalContent, ModalDescription, ModalHeader, ModalRoot, ModalTitle, ModalTrigger } from "@/components/ui/modal"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useLanguage } from "../widget"
import type { BentoSettings } from "./BentoPage"
import { Language, Night, Palette } from "./Features"

const crystal = new URL("./crystal.webp", import.meta.url).href
const install = "npx banhaten init"

export function Highlights(settings: BentoSettings) {
  const { t } = useLanguage()
  return (
    <main className="bento-grid bento-highlights">
      <div className="bento-tile bento-hero">
        <img className="bento-crystal" src={crystal} alt="" fetchPriority="high" />
        <h1>{t("Banhaten", "بنهاتن")} <span>{t("Design System", "نظام التصميم")}</span></h1>
      </div>
      <Language flipLanguage={settings.flipLanguage} />
      <Palette brand={settings.brand} setBrand={settings.setBrand} />
      <Night dark={settings.dark} flipMode={settings.flipMode} />
      <Keyboard />
      <TypePair geist={settings.geist} flipType={settings.flipType} />
      <Source />
    </main>
  )
}

function Keyboard() {
  const { t } = useLanguage()
  const [travel, setTravel] = React.useState("train")
  const rides = React.useRef<HTMLFieldSetElement>(null)
  return (
    <ModalRoot>
      <ModalTrigger asChild>
        <button type="button" className="bento-tile bento-keys">
          <span className="bento-caption">
            {t("Keyboard ready", "بلوحة المفاتيح")}
            <span className="bento-icon"><AddIcon aria-hidden /></span>
          </span>
        </button>
      </ModalTrigger>
      <ModalContent size="sm" onOpenAutoFocus={(event) => {
        event.preventDefault()
        rides.current?.querySelector<HTMLInputElement>("input:checked")?.focus()
      }}>
        <ModalHeader>
          <ModalTitle>{t("Try it by keyboard", "جرّب لوحة المفاتيح")}</ModalTitle>
          <ModalCloseButton label={t("Close", "إغلاق")} />
        </ModalHeader>
        <ModalBody className="bento-keyboard-demo">
          <ModalDescription>
            {t("Use the arrow keys to change your ride. Press Tab to move to Done, or Esc to close.",
              "استخدم الأسهم لتغيير وسيلة السفر. اضغط على Tab للانتقال إلى «تم»، أو Esc للإغلاق.")}
          </ModalDescription>
          <RadioGroup ref={rides} label={t("How will you get to Banha?", "كيف ستصل إلى بنها؟")} value={travel} onValueChange={setTravel}>
            <RadioGroupItem value="train" label={t("Train", "القطار")} />
            <RadioGroupItem value="bus" label={t("Bus", "الحافلة")} />
            <RadioGroupItem value="car" label={t("Car", "السيارة")} />
          </RadioGroup>
          <ModalClose asChild><Button>{t("Done", "تم")}</Button></ModalClose>
        </ModalBody>
      </ModalContent>
    </ModalRoot>
  )
}

function TypePair({ geist, flipType }: Pick<BentoSettings, "geist" | "flipType">) {
  const { t } = useLanguage()
  const pair = geist ? "Geist + IBM Plex" : "Inter + Noto Sans"
  return (
    <button type="button" className="bento-tile bento-type" onClick={flipType}
      aria-label={t("Switch type pairing", "تبديل الخطوط")} aria-describedby="bento-font-pair">
      <span className="bento-specimen" dir="ltr" aria-hidden>
        <span lang="en">Aa</span><span lang="ar">أب</span>
      </span>
      <span id="bento-font-pair" dir="ltr" aria-live="polite">{pair}</span>
      <span className="bento-caption">
        {t("Paired type", "خطوط متناسقة")}
        <span className="bento-icon"><SyncIcon aria-hidden /></span>
      </span>
    </button>
  )
}

function Source() {
  const { t } = useLanguage()
  const [result, setResult] = React.useState<"copied" | "failed" | null>(null)
  const command = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    if (!result) return
    const timer = window.setTimeout(() => setResult(null), 2600)
    return () => window.clearTimeout(timer)
  }, [result])

  async function copy() {
    try {
      await navigator.clipboard.writeText(install)
      setResult("copied")
    } catch {
      if (command.current) window.getSelection()?.selectAllChildren(command.current)
      setResult("failed")
    }
  }

  return (
    <section className="bento-tile bento-source">
      <h2 className="bento-caption">{t("Own the source code", "الشيفرة بين يديك")}</h2>
      <div className="bento-terminal" dir="ltr">
        <span aria-hidden>$</span>
        <code ref={command}>{install}</code>
        <button type="button" onClick={copy} aria-label={t("Copy install command", "نسخ أمر التثبيت")}>
          {result === "copied" ? <CheckIcon aria-hidden /> : <ContentCopyIcon aria-hidden />}
        </button>
      </div>
      <span className="bento-feedback" role="status">
        {result === "copied" && t("Copied", "تم النسخ")}
        {result === "failed" && t("Copy the selected text", "انسخ النص المحدد")}
      </span>
    </section>
  )
}
