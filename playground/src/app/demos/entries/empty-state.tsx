import * as React from "react"
import {
  CreateNewFolder as CreateNewFolderIcon,
  Refresh as RefreshIcon,
  SearchOff as SearchOffIcon,
  WifiOff as WifiOffIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { CardSurface } from "@/components/ui/card"
import { EmptyState } from "@/components/ui/expanded/EmptyState"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    clear: "Clear search",
    createDescription: "Projects keep your team’s files in one place. Create one to start.",
    createLabel: "Create project",
    createTitle: "No projects yet",
    importLabel: "Import from Git",
    offlineDescription: "We couldn’t reach your workspace. Check your connection and try again.",
    offlineTitle: "You are offline",
    retry: "Try again",
    retryFailed: (n: number) => `Still offline after ${n} ${n === 1 ? "attempt" : "attempts"}. Check your connection and try again.`,
    searchDescription: "Nothing matches “summer menu”. Try another word or remove a filter.",
    searchTitle: "No results found",
    suggestions: "Browse templates",
  },
  rtl: {
    clear: "مسح البحث",
    createDescription: "تجمع المشاريع ملفات فريقك في مكان واحد. أنشئ مشروعاً للبدء.",
    createLabel: "إنشاء مشروع",
    createTitle: "لا توجد مشاريع بعد",
    importLabel: "استيراد من Git",
    offlineDescription: "تعذّر الوصول إلى مساحة عملك. تحقق من اتصالك ثم حاول مرة أخرى.",
    offlineTitle: "أنت غير متصل",
    retry: "حاول مرة أخرى",
    retryFailed: (n: number) => `ما زلت غير متصل بعد ${n} ${n === 1 ? "محاولة" : "محاولات"}. تحقق من اتصالك ثم حاول مرة أخرى.`,
    searchDescription: "لا شيء يطابق “قائمة الصيف”. جرّب كلمة أخرى أو أزل إحدى التصفيات.",
    searchTitle: "لم يتم العثور على نتائج",
    suggestions: "تصفح القوالب",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [attempts, setAttempts] = React.useState(0)

  return (
    <div className="grid w-full gap-[var(--bh-space-3xl-16)]" dir={direction}>
      <CardSurface className="w-full">
        <EmptyState
          actions={[
            { label: text.importLabel, variant: "secondary" },
            { icon: <CreateNewFolderIcon aria-hidden="true" data-icon="inline-start" />, label: text.createLabel },
          ]}
          description={text.createDescription}
          dir={direction}
          icon={<CreateNewFolderIcon aria-hidden="true" />}
          size="compact"
          title={text.createTitle}
        />
      </CardSurface>

      <CardSurface className="w-full">
        <EmptyState
          actions={[
            { label: text.suggestions, variant: "ghost" },
            { label: text.clear, variant: "secondary" },
          ]}
          description={text.searchDescription}
          dir={direction}
          icon={<SearchOffIcon aria-hidden="true" />}
          size="compact"
          title={text.searchTitle}
        />
      </CardSurface>

      <CardSurface className="w-full">
        <EmptyState
          actions={[
            {
              icon: <RefreshIcon aria-hidden="true" data-icon="inline-start" />,
              label: text.retry,
              onAction: () => setAttempts((current) => current + 1),
            },
          ]}
          description={attempts === 0 ? text.offlineDescription : text.retryFailed(attempts)}
          dir={direction}
          icon={<WifiOffIcon aria-hidden="true" />}
          size="compact"
          title={text.offlineTitle}
        />
      </CardSurface>
    </div>
  )
}
