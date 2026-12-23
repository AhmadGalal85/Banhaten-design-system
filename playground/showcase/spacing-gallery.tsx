import * as React from "react"

const sources = import.meta.glob("../src/assets/images/*.jpg", { eager: true, import: "default", query: "?url" })

export const colors = [
  ["Blue", "أزرق", "blue-400"], ["Pink", "وردي", "rose-300"], ["Green", "أخضر", "green-500"],
  ["Orange", "برتقالي", "orange-400"], ["Gray", "رمادي", "gray-dark-800"],
] as const

// Subject and dominant color are searchable in both directions.
const collection: [string, string, string, typeof colors[number][0]][] = [
  ["art-02", "Architecture", "عمارة", "Orange"],
  ["nature-03", "Flowers", "زهور", "Blue"],
  ["art-14", "Landscape", "طبيعة", "Pink"],
  ["art-19", "Galaxy", "مجرة", "Blue"],
  ["nature-12", "Leaves", "أوراق", "Green"],
  ["art-09", "Architecture", "عمارة", "Gray"],
  ["art-16", "Oranges", "برتقال", "Orange"],
  ["nature-04", "Flowers", "زهور", "Blue"],
  ["art-24", "Architecture", "عمارة", "Blue"],
  ["art-13", "Landscape", "طبيعة", "Orange"],
  ["art-20", "Flowers", "زهور", "Green"],
  ["nature-01", "Flowers", "زهور", "Orange"],
  ["art-06", "Architecture", "عمارة", "Gray"],
  ["art-17", "Flowers", "زهور", "Green"],
  ["art-25", "Architecture", "عمارة", "Pink"],
  ["nature-08", "Flowers", "زهور", "Pink"],
  ["art-12", "Landscape", "طبيعة", "Blue"],
  ["art-05", "Architecture", "عمارة", "Orange"],
  ["nature-18", "Flowers", "زهور", "Pink"],
  ["art-18", "Landscape", "طبيعة", "Green"],
  ["art-27", "Landscape", "طبيعة", "Pink"],
  ["art-04", "Architecture", "عمارة", "Orange"],
  ["nature-10", "Flowers", "زهور", "Gray"],
  ["art-23", "Architecture", "عمارة", "Blue"],
  ["art-15", "Landscape", "طبيعة", "Orange"],
  ["nature-14", "Dandelion", "هندباء", "Green"],
  ["art-11", "Landscape", "طبيعة", "Blue"],
  ["art-07", "Architecture", "عمارة", "Orange"],
  ["nature-11", "Flowers", "زهور", "Pink"],
  ["art-08", "Architecture", "عمارة", "Gray"],
]

export function searchSaves(text: string, color: string, artOnly: boolean) {
  const words = text.trim().toLowerCase().split(/\s+/)
  return collection.filter(([file, en, ar, hue]) => {
    if (artOnly && !file.startsWith("art")) return false
    if (color && color !== hue) return false
    const keywords = [en, ar, hue, colors.find(item => item[0] === hue)?.[1],
      file.startsWith("art") ? "art illustration رسم" : "nature photo صورة"].join(" ").toLowerCase()
    return words.every(word => keywords.includes(word))
  })
}

export function Gallery({ matches, wireframe, rtl }: {
  matches: typeof collection; wireframe: boolean; rtl: boolean
}) {
  const wall = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => { wall.current!.scrollTop = 0 }, [matches])
  return (
    <div className="ss-gallery" ref={wall} role="region" tabIndex={0} aria-label="Saved images" data-wire={wireframe}>
      <div>
        {matches.map(([name, en, ar]) => (
          <div key={name} className="ss-tile">
            {!wireframe && <img loading="lazy" alt={rtl ? ar : en} src={sources["../src/assets/images/" + name + ".jpg"] as string} />}
          </div>
        ))}
      </div>
    </div>
  )
}
