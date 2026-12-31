import { StructuredData } from "@/components/structured-data"
import { absolute, pageMetadata } from "@/lib/discovery"
import { siteConfig } from "@/lib/site"
import { V1Landing } from "./_components/v1-landing"

const description =
  "Accessible React components powered by UI SDK behaviors and styled with Tailwind CSS. Designed for AI-first development."

export const metadata = pageMetadata(
  "/",
  "React UI SDK Components and shadcn Registry",
  description
)

export default function HomePage() {
  return (
    <>
      <StructuredData
        graph={[
          {
            "@type": "WebSite",
            name: siteConfig.name,
            alternateName: "Kiranism UI",
            url: absolute("/"),
            description,
          },
          {
            "@type": "SoftwareSourceCode",
            name: siteConfig.name,
            url: absolute("/"),
            description,
            codeRepository: siteConfig.links.github,
            programmingLanguage: "TypeScript",
            runtimePlatform: "React",
            license: `${siteConfig.links.github}/blob/main/LICENSE`,
            softwareRequirements:
              "shadcn/ui with the UI SDK base and Tailwind CSS",
          },
        ]}
      />
      <V1Landing description={description} />
    </>
  )
}
