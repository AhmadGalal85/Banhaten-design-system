import * as React from "react"
import {
  Call as CallIcon,
  Mail as MailIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { arabicInputOTPMessages, InputOTP } from "@/components/ui/input-otp"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Tag } from "@/components/ui/tag"
import { ToggleField } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"
import { cast } from "../lib/portraits"
import { useLanguage } from "./widget"

/** A small card: the library Card surface with the Card's compact 20px inset and a 16px rhythm. */
function SmallCard({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  const { dir } = useLanguage()
  return (
    <CardSurface aria-label={title} dir={dir} className={cn("w-full max-w-none flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-card-mobile-content-padding)]", className)}>
      {children}
    </CardSurface>
  )
}

function SmallHeading({ title, subtitle, aside }: { title: string; subtitle?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-[var(--bh-space-xl-12)]">
      <div className="grid min-w-0 gap-[var(--bh-space-xxs-2)]">
        <h3 className="bh-text-body-md-semibold text-[var(--bh-content-default)]">{title}</h3>
        {subtitle ? <p className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{subtitle}</p> : null}
      </div>
      {aside}
    </div>
  )
}

export function LunchPollCard() {
  const { t } = useLanguage()
  const [choice, setChoice] = React.useState("koshary")
  const [voted, setVoted] = React.useState(false)
  const title = t("Lunch on Thursday?", "غداء الخميس؟")
  return (
    <SmallCard title={title}>
      <SmallHeading
        title={title}
        subtitle={t("12 people · closes at noon", "١٢ شخصاً · يُغلق ظهراً")}
        aside={voted ? <Badge color="green" badgeStyle="light" type="dot">{t("Voted", "تم التصويت")}</Badge> : null}
      />
      <RadioGroup aria-label={title} value={choice} onValueChange={(value) => { setChoice(value); setVoted(false) }}>
        <RadioGroupItem value="koshary" label={t("Koshary", "كشري")} />
        <RadioGroupItem value="feteer" label={t("Feteer", "فطير")} />
        <RadioGroupItem value="chicken" label={t("Grilled chicken", "فراخ مشوية")} />
      </RadioGroup>
      <Button variant={voted ? "outline" : "default"} onClick={() => setVoted(true)}>
        {voted ? t("Thanks for voting", "شكراً على تصويتك") : t("Vote", "صوّت")}
      </Button>
    </SmallCard>
  )
}

export function FocusCard() {
  const { t, n } = useLanguage()
  const [on, setOn] = React.useState(true)
  const [length, setLength] = React.useState("60")
  const title = t("Focus mode", "وضع التركيز")
  return (
    <SmallCard title={title}>
      <ToggleField
        controlPosition="end"
        checked={on}
        onCheckedChange={setOn}
        label={title}
        description={t("Mutes chats and calls until you are done.", "يكتم المحادثات والمكالمات حتى تنتهي.")}
      />
      <SegmentedControl aria-label={t("Focus length", "مدة التركيز")} density="compact" className="w-full" value={length} disabled={!on} onValueChange={(value) => { if (typeof value === "string" && value) setLength(value) }}>
        <SegmentedControlItem value="30" className="flex-1">{t("30 min", `${n(30)} دقيقة`)}</SegmentedControlItem>
        <SegmentedControlItem value="60" className="flex-1">{t("1 hour", "ساعة")}</SegmentedControlItem>
        <SegmentedControlItem value="120" className="flex-1">{t("2 hours", "ساعتان")}</SegmentedControlItem>
      </SegmentedControl>
    </SmallCard>
  )
}

export function CodeCard() {
  const { arabic, t } = useLanguage()
  const [verified, setVerified] = React.useState(false)
  const title = t("Confirm it is you", "تأكيد هويتك")
  return (
    <SmallCard title={title}>
      <SmallHeading
        title={title}
        subtitle={t("We texted a code to the number ending 4821.", "أرسلنا رمزاً إلى الرقم المنتهي بـ ٤٨٢١.")}
        aside={verified ? <Badge color="green" badgeStyle="light" type="dot">{t("Verified", "تم التحقق")}</Badge> : null}
      />
      <InputOTP
        aria-label={t("Six digit code", "رمز من ستة أرقام")}
        hasLabel={false}
        dir="ltr"
        messages={arabic ? arabicInputOTPMessages : undefined}
        onComplete={() => setVerified(true)}
        onValueChange={() => setVerified(false)}
      />
      <Button variant="link" inline className="self-start">{t("Send a new code", "أرسل رمزاً جديداً")}</Button>
    </SmallCard>
  )
}

export function SearchCard() {
  const { t } = useLanguage()
  const title = t("Search", "البحث")
  const label = t("Search people and files", "ابحث عن أشخاص وملفات")
  return (
    <SmallCard title={title}>
      <h3 className="sr-only">{title}</h3>
      <Input
        kind="shortcut"
        aria-label={label}
        placeholder={label}
        leadingIcon={<SearchIcon aria-hidden="true" />}
        shortcutKeys={["Mod", "K"]}
        className="w-full"
      />
      <div className="grid gap-[var(--bh-space-md-8)]">
        <p className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">{t("Recent", "الأحدث")}</p>
        <ul className="flex flex-wrap gap-[var(--bh-space-sm-6)]">
          {[["November payslip", "قسيمة نوفمبر"], ["Laila Mansour", "ليلى منصور"], ["Holiday calendar", "تقويم الإجازات"]].map(([en, ar]) => (
            <li key={en}><Tag size="xs">{t(en, ar)}</Tag></li>
          ))}
        </ul>
      </div>
    </SmallCard>
  )
}

export function ContactCard() {
  const { t } = useLanguage()
  const wesam = cast.find((member) => member.name === "Wesam Tarek")!
  const name = t(wesam.name, wesam.nameAr)
  return (
    <SmallCard title={name}>
      {/* Pulled out by the row's own padding, so the row sits on the card's inset. */}
      <ItemGroup variant="plain" size="md" className="-m-[var(--bh-item-md-padding-x)]">
        <Item>
          <ItemMedia variant="default">
            <Avatar size="lg"><AvatarImage src={wesam.portrait} alt="" /><AvatarFallback>W</AvatarFallback><AvatarStatus status="available" /></Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{name}</ItemTitle>
            <ItemDescription>{t("Sales lead · in the office", "قائد المبيعات · في المكتب")}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="icon-md" aria-label={t(`Call ${wesam.name}`, `اتصل بـ${wesam.nameAr}`)}><CallIcon aria-hidden="true" /></Button>
            <Button variant="outline" size="icon-md" aria-label={t(`Email ${wesam.name}`, `راسل ${wesam.nameAr}`)}><MailIcon aria-hidden="true" /></Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </SmallCard>
  )
}

export function BalanceCard() {
  const { t, n } = useLanguage()
  const title = t("Leave balance", "رصيد الإجازات")
  return (
    <SmallCard title={title}>
      <SmallHeading title={title} aside={<Badge color="neutral" badgeStyle="outline">{t("2026", n(2026).replace(/٬/g, ""))}</Badge>} />
      <div className="grid gap-[var(--bh-space-xxs-2)]">
        <strong className="bh-text-heading-lg-semibold tabular-nums text-[var(--bh-content-default)]">{t("12 days", `${n(12)} يوماً`)}</strong>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{t("left of 30 this year", `متبقية من ${n(30)} هذا العام`)}</span>
      </div>
      <Progress
        value={18}
        max={30}
        size="sm"
        labelPosition="none"
        aria-label={t("Days used", "الأيام المستخدمة")}
        getValueLabel={(value) => t(`${value} of 30 days used`, `${n(value)} من ${n(30)} يوماً مستخدمة`)}
      />
      <Button variant="soft">{t("Request time off", "اطلب إجازة")}</Button>
    </SmallCard>
  )
}

export function PayslipAlert() {
  const { t, dir } = useLanguage()
  // The library Alert on its own: it is already a surface.
  return (
    <div dir={dir}>
      <Alert
        status="success"
        title={t("Your November payslip is ready", "قسيمة راتب نوفمبر جاهزة")}
        description={t("Paid into your bank account this morning.", "أُودع الراتب في حسابك البنكي صباح اليوم.")}
        actions={[{ label: t("View payslip", "اعرض القسيمة"), onClick: () => {} }]}
      />
    </div>
  )
}
