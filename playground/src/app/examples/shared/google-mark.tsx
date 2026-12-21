// Google Identity artwork: https://developers.google.com/identity/branding-guidelines
const googleMark = new URL("../../../assets/images/google-mark.png", import.meta.url).href

export function GoogleMark({ alt = "Google", className = "size-6" }: { alt?: string; className?: string }) {
  return <img src={googleMark} alt={alt} className={`shrink-0 object-contain ${className}`} />
}
