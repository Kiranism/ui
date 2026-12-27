export type LegalPage = {
  title: string
  description: string
  sections: { heading: string; body: string[] }[]
}

export const LEGAL_UPDATED = "December 13, 2026"

export const LEGAL: Record<string, LegalPage> = {
  privacy: {
    title: "Privacy",
    description: "What this site collects and why.",
    sections: [
      {
        heading: "Analytics",
        body: [
          "The site may count page views and button clicks without cookies that identify you. We don't sell data or use it for ads.",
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
