import { Textarea } from "@/components/ui/textarea"

export function TextareaDemo() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start gap-6">
        <Textarea />
        <Textarea state="filled" />
        <Textarea hasError state="placeholder" />
        <Textarea state="focused" />
        <Textarea state="disabled" />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <Textarea type="tags" state="placeholder" />
        <Textarea type="tags" state="filled" />
        <Textarea type="tags" hasError state="filled" />
        <Textarea type="tags" state="focused" />
        <Textarea type="tags" state="disabled" />
      </div>

      <div dir="rtl" className="flex flex-wrap items-start gap-6">
        <Textarea rtl />
        <Textarea rtl state="filled" />
        <Textarea rtl hasError state="placeholder" />
        <Textarea rtl type="tags" state="filled" />
      </div>
    </div>
  )
}
