import { Banner } from "@/components/ui/expanded/Banner"
import { BannerBoard as ExpandedBannerBoard } from "@/components/ui/expanded/BannerBoard"

export function BannerDemo() {
  return (
    <div className="grid gap-6">
      <Banner />
      <Banner type="input" />
      <ExpandedBannerBoard />
    </div>
  )
}
