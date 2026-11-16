// The ten illustrated library portraits, in the same order as Figma's Avatar styles.
export const portraits = Array.from({ length: 10 }, (_, index) =>
  new URL(`../assets/avatars/avatar-${String(index + 1).padStart(2, "0")}.jpg`, import.meta.url).href
)
