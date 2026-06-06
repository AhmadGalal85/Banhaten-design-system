import { Input } from "@/components/ui/input"

export function InputDemo() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start gap-6">
        <Input />
        <Input state="filled" />
        <Input state="focused" />
        <Input state="error" />
        <Input state="disabled" />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <Input kind="shortcut" />
        <Input kind="add-on" />
        <Input kind="inline-add-on" />
        <Input kind="tags" state="filled" />
        <Input kind="inline-tags" state="filled" />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <Input kind="leading-dropdown" />
        <Input kind="trailing-dropdown" />
        <Input kind="leading-button" />
        <Input kind="trailing-button" />
        <Input kind="quantity" state="filled" valueText="1" />
        <Input kind="quantity-2" state="filled" valueText="1" />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <Input size="md" />
        <Input size="md" variant="soft" />
        <Input size="md" variant="soft" state="focused" />
        <Input size="md" variant="soft" state="error" />
      </div>

      <div dir="rtl" className="flex flex-wrap items-start gap-6">
        <Input rtl />
        <Input rtl state="filled" />
        <Input rtl state="error" />
        <Input rtl kind="inline-tags" state="filled" />
      </div>
    </div>
  )
}
