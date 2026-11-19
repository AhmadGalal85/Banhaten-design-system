// The ten illustrated library portraits, in the same order as Figma's Avatar styles:
// odd files are Avatar/Male/01-05 and even files Avatar/Female/01-05, so consecutive
// picks alternate between men and women. Lives outside src/assets, which mirrors
// registry/assets file for file.
export const portraits = [
  new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-02.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-03.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-04.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-05.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-06.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-07.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-08.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-09.jpg", import.meta.url).href,
  new URL("../assets/avatars/avatar-10.jpg", import.meta.url).href,
] as const

// Wraps around, so lists longer than ten people still get a portrait each.
export function portrait(index: number) {
  const count = portraits.length
  return portraits[((index % count) + count) % count]
}

// The Banha cast: one person per portrait, the same names as the Figma library.
// Ahmed Galal is the main avatar.
export const cast = [
  { name: "Ahmed Galal", nameAr: "أحمد جلال", role: "Product designer", email: "ahmed@ahmedgalal.com" },
  { name: "Menna Hassan", nameAr: "منة حسن", role: "Engineering manager", email: "menna@banhaten.com" },
  { name: "Malek Adel", nameAr: "مالك عادل", role: "Frontend engineer", email: "malek@banhaten.com" },
  { name: "Laila Mansour", nameAr: "ليلى منصور", role: "People & HR lead", email: "laila@banhaten.com" },
  { name: "Wesam Tarek", nameAr: "وسام طارق", role: "Sales lead", email: "wesam@banhaten.com" },
  { name: "Salma Nabil", nameAr: "سلمى نبيل", role: "Data analyst", email: "salma@banhaten.com" },
  { name: "Naguib Fawzy", nameAr: "نجيب فوزي", role: "Head of operations", email: "naguib@banhaten.com" },
  { name: "Zeina Farouk", nameAr: "زينة فاروق", role: "Marketing lead", email: "zeina@banhaten.com" },
  { name: "Seif Mahmoud", nameAr: "سيف محمود", role: "Backend engineer", email: "seif@banhaten.com" },
  { name: "Farida Mostafa", nameAr: "فريدة مصطفى", role: "Customer support", email: "farida@banhaten.com" },
].map((person, index) => ({ ...person, portrait: portraits[index] }))

export type CastMember = (typeof cast)[number]

// Finds a cast member by full or first name, in English or Arabic.
export function castMember(name: string): CastMember | undefined {
  const value = name.trim()
  return cast.find(
    (person) =>
      person.name === value ||
      person.nameAr === value ||
      person.name.split(" ")[0] === value ||
      person.nameAr.split(" ")[0] === value
  )
}

// The portrait that belongs to a name, or a wrapped index for anyone else.
export function castPortrait(name: string, fallbackIndex = 0) {
  return castMember(name)?.portrait ?? portrait(fallbackIndex)
}

// The shipped path of a name's portrait, for code samples. The package ships the
// portraits as assets/avatars/avatar-01.jpg to avatar-10.jpg, served from /avatars.
export function castPortraitPath(name: string, fallbackIndex = 0) {
  const member = castMember(name)
  const count = portraits.length
  const index = member
    ? cast.indexOf(member)
    : ((fallbackIndex % count) + count) % count
  return `/avatars/avatar-${String(index + 1).padStart(2, "0")}.jpg`
}
