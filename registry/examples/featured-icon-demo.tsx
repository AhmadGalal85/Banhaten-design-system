import { RocketLaunch as RocketLaunchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { FeaturedIcon } from "@/components/ui/featured-icon"

export function FeaturedIconDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
      <FeaturedIcon color="brand" size="lg" variant="circle-light">
        <RocketLaunchIcon />
      </FeaturedIcon>
      <FeaturedIcon color="brand" size="lg" variant="square-white">
        <RocketLaunchIcon />
      </FeaturedIcon>
      <FeaturedIcon color="brand" size="lg" variant="solid-circle">
        <RocketLaunchIcon />
      </FeaturedIcon>
      <FeaturedIcon color="brand" size="lg" variant="solid-square">
        <RocketLaunchIcon />
      </FeaturedIcon>
    </div>
  )
}
