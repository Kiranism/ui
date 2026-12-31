import type { MetadataRoute } from "next"
import { absolute } from "@/lib/discovery"
import { source } from "@/lib/source"
import { variations } from "@/registry/__index__"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/variations",
    "/showcase/overview",
    ...source.getPages().map((page) => page.url),
    ...variations.map((item) => `/variation-preview/${item.name}`),
  ].map((path) => ({ url: absolute(path) }))
}
