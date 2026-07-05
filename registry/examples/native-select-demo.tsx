import { NativeSelect } from "@/components/ui/native-select"

export function NativeSelectDemo() {
  return (
    <NativeSelect
      label="Workspace"
      defaultValue="design"
      helperText="Native select for platform forms."
      options={[
        { label: "Design", value: "design" },
        { label: "Engineering", value: "engineering" },
        { label: "Operations", value: "operations" },
      ]}
    />
  )
}
