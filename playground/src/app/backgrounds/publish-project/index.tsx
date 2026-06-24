import { Card } from "@/components/ui/card"
import { RadioCard } from "@/components/ui/radio-card"
import { DynamicSpinner } from "@/components/ui/spinner"

import {
  Button,
  ChevronLeftIcon,
  ChevronRightIcon,
  Input,
  React,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type PublishLocale = "en" | "ar"

type PublishCopy = {
  back: string
  choiceLabel: string
  copyProducts: string
  domain: string
  domainLabel: string
  loading: string
  newProducts: string
  publish: string
  storeName: string
  storeNameLabel: string
  subtitle: string
  title: string
}

const publishCopy = {
  en: {
    back: "Go back",
    choiceLabel: "Do you want us to copy your products to the live store?",
    copyProducts: "Yes, please copy my products",
    domain: "reframedbrand.com",
    domainLabel: "Domain",
    loading: "Gathering all the layers...",
    newProducts: "No, I will create new products",
    publish: "Publish",
    storeName: "ReFramed",
    storeNameLabel: "Name of store",
    subtitle: "You’re almost live. We just need the last details from you.",
    title: "Publish your project",
  },
  ar: {
    back: "رجوع",
    choiceLabel: "هل تريد نسخ منتجاتك إلى المتجر المباشر؟",
    copyProducts: "نعم، يرجى نسخ منتجاتي",
    domain: "reframedbrand.com",
    domainLabel: "النطاق",
    loading: "جارٍ جمع كل الطبقات...",
    newProducts: "لا، سأقوم بإنشاء منتجات جديدة",
    publish: "نشر",
    storeName: "ReFramed",
    storeNameLabel: "اسم المتجر",
    subtitle: "أنت على وشك الإطلاق. نحتاج فقط إلى آخر التفاصيل منك.",
    title: "انشر مشروعك",
  },
} satisfies Record<PublishLocale, PublishCopy>

export function PublishProjectBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  return <PublishProjectScene locale={rtl ? "ar" : "en"} />
}

export function PublishProjectRtlBackground() {
  return <PublishProjectScene locale="ar" />
}

function PublishProjectScene({ locale }: { locale: PublishLocale }) {
  const rtl = locale === "ar"
  const copy = publishCopy[locale]

  return (
    <div
      aria-label={rtl ? "خلفية نشر المشروع" : "Publish project background"}
      className={cn("publish-project-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="publish-shell publish-marker"
        data-gap="layout/composition pattern"
        data-gap-id="publish-project-shell"
      >
        <PublishForm copy={copy} rtl={rtl} />
        <PublishPreview copy={copy} rtl={rtl} />
      </section>
    </div>
  )
}

function PublishForm({ copy, rtl }: { copy: PublishCopy; rtl: boolean }) {
  const BackIcon = rtl ? ChevronRightIcon : ChevronLeftIcon

  return (
    <div className="publish-form-pane">
      <form
        aria-label={copy.title}
        className="publish-form publish-marker"
        data-gap="layout/composition pattern"
        data-gap-id="publish-form-composition"
        data-gap-severity="approximation"
        onSubmit={(event) => event.preventDefault()}
      >
        <Button
          className="publish-back-button"
          size="sm"
          type="button"
          variant="ghost"
        >
          <BackIcon aria-hidden="true" data-icon="inline-start" />
          {copy.back}
        </Button>

        <header className="publish-heading">
          <h2>{copy.title}</h2>
          <p>{copy.subtitle}</p>
        </header>

        <div className="publish-field-stack">
          <Input
            className="publish-field"
            dir={rtl ? "rtl" : "ltr"}
            hasHelperText={false}
            hasInformationIcon={false}
            kind="inline-add-on"
            label={copy.storeNameLabel}
            readOnly
            size="lg"
            state="filled"
            value={copy.storeName}
          />
          <Input
            className="publish-field"
            dir={rtl ? "rtl" : "ltr"}
            hasHelperText={false}
            hasInformationIcon={false}
            kind="inline-add-on"
            label={copy.domainLabel}
            readOnly
            size="lg"
            state="filled"
            value={copy.domain}
          />
        </div>

        <div
          className="publish-radio-section publish-marker"
          data-gap="component"
          data-gap-id="publish-copy-products-choice"
          data-gap-severity="approximation"
        >
          <span className="publish-field-label">{copy.choiceLabel}</span>
          <div className="publish-radio-stack">
            <RadioCard
              checked
              className="publish-radio-card"
              direction={rtl ? "rtl" : "ltr"}
              inputProps={{
                name: rtl ? "publish-products-ar" : "publish-products",
                readOnly: true,
                value: "new-products",
              }}
              label={copy.newProducts}
              type="radio-label"
            />
            <RadioCard
              className="publish-radio-card"
              direction={rtl ? "rtl" : "ltr"}
              inputProps={{
                name: rtl ? "publish-products-ar" : "publish-products",
                readOnly: true,
                value: "copy-products",
              }}
              label={copy.copyProducts}
              type="radio-label"
            />
          </div>
        </div>

        <footer className="publish-actions">
          <Button className="publish-submit" type="submit">
            {copy.publish}
          </Button>
        </footer>
      </form>
    </div>
  )
}

function PublishPreview({ copy, rtl }: { copy: PublishCopy; rtl: boolean }) {
  return (
    <div className="publish-preview-pane">
      <div
        className="publish-preview-stack publish-marker"
        data-gap="component"
        data-gap-id="publish-store-preview-card"
        data-gap-severity="approximation"
      >
        <div className="publish-loading-row">
          <DynamicSpinner className="publish-spinner" />
          <span>{copy.loading}</span>
        </div>

        <Card
          className="publish-preview-card"
          imageAlt={rtl ? "معاينة متجر ReFramed" : "ReFramed store preview"}
          imageSrc="/references/publish-project-preview.png"
          showDescription={false}
          showFooter={false}
          showMoreButton={false}
          subtitle={copy.domain}
          title={copy.storeName}
        />
      </div>
    </div>
  )
}
