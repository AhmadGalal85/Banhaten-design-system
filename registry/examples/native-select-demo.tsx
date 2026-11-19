import { NativeSelect } from "@/components/ui/native-select"

export function NativeSelectDemo() {
  return (
    <NativeSelect
      label="Department"
      defaultValue="design"
      helperText="The team you work with most."
      options={[
        { label: "Design", value: "design" },
        { label: "Engineering", value: "engineering" },
        { label: "Operations", value: "operations" },
      ]}
    />
  )
}
