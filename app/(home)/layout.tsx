import { HomeLayout } from "fumadocs-ui/layouts/home"

import { siteConfig } from "@/lib/site"

import { RegistryHeader } from "./_components/registry-header"

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <HomeLayout
      githubUrl={siteConfig.links.github}
      themeSwitch={{ mode: "light-dark-system" }}
      nav={{
        title: (
          <>
            <svg
              viewBox="0 0 28 28"
              aria-hidden="true"
              className="size-7 text-foreground"
            >
              <rect width="28" height="28" rx="8" fill="currentColor" />
              <path
                d="M7 6h4v16H7zM11 14l6.5-8H22l-6.5 8 6.5 8h-4.5z"
                className="fill-background"
              />
            </svg>
            <span className="font-semibold">{siteConfig.name}</span>
          </>
        ),
      }}
      slots={{ header: RegistryHeader }}
      links={[
        { text: "Components", url: "/docs/components/input" },
        { text: "Variations", url: "/variations" },
        { text: "Showcase", url: "/showcase/overview" },
        { text: "Docs", url: "/docs" },
      ]}
    >
      {children}
    </HomeLayout>
  )
}
