import * as React from "react"
import {
  ClockIcon,
  CreditCardIcon,
  FilePlusIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  MoonIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { KbdShortcut } from "@/components/ui/kbd"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    empty: "No results for",
    groups: { actions: "Actions", pages: "Pages", recent: "Recent" },
    items: {
      billing: "Billing",
      dashboard: "Dashboard",
      invite: "Invite teammate",
      invoice: "Create invoice",
      report: "Q3 revenue report",
      sent: "Invoice INV-2048",
      team: "Team members",
      theme: "Switch theme",
    },
    placeholder: "Search pages, actions and files",
    ran: "Opened",
    idle: "Pick a result or press Enter",
  },
  rtl: {
    empty: "لا توجد نتائج لـ",
    groups: { actions: "الإجراءات", pages: "الصفحات", recent: "الأخيرة" },
    items: {
      billing: "الفوترة",
      dashboard: "لوحة التحكم",
      invite: "دعوة عضو للفريق",
      invoice: "إنشاء فاتورة",
      report: "تقرير إيرادات الربع الثالث",
      sent: "الفاتورة INV-2048",
      team: "أعضاء الفريق",
      theme: "تبديل المظهر",
    },
    placeholder: "ابحث في الصفحات والإجراءات والملفات",
    ran: "تم فتح",
    idle: "اختر نتيجة أو اضغط Enter",
  },
} as const

type ItemKey = keyof (typeof copy)["ltr"]["items"]
type GroupKey = keyof (typeof copy)["ltr"]["groups"]

const groups: {
  id: GroupKey
  items: { icon: typeof ClockIcon; id: ItemKey; keys?: string[] }[]
}[] = [
  {
    id: "pages",
    items: [
      { icon: LayoutDashboardIcon, id: "dashboard", keys: ["G", "D"] },
      { icon: CreditCardIcon, id: "billing", keys: ["G", "B"] },
      { icon: UsersIcon, id: "team", keys: ["G", "T"] },
    ],
  },
  {
    id: "actions",
    items: [
      { icon: FilePlusIcon, id: "invoice", keys: ["Mod", "N"] },
      { icon: UserPlusIcon, id: "invite", keys: ["Mod", "I"] },
      { icon: MoonIcon, id: "theme", keys: ["Mod", "⇧", "L"] },
    ],
  },
  {
    id: "recent",
    items: [
      { icon: ClockIcon, id: "sent" },
      { icon: FileTextIcon, id: "report" },
    ],
  },
]

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [query, setQuery] = React.useState("")
  const [chosen, setChosen] = React.useState<ItemKey>()

  return (
    <div className="flex w-full flex-col gap-[var(--bh-space-xl-12)]">
      <Command className="max-w-none border border-border" dir={direction}>
        <CommandInput
          dir={direction}
          onValueChange={setQuery}
          placeholder={text.placeholder}
          value={query}
        />
        <CommandList>
          <CommandEmpty>
            {text.empty} “{query}”
          </CommandEmpty>
          {groups.map((group, index) => (
            <React.Fragment key={group.id}>
              {index > 0 && <CommandSeparator />}
              <CommandGroup heading={text.groups[group.id]}>
                {group.items.map(({ icon: Icon, id, keys }) => (
                  <CommandItem
                    key={id}
                    onSelect={() => setChosen(id)}
                    value={text.items[id]}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-[var(--bh-space-3xl-16)] shrink-0 text-muted-foreground"
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {text.items[id]}
                    </span>
                    {keys && (
                      <CommandShortcut>
                        <KbdShortcut keys={keys} />
                      </CommandShortcut>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </React.Fragment>
          ))}
        </CommandList>
      </Command>
      <p
        aria-live="polite"
        className="m-0 text-center text-sm text-muted-foreground"
        dir={direction}
      >
        {chosen ? `${text.ran} ${text.items[chosen]}` : text.idle}
      </p>
    </div>
  )
}
