import * as React from "react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { CodeBlock, DocsDisclosure, DocsExampleCard, InlineCode } from "../pages/shared/docs"
import { ComponentPageHeader } from "../playground/shared"
import type { Direction } from "./types"

import { AppearanceContext } from "./appearance"
import { managers, usePackageManager } from "./package-manager"

export function InstallationPage({ direction }: { direction: Direction }) {
  const arabic = React.useContext(AppearanceContext).language === "ar"
  const t = (en: string, ar: string) => arabic ? ar : en
  const { manager, choose, cli } = usePackageManager()
  const [framework, setFramework] = React.useState("Vite")
  const vite = framework === "Vite"
  const entry = vite ? "src/main.tsx" : "app/layout.tsx"
  const stylesheet = vite ? "./index.css" : "./globals.css"

  return (
    <section id="installation" className="pb-8" dir={direction} lang={arabic ? "ar" : "en"}>
      <ComponentPageHeader
        title={t("Installation", "التثبيت")}
        description={t(
          "Add Banhaten to a React 18.2 or 19 project with TypeScript. You’ll need Node.js 18.18 or later. The components use Tailwind CSS 4.",
          "أضف بنهاتن إلى مشروع يستخدم React 18.2 أو 19 مع TypeScript. ستحتاج إلى Node.js 18.18 أو أحدث. تستخدم المكوّنات Tailwind CSS 4."
        )}
      />
      <ol className="min-w-0">
        <Step number={1} id="installation-init" title={t("Initialize your project", "تهيئة المشروع")}>
          <p>
            {t("Run this in the folder containing ", "شغّل الأمر في المجلد الذي يحتوي على ")}
            <InlineCode>package.json</InlineCode>
            {t(". The CLI creates ", ". تنشئ الأداة ملف ")}
            <InlineCode>banhaten.config.json</InlineCode>
            {t(" and adds the design tokens, fonts and shared utilities.", " وتضيف متغيّرات التصميم والخطوط والأدوات المشتركة.")}
          </p>
          <SegmentedControl
            aria-label={t("Package manager", "مدير الحزم")}
            className="max-w-full justify-self-start"
            dir="ltr"
            size="sm"
            value={manager.name}
            onValueChange={(value) => {
              const next = managers.find((option) => option.name === value)
              if (next) choose(next)
            }}
          >
            {managers.map(({ name }) => (
              <SegmentedControlItem key={name} value={name}>{name}</SegmentedControlItem>
            ))}
          </SegmentedControl>
          <DocsDisclosure summary={t("Preview the files that will change", "معاينة الملفات التي ستتغير")}>
            <p className="mb-3">{t(
              "The CLI can also update package.json, your CSS and build configuration, and add instructions to AGENTS.md and CLAUDE.md. Preview the changes without writing files.",
              "قد تُحدّث الأداة ملفات الحزم والأنماط وإعدادات البناء وتضيف تعليمات إلى AGENTS.md وCLAUDE.md. عاين التغييرات دون تعديل الملفات."
            )}</p>
            <CodeBlock compact language="bash" code={`${cli} init --dry-run`} />
          </DocsDisclosure>
          <CodeBlock compact language="bash" code={`${cli} init`} />
        </Step>
        <Step number={2} id="installation-add" title={t("Add a button", "إضافة زر")}>
          <p>
            {t(
              "Add the Button source, then install its dependencies. In a workspace, run the install command from the folder the CLI prints.",
              "أضف ملفات مكوّن الزر ثم ثبّت الحزم المطلوبة. إذا كان مشروعك ضمن مساحة عمل، شغّل أمر التثبيت من المجلد الذي تحدّده الأداة."
            )}
          </p>
          <CodeBlock compact language="bash" code={`${cli} add button\n${manager.install}`} />
        </Step>
        <Step number={3} id="installation-styles" title={t("Load the stylesheet", "استيراد ملف الأنماط")}>
          <SegmentedControl
            aria-label={t("Framework", "إطار العمل")}
            className="justify-self-start"
            dir="ltr"
            size="sm"
            value={framework}
            onValueChange={(value) => { if (typeof value === "string" && value) setFramework(value) }}
          >
            <SegmentedControlItem value="Vite">Vite</SegmentedControlItem>
            <SegmentedControlItem value="Next.js">Next.js</SegmentedControlItem>
            <SegmentedControlItem value="other">{t("Other", "أخرى")}</SegmentedControlItem>
          </SegmentedControl>
          <p>
            {vite
              ? t("The CLI sets up the Tailwind plugin in supported Vite configs. ", "تضبط الأداة إضافة Tailwind في إعدادات Vite المدعومة. ")
              : t("Enable Tailwind CSS 4 in your build and make sure ", "فعّل Tailwind CSS 4 في إعدادات البناء وتأكد من أن ")}
            {!vite && <><InlineCode><bdi dir="ltr">@/*</bdi></InlineCode>{t(" points to your source folder. ", "يشير إلى مجلد المصدر. ")}</>}
            {t("Import the CSS file listed under ", "استورد ملف الأنماط المحدد في ")}
            <InlineCode>tailwind.css</InlineCode>
            {t(" in ", " داخل ")}
            <InlineCode>banhaten.config.json</InlineCode>
            {t(" once at the app entry point.", " مرة واحدة عند بدء التطبيق.")}
          </p>
          {framework !== "other" && (
            <CodeBlock compact code={`// ${entry}\nimport "${stylesheet}"`} />
          )}
        </Step>
        <Step number={4} id="installation-usage" title={t("Try your first component", "تجربة المكوّن الأول")}>
          <p>{t(
            "Import Button from the local file. Try the button below, then copy the example into your app.",
            "استورد مكوّن الزر من ملفه المحلي. جرّب الزر ثم انسخ المثال إلى تطبيقك."
          )}</p>
          <FollowExample arabic={arabic} />
          <DocsDisclosure summary={t("Trouble with setup?", "هل واجهت مشكلة في التثبيت؟")}>
            <p className="mb-3">{t(
              "Run this from your project folder to check the configuration, component files and styles.",
              "شغّل هذا الأمر من مجلد مشروعك لفحص الإعدادات وملفات المكوّنات والأنماط."
            )}</p>
            <CodeBlock compact language="bash" code={`${cli} doctor`} />
          </DocsDisclosure>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button asChild><a href="#examples-forms-clinic-patient-sign-in">{t("Build a sign-in form", "إنشاء نموذج تسجيل الدخول")}</a></Button>
            <Button asChild variant="secondary"><a href="#overview-components">{t("View components", "تصفّح المكوّنات")}</a></Button>
            <Button asChild variant="secondary"><a href="#button">{t("Button docs", "دليل الزر")}</a></Button>
          </div>
        </Step>
      </ol>
      <DocsDisclosure summary={t("Check for updates", "البحث عن تحديثات")}>
        <p className="mb-3 text-sm">{t("Compare your installed files with the registry before updating.", "قارن ملفاتك المثبتة بملفات السجل قبل التحديث.")}</p>
        <CodeBlock compact language="bash" code={`${cli} diff`} />
      </DocsDisclosure>
    </section>
  )
}

function Step({ children, id, number, title }: {
  children: React.ReactNode
  id: string
  number: number
  title: string
}) {
  return (
    <li className="relative min-w-0 pb-9 ps-10 last:pb-0 before:absolute before:inset-y-0 before:start-3.5 before:border-s before:border-border last:before:hidden max-[380px]:ps-0 max-[380px]:before:hidden sm:ps-12">
      <span aria-hidden className="absolute start-0 top-0 grid size-7 place-items-center rounded-full bg-muted text-sm font-medium ring-4 ring-background">{number}</span>
      <h2 className="text-lg font-semibold leading-7 max-[380px]:ps-10" id={id}>{title}</h2>
      <div className="mt-2 grid min-w-0 gap-3 text-sm leading-6 text-muted-foreground [&>*]:min-w-0 max-[380px]:[&_pre]:text-xs">
        {children}
      </div>
    </li>
  )
}

function FollowExample({ arabic }: { arabic: boolean }) {
  const [following, setFollowing] = React.useState(false)
  const follow = arabic ? "متابعة" : "Follow"
  const unfollow = arabic ? "إلغاء المتابعة" : "Unfollow"
  const code = `"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function FollowButton() {
  const [following, setFollowing] = useState(false)

  return (
    <Button onClick={() => setFollowing(!following)}>
      {following ? "${unfollow}" : "${follow}"}
    </Button>
  )
}`

  return (
    <DocsExampleCard id="installation-example" title={follow} showTitle={false} code={code}>
      <Button onClick={() => setFollowing(!following)}>{following ? unfollow : follow}</Button>
    </DocsExampleCard>
  )
}
