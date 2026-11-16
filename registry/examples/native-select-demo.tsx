import { NativeSelect } from "@/components/ui/native-select"

export function NativeSelectDemo() {
  return (
    <NativeSelect
      label="Department"
      defaultValue="design"
      helperText="Your team at Atrib Labs."
      options={[
        { label: "Design", value: "design" },
        { label: "Engineering", value: "engineering" },
        { label: "Operations", value: "operations" },
      ]}
    />
  )
}
