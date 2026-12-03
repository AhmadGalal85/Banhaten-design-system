import { earlierCovers } from "./covers"
import { productCovers } from "./product-covers"

/** Every cover: the Product family first, then the earlier directions. */
export const covers = [...productCovers, ...earlierCovers]

export { earlierCovers, productCovers }

export function getCover(id: string) {
  return covers.find((cover) => cover.id === id)
}
