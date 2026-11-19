import { PageHeader } from "@/components/ui/expanded/PageHeader"

export function PageHeaderDemo() {
  return (
    <PageHeader
      actions={[{ label: "Export" }, { label: "Invite people" }]}
      breadcrumbLabel="Breadcrumb"
      breadcrumbs={[
        { label: "Atrib Labs" },
        { label: "People" },
        { label: "Team members", current: true },
      ]}
      description="24 people in our Banha studio. Invite people or change their roles."
      metaInfo="Updated today at 09:30"
      tabs={{ ariaLabel: "Page sections", items: ["All", "Design", "Engineering"] }}
      title="Team members"
    />
  )
}
