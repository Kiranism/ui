import type { Metadata } from "next"

import { V1Landing } from "./_components/v1-landing"

const description =
  "Accessible React components powered by UI SDK behaviors and styled with Tailwind CSS. Designed for AI-first development."

export const metadata: Metadata = {
  title: "Agentic React UI Library",
  description,
}

export default function HomePage() {
  return <V1Landing description={description} />
}
