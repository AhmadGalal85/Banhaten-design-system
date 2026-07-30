import {
  arabicSocialButtonMessages,
  SocialButton,
  type SocialPlatform,
} from "@/components/ui/social-button"

const socialPlatforms: SocialPlatform[] = [
  "apple",
  "facebook",
  "google",
  "linkedin",
  "twitter",
  "whatsapp",
]

export function SocialButtonDemo() {
  return (
    <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        {socialPlatforms.map((platform) => (
          <SocialButton key={platform} platform={platform} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        {socialPlatforms.map((platform) => (
          <SocialButton key={platform} platform={platform} variant="outline" />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        {socialPlatforms.map((platform) => (
          <SocialButton key={platform} platform={platform} size="icon" />
        ))}
      </div>

      <div dir="rtl" className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        {socialPlatforms.map((platform) => (
          <SocialButton
            key={platform}
            dir="rtl"
            messages={arabicSocialButtonMessages}
            platform={platform}
          />
        ))}
      </div>

      <div dir="rtl" className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        {socialPlatforms.map((platform) => (
          <SocialButton
            key={platform}
            dir="rtl"
            messages={arabicSocialButtonMessages}
            platform={platform}
            variant="outline"
          />
        ))}
      </div>
    </div>
  )
}
