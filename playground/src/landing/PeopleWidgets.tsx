import * as React from "react"
import {
  Add as AddIcon,
  Celebration as CelebrationIcon,
  Check as CheckIcon,
  Group as GroupIcon,
  Mail as MailIcon,
  PersonAdd as PersonAddIcon,
  PieChart as PieChartIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataChart } from "@/components/ui/data-chart"
import type { ChartSpec } from "@/components/ui/chart-options"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Tag } from "@/components/ui/tag"
import { castPortrait } from "../lib/portraits"
import { DemoStatus, Section, useLanguage, Widget, WidgetFooter } from "./widget"
import { portraits } from "./portraits"

export function PeopleSection() {
  const { t } = useLanguage()
  return (
    <Section id="people" title={t("People and teams", "الأفراد والفرق")} description={t("Profiles, teams and the people behind the work.", "الملفات الشخصية والفرق والأشخاص خلف العمل.")}>
      <ProfileWidget />
      <TeamWidget />
      <WelcomeWidget />
      <HeadcountWidget />
    </Section>
  )
}

export function ProfileWidget() {
  const { t, n } = useLanguage()
  const [following, setFollowing] = React.useState(false)
  const name = t("Zeina Farouk", "زينة فاروق")

  return (
    <Widget title={name} customHeader>
      <div className="flex items-start justify-between gap-[var(--bh-space-xl-12)]">
        <Avatar size="4xl">
          <AvatarImage src={castPortrait(name)} alt="" />
          <AvatarFallback>{t("ZF", "ز ف")}</AvatarFallback>
          <AvatarStatus status="available" />
        </Avatar>
        <Badge color="green" badgeStyle="light" type="dot">{t("Available", "متاحة")}</Badge>
      </div>
      <div className="grid gap-[var(--bh-space-xxs-2)]">
        <p aria-hidden="true" className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{name}</p>
        <p className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{t("Marketing lead · Banha", "رئيسة التسويق · بنها")}</p>
      </div>
      <ul className="flex flex-wrap gap-[var(--bh-space-sm-6)]" aria-label={t("Skills", "المهارات")}>
        {[["Campaigns", "الحملات"], ["Social media", "التواصل الاجتماعي"], ["Arabic copy", "المحتوى العربي"]].map(([en, ar]) => (
          <li key={en}><Tag size="xs">{t(en, ar)}</Tag></li>
        ))}
      </ul>
      <dl className="grid grid-cols-3 gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-neutral-subtle)] p-[var(--bh-space-xl-12)]">
        {[[24, "Projects", "مشروعاً"], [1280 + Number(following), "Followers", "متابعاً"], [6, "Years", "سنوات"]].map(([value, en, ar]) => (
          <div key={en} className="grid gap-[var(--bh-space-xxs-2)]">
            <dt className="bh-text-body-2xs-regular text-[var(--bh-content-muted)]">{t(String(en), String(ar))}</dt>
            <dd className="bh-text-body-lg-semibold tabular-nums text-[var(--bh-content-default)]">{n(Number(value))}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] gap-[var(--bh-space-md-8)]">
        <Button variant={following ? "outline" : "default"} aria-pressed={following} onClick={() => setFollowing(!following)}>
          {following ? <CheckIcon aria-hidden="true" /> : <AddIcon aria-hidden="true" />}
          {following ? t("Following", "تتابعها") : t("Follow", "متابعة")}
        </Button>
        <Button variant="outline" size="icon" aria-label={t("Message Zeina", "راسل زينة")}><MailIcon aria-hidden="true" /></Button>
      </div>
    </Widget>
  )
}

export function TeamWidget() {
  const { t, n } = useLanguage()
  const [invited, setInvited] = React.useState(false)
  const members = [
    { name: t("Menna Hassan", "منة حسن"), role: t("Engineering manager", "مديرة الهندسة"), src: castPortrait("Menna Hassan"), badge: <Badge color="purple" badgeStyle="light" size="xs">{t("Lead", "قائدة")}</Badge> },
    { name: t("Ahmed Galal", "أحمد جلال"), role: t("Product designer", "مصمم منتجات"), src: castPortrait("Ahmed Galal") },
    { name: t("Malek Adel", "مالك عادل"), role: t("Frontend engineer", "مهندس واجهات"), src: castPortrait("Malek Adel"), badge: <Badge color="amber" badgeStyle="light" size="xs">{t("On leave", "في إجازة")}</Badge> },
    ...(invited ? [{ name: t("Seif Mahmoud", "سيف محمود"), role: t("Invited · demo", "مدعو · تجربة"), src: castPortrait("Seif Mahmoud") }] : []),
  ]

  return (
    <Widget icon={GroupIcon} hue="blue" title={t("Product team", "فريق المنتج")} description={t(`${n(members.length)} people · Banha office`, `${n(members.length)} أشخاص · مكتب بنها`)}>
      <ItemGroup aria-label={t("Team members", "أعضاء الفريق")} className="-mx-[var(--bh-space-md-8)]" variant="plain">
        {members.map((member) => (
          <Item key={member.name} role="listitem" className="bg-[var(--bh-bg-raised)] hover:bg-[var(--bh-bg-raised-hover)]">
            <ItemMedia variant="default">
              <Avatar size="md"><AvatarImage src={member.src} alt="" /><AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback></Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{member.name}</ItemTitle>
              <ItemDescription>{member.role}</ItemDescription>
            </ItemContent>
            {member.badge && <ItemActions>{member.badge}</ItemActions>}
          </Item>
        ))}
      </ItemGroup>
      <div className="mt-auto grid gap-[var(--bh-space-md-8)]">
        <Button variant="outline" disabled={invited} onClick={() => setInvited(true)}>
          {invited ? <CheckIcon aria-hidden="true" /> : <PersonAddIcon aria-hidden="true" />}
          {invited ? t("Invite sent", "أُرسلت الدعوة") : t("Invite teammate", "دعوة زميل")}
        </Button>
        <DemoStatus className="text-center">{invited ? t("Seif joined this preview.", "انضم سيف إلى هذه المعاينة.") : t("Demo only · nothing is sent", "تجربة فقط · لا يُرسل شيء")}</DemoStatus>
      </div>
    </Widget>
  )
}

export function WelcomeWidget() {
  const { t, n } = useLanguage()
  const [sent, setSent] = React.useState(false)
  // Wesam, Salma, Seif and Farida: no other widget on the page shows them as long-standing teammates.
  const joiners = [portraits[4], portraits[5], portraits[8], portraits[9]]

  return (
    <Widget
      icon={CelebrationIcon}
      hue="purple"
      title={t("New this month", "انضموا هذا الشهر")}
      description={t("Say hello to the people who joined.", "رحّب بمن انضم إلينا.")}
    >
      <AvatarGroup aria-label={t("Seven new joiners", "سبعة موظفين جدد")}>
        {joiners.map((src, index) => (
          <Avatar key={index} size="lg"><AvatarImage src={src} alt="" /><AvatarFallback>{n(index + 1)}</AvatarFallback></Avatar>
        ))}
        <AvatarGroupCount size="lg">{`+${n(3)}`}</AvatarGroupCount>
      </AvatarGroup>
      <div className="grid gap-[var(--bh-space-xxs-2)]">
        <strong className="bh-text-heading-lg-semibold tabular-nums text-[var(--bh-content-default)]">{n(7)}</strong>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{t("joined across 4 teams in November", "انضموا إلى ٤ فرق في نوفمبر")}</span>
      </div>
      <div className="mt-auto grid gap-[var(--bh-space-md-8)]">
        <Button variant={sent ? "outline" : "default"} aria-pressed={sent} onClick={() => setSent(!sent)}>
          {sent ? <CheckIcon aria-hidden="true" /> : <CelebrationIcon aria-hidden="true" />}
          {sent ? t("Welcome sent", "أُرسل الترحيب") : t("Send a welcome", "أرسل ترحيباً")}
        </Button>
        <DemoStatus className="text-center">{t("Demo only · nothing is sent", "تجربة فقط · لا يُرسل شيء")}</DemoStatus>
      </div>
    </Widget>
  )
}

export function HeadcountWidget() {
  const { t, n } = useLanguage()
  const teams = [
    { label: t("Engineering", "الهندسة"), value: 64 },
    { label: t("Operations", "العمليات"), value: 38 },
    { label: t("Sales", "المبيعات"), value: 26 },
    { label: t("People", "الموارد البشرية"), value: 14 },
  ]
  const total = teams.reduce((sum, team) => sum + team.value, 0)
  const spec: ChartSpec = {
    family: "pie", variant: "donut", legend: false, labels: "none",
    data: teams.map((team) => ({ name: team.label, value: team.value })),
    series: [{ key: "value", label: t("Headcount", "عدد الموظفين") }],
  }

  return (
    <Widget icon={PieChartIcon} hue="aqua" title={t("Headcount", "عدد الموظفين")} description={t("By department", "حسب القسم")}>
      <div className="relative">
        <DataChart spec={spec} className="h-[var(--bh-space-17xl-288)] max-h-[200px]" label={t("Headcount by department", "عدد الموظفين حسب القسم")} description={teams.map((team) => `${team.label} ${team.value}`).join(", ")} />
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <strong className="bh-text-heading-md-semibold tabular-nums text-[var(--bh-content-default)]">{n(total)}</strong>
          <span className="bh-text-body-2xs-regular text-[var(--bh-content-muted)]">{t("people", "موظفاً")}</span>
        </div>
      </div>
      <ul className="grid gap-[var(--bh-space-md-8)]">
        {teams.map((team, index) => (
          <li key={team.label} className="flex items-center gap-[var(--bh-space-md-8)] bh-text-body-sm-regular">
            <span aria-hidden="true" className="size-[var(--bh-space-md-8)] rounded-[var(--bh-radius-full)]" style={{ background: `var(--bh-chart-${index + 1})` }} />
            <span className="flex-1 text-[var(--bh-content-default)]">{team.label}</span>
            <span className="tabular-nums text-[var(--bh-content-muted)]">{n(team.value)}</span>
          </li>
        ))}
      </ul>
      <WidgetFooter><span>{t("Illustrative data", "بيانات توضيحية")}</span></WidgetFooter>
    </Widget>
  )
}
