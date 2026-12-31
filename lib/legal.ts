export type LegalPage = {
  title: string
  description: string
  sections: { heading: string; body: string[] }[]
}

export const LEGAL_UPDATED = "December 31, 2026"

export const LEGAL: Record<string, LegalPage> = {
  privacy: {
    title: "Privacy",
    description: "What this site collects and why.",
    sections: [
      {
        heading: "Analytics",
        body: [
          "We use Microsoft Clarity to understand how people find and use our components. Clarity starts automatically and collects page URLs, clicks and scrolling activity for heatmaps and masked session recordings.",
          "We measure component searches, selected results, successful copies and agent demo actions. Our custom events use catalog names and omit free-form search text, clipboard contents, prompts and agent responses. Avoid entering sensitive information in demos or URLs.",
          "We ask Clarity to disable analytics and advertising storage. Microsoft services may still set cookies when the script loads. We continue to honor previous opt-outs saved in this browser.",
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
