import { arabicAutocompleteMessages, Autocomplete } from "@/components/ui/autocomplete"
import { SelectItemAvatar } from "@/components/ui/select"

// Each person shows their own library portrait.
const portraitByValue: Record<string, string> = {
  ahmed: new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href,
  nora: new URL("../assets/avatars/avatar-04.jpg", import.meta.url).href,
  layla: new URL("../assets/avatars/avatar-10.jpg", import.meta.url).href,
  omar: new URL("../assets/avatars/avatar-07.jpg", import.meta.url).href,
}

function withPortraits<T extends { value: string }>(options: T[]) {
  return options.map((option) => ({
    ...option,
    media: <SelectItemAvatar src={portraitByValue[option.value]} />,
  }))
}

const peopleOptions = withPortraits([
  {
    value: "ahmed",
    label: "Ahmed Galal",
    addonText: "Design system",
    itemType: "avatar" as const,
    keywords: ["foundations", "tokens"],
  },
  {
    value: "nora",
    label: "Laila Mansour",
    addonText: "People & HR",
    itemType: "avatar" as const,
    keywords: ["leave", "payroll"],
  },
  {
    value: "layla",
    label: "Farida Mostafa",
    addonText: "Support",
    itemType: "avatar" as const,
    keywords: ["tickets", "customers"],
  },
  {
    value: "omar",
    label: "Naguib Fawzy",
    addonText: "On leave",
    itemType: "avatar" as const,
    disabled: true,
  },
])

// Projects, each with its status.
const projectOptions = [
  { value: "tokens", label: "Website redesign", addonText: "In review", itemType: "dot" as const },
  { value: "inputs", label: "Clinic booking app", addonText: "Ready", itemType: "dot" as const },
  { value: "tables", label: "Banha bookshop site", addonText: "Planned", itemType: "dot" as const },
  { value: "forms", label: "Support chat", addonText: "Discovery", itemType: "dot" as const },
]

const rtlOptions = withPortraits([
  {
    value: "ahmed",
    label: "أحمد جلال",
    addonText: "نظام التصميم",
    keywords: ["نظام التصميم"],
    itemType: "avatar" as const,
  },
  {
    value: "nora",
    label: "ليلى منصور",
    addonText: "الموارد البشرية",
    keywords: ["الموارد البشرية"],
    itemType: "avatar" as const,
  },
  {
    value: "layla",
    label: "فريدة مصطفى",
    addonText: "الدعم",
    keywords: ["الدعم"],
    itemType: "avatar" as const,
  },
])

export function AutocompleteDemo() {
  return (
    <div className="grid w-full gap-[var(--bh-space-4xl-20)] lg:grid-cols-2">
      <div className="grid min-w-0 content-start gap-[var(--bh-space-4xl-20)]">
        <Autocomplete
          className="mb-[var(--bh-space-13xl-160)]"
          defaultOpen
          defaultValue="ahmed"
          helperText="Search by name, team, or keyword."
          label="Owner"
          options={peopleOptions}
          placeholder="Search people"
        />

        <Autocomplete
          defaultValue={["tokens", "inputs"]}
          helperText="Selected values render with the Tag component."
          label="Projects"
          options={projectOptions}
          placeholder="Add projects"
          selectionMode="multiple"
        />
      </div>

      <div className="grid min-w-0 content-start gap-[var(--bh-space-4xl-20)]">
        <Autocomplete
          label="Project"
          options={projectOptions}
          placeholder="Search projects"
          variant="soft"
        />

        <div dir="rtl" lang="ar" className="min-w-0">
          <Autocomplete
            className="pb-[var(--bh-space-13xl-160)] lg:pb-0"
            defaultOpen
            defaultValue="nora"
            dir="rtl"
            messages={arabicAutocompleteMessages}
            helperText="ابحث بالاسم أو الفريق."
            label="المالك"
            options={rtlOptions}
            placeholder="ابحث عن شخص"
          />
        </div>
      </div>
    </div>
  )
}
