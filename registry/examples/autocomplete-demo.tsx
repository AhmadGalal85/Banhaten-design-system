import { Autocomplete } from "@/components/ui/autocomplete"

const peopleOptions = [
  {
    value: "ahmed",
    label: "Ahmed Galal",
    addonText: "Design system",
    itemType: "avatar" as const,
    keywords: ["foundations", "tokens"],
  },
  {
    value: "nora",
    label: "Nora Ali",
    addonText: "Product",
    itemType: "avatar" as const,
    keywords: ["roadmap", "research"],
  },
  {
    value: "layla",
    label: "Layla Hassan",
    addonText: "Engineering",
    itemType: "avatar" as const,
    keywords: ["frontend", "platform"],
  },
  {
    value: "omar",
    label: "Omar Saleh",
    addonText: "Unavailable",
    itemType: "avatar" as const,
    disabled: true,
  },
]

const projectOptions = [
  { value: "tokens", label: "Token audit", addonText: "In review", itemType: "dot" as const },
  { value: "inputs", label: "Input system", addonText: "Ready", itemType: "dot" as const },
  { value: "tables", label: "Table promotion", addonText: "Planned", itemType: "dot" as const },
  { value: "forms", label: "Form patterns", addonText: "Discovery", itemType: "dot" as const },
]

const rtlOptions = [
  {
    value: "ahmed",
    label: "أحمد جلال",
    addonText: "النظام",
    itemType: "avatar" as const,
  },
  {
    value: "nora",
    label: "نورا علي",
    addonText: "المنتج",
    itemType: "avatar" as const,
  },
  {
    value: "layla",
    label: "ليلى حسن",
    addonText: "الهندسة",
    itemType: "avatar" as const,
  },
]

export function AutocompleteDemo() {
  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-start gap-6">
        <Autocomplete
          defaultOpen
          defaultValue="ahmed"
          helperText="Search by name, team, or keyword."
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />

        <Autocomplete
          defaultOpen
          label="Project"
          options={projectOptions}
          placeholder="Search projects"
          variant="soft"
        />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <Autocomplete
          defaultOpen
          defaultValue={["tokens", "inputs"]}
          helperText="Selected values render with the Tag component."
          label="Related work"
          options={projectOptions}
          placeholder="Add projects"
          selectionMode="multiple"
        />

        <Autocomplete
          errorMessage="Choose at least one reviewer."
          label="Reviewer"
          options={peopleOptions}
          placeholder="Search reviewers"
          state="error"
        />
      </div>

      <div dir="rtl" className="flex flex-wrap items-start gap-6">
        <Autocomplete
          defaultOpen
          defaultValue="nora"
          dir="rtl"
          helperText="ابحث بالاسم أو الفريق."
          label="المالك"
          options={rtlOptions}
          placeholder="ابحث عن شخص"
        />
      </div>
    </div>
  )
}
