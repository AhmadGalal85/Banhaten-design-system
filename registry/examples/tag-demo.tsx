import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Tag } from "@/components/ui/tag"

const avatarUrl = new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href

export function TagDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Tag>Design</Tag>
      <Tag state="active">Active</Tag>
      <Tag state="disabled">Disabled</Tag>
      <Tag closeLabel="Remove tag" showCloseButton>Hybrid</Tag>
      <Tag closeLabel="Remove tag" type="dot" showCloseButton>
        Online
      </Tag>
      <Tag closeLabel="Remove tag" type="flag" showCloseButton>
        Egypt
      </Tag>
      <Tag
        closeLabel="Remove tag"
        type="avatar"
        avatar={<img alt="" className="size-full object-cover" src={avatarUrl} />}
        showCloseButton
      >
        Ahmed
      </Tag>
      <Tag closeLabel="Remove tag" type="icon" icon={<AddIcon aria-hidden="true" />} showCloseButton>
        Add
      </Tag>
      <Tag closeLabel={"إزالة وسم"} dir="rtl" showCloseButton>
        تصميم
      </Tag>
    </div>
  )
}
