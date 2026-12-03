import { CompanyLogo, type CompanyLogoName } from "@/components/ui/company-logo"

const companies: { logo: CompanyLogoName; name: string }[] = [
  { logo: "logo01", name: "Banha Labs" },
  { logo: "logo04", name: "Nile Freight" },
  { logo: "logo09", name: "Delta Studio" },
  { logo: "default", name: "New vendor" },
]

export function CompanyLogoDemo() {
  return (
    <ul className="flex flex-col gap-[var(--bh-space-xl-12)]">
      {companies.map((company) => (
        <li
          className="flex items-center gap-[var(--bh-space-md-8)] text-sm text-[var(--bh-content-default)]"
          key={company.name}
        >
          <CompanyLogo logo={company.logo} size="lg" />
          {company.name}
        </li>
      ))}
    </ul>
  )
}
