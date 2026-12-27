import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { LayoutDashboardIcon } from "lucide-react"

import { siteConfig } from "@/lib/site"

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <LayoutDashboardIcon className="size-5" />
          <span className="font-semibold">{siteConfig.name}</span>
        </>
      ),
    },
    githubUrl: siteConfig.links.github,
  }
}
