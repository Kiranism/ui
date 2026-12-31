import type { Metadata } from "next"
import { siteConfig } from "./site"

export const absolute = (path: string) => new URL(path, siteConfig.url).href

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  markdown = false
): Metadata {
  const url = absolute(path)
  const branded = `${title} | ${siteConfig.name}`
  const image = absolute("/social-card.png")
  return {
    title: { absolute: branded },
    description,
    alternates: {
      canonical: url,
      ...(markdown && { types: { "text/markdown": absolute(`${path}.md`) } }),
    },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: branded,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "kiranism/ui React components and variations for UI SDK",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: branded,
      description,
      images: [image],
    },
  }
}

export function breadcrumb(links: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...links].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absolute(path),
    })),
  }
}
