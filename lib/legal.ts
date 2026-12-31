export type LegalPage = {
  title: string
  description: string
  sections: { heading: string; body: string[] }[]
}

export const LEGAL_UPDATED = "December 29, 2026"

export const LEGAL: Record<string, LegalPage> = {
  privacy: {
    title: "Privacy",
    description: "What this site collects and why.",
    sections: [
      {
        heading: "Analytics",
        body: [
          "With your permission, Microsoft Clarity uses cookies, heatmaps and masked session recordings to show how people navigate this site. It receives page URLs and interaction data, including clicks, scrolls and visits to component and variation pages.",
          "We count actions such as copying a command, selecting a package manager and running an agent demo. Our custom events exclude clipboard contents, search text, prompts, action arguments and responses. Avoid entering sensitive information in demos or URLs.",
          "You can decline or change your choice here. Your browser stores your preference. We disable advertising storage for Clarity.",
        ],
      },
      {
        heading: "Your data",
        body: [
          "Ask us to see or delete what we hold about you by replying to any email from us.",
        ],
      },
    ],
  },
}
