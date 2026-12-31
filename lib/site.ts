export const siteConfig = {
  name: "kiranism/ui",
  description:
    "A UI SDK component library for React, styled with Tailwind CSS. Try accessible components in Agent View and install the source with shadcn.",
  // Canonical origin of the deployed registry. Install URLs are built from it.
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://ui.kiranism.dev",
  namespace: "@kiranism",
  links: {
    github: "https://github.com/Kiranism/ui",
    starter: "https://github.com/Kiranism/next-shadcn-dashboard-starter",
    dashboard:
      process.env.NEXT_PUBLIC_DASHBOARD_URL?.trim() ||
      "https://shadcn-dashboard.kiranism.dev/dashboard/overview",
  },
}

export function registryItemUrl(name: string) {
  return `${siteConfig.url}/r/${name}.json`
}
