import { CompanyLogo, type CompanyLogoName } from "@/components/ui/company-logo"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const companies: { logo: CompanyLogoName; name: string }[] = [
  { logo: "logo01", name: "Banha Labs" },
  { logo: "logo04", name: "Nile Freight" },
  { logo: "logo09", name: "Delta Studio" },
  { logo: "default", name: "New vendor" },
]

const logos: CompanyLogoName[] = [
  "default",
  "logo01",
  "logo02",
  "logo03",
  "logo04",
  "logo05",
  "logo07",
  "logo08",
  "logo09",
  "logo10",
  "logo11",
]

const itemClass =
  "flex items-center gap-[var(--bh-space-md-8)] text-sm text-[var(--bh-content-default)]"

const baseCode = `<ul className="flex flex-col gap-[var(--bh-space-xl-12)]">
  {[
    { logo: "logo01", name: "Banha Labs" },
    { logo: "logo04", name: "Nile Freight" },
    { logo: "logo09", name: "Delta Studio" },
    { logo: "default", name: "New vendor" },
  ].map((company) => (
    <li className="flex items-center gap-[var(--bh-space-md-8)] text-sm" key={company.name}>
      <CompanyLogo logo={company.logo} size="lg" />
      {company.name}
    </li>
  ))}
</ul>`

export function CompanyLogoPage() {
  return (
    <ComponentDocPage
      componentId="company-logo"
      title="Company Logo"
      description="Fictional company marks and a neutral placeholder for vendors, customers and workspaces."
      base={{
        children: (
          <ul className="flex flex-col gap-[var(--bh-space-xl-12)]">
            {companies.map((company) => (
              <li className={itemClass} key={company.name}>
                <CompanyLogo logo={company.logo} size="lg" />
                {company.name}
              </li>
            ))}
          </ul>
        ),
        code: baseCode,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "logos",
    title: "Logos",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
  <CompanyLogo size="xl" />
  <CompanyLogo logo="logo01" size="xl" />
  <CompanyLogo logo="logo02" size="xl" />
  <CompanyLogo logo="logo03" size="xl" />
  <CompanyLogo logo="logo04" size="xl" />
  <CompanyLogo logo="logo05" size="xl" />
  <CompanyLogo logo="logo07" size="xl" />
  <CompanyLogo logo="logo08" size="xl" />
  <CompanyLogo logo="logo09" size="xl" />
  <CompanyLogo logo="logo10" size="xl" />
  <CompanyLogo logo="logo11" size="xl" />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        {logos.map((logo) => (
          <CompanyLogo key={logo} logo={logo} size="xl" />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
  <CompanyLogo logo="logo08" size="xs" />
  <CompanyLogo logo="logo08" size="sm" />
  <CompanyLogo logo="logo08" size="md" />
  <CompanyLogo logo="logo08" size="lg" />
  <CompanyLogo logo="logo08" size="xl" />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <CompanyLogo logo="logo08" size="xs" />
        <CompanyLogo logo="logo08" size="sm" />
        <CompanyLogo logo="logo08" size="md" />
        <CompanyLogo logo="logo08" size="lg" />
        <CompanyLogo logo="logo08" size="xl" />
      </div>
    ),
  },
  {
    id: "labelled",
    title: "Logo only",
    description: "Without a visible name, give the logo one with aria-label.",
    code: `<CompanyLogo aria-label="Banha Labs" logo="logo01" size="xl" />`,
    children: <CompanyLogo aria-label="Banha Labs" logo="logo01" size="xl" />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<ul dir="rtl" className="flex flex-col gap-[var(--bh-space-xl-12)]">
  <li className="flex items-center gap-[var(--bh-space-md-8)] text-sm">
    <CompanyLogo logo="logo01" size="lg" />
    مختبرات بنها
  </li>
  <li className="flex items-center gap-[var(--bh-space-md-8)] text-sm">
    <CompanyLogo size="lg" />
    مورد جديد
  </li>
</ul>`,
    children: (
      <ul className="flex flex-col gap-[var(--bh-space-xl-12)]" dir="rtl">
        <li className={itemClass}>
          <CompanyLogo logo="logo01" size="lg" />
          مختبرات بنها
        </li>
        <li className={itemClass}>
          <CompanyLogo size="lg" />
          مورد جديد
        </li>
      </ul>
    ),
  },
]
