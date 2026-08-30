const TEMPLATE_ROUTE_PREFIX = "#templates-"

export function getTemplateIdFromHash(hash: string) {
  if (!hash.startsWith(TEMPLATE_ROUTE_PREFIX)) return null

  const id = hash.slice(TEMPLATE_ROUTE_PREFIX.length)
  return id || null
}

export function getTemplateHref(id: string) {
  return `${TEMPLATE_ROUTE_PREFIX}${id}`
}
