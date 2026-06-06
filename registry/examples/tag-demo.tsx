import { PlusIcon } from "lucide-react"

import { Tag } from "@/components/ui/tag"

export function TagDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Tag>Label</Tag>
      <Tag state="hover">Hover</Tag>
      <Tag state="active">Active</Tag>
      <Tag state="focused">Focused</Tag>
      <Tag state="disabled">Disabled</Tag>
      <Tag showCloseButton>Label</Tag>
      <Tag type="dot" showCloseButton>
        Live
      </Tag>
      <Tag type="flag" showCloseButton>
        Egypt
      </Tag>
      <Tag type="avatar" avatar="AG" showCloseButton>
        Ahmed
      </Tag>
      <Tag type="icon" icon={<PlusIcon aria-hidden="true" />} showCloseButton>
        Add
      </Tag>
      <Tag dir="rtl" showCloseButton>
        ملصق
      </Tag>
    </div>
  )
}
