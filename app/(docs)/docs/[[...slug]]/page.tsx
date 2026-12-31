import { StructuredData } from "@/components/structured-data"
import { absolute, breadcrumb, pageMetadata } from "@/lib/discovery"
import { source } from "@/lib/source"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/docs/page"
import { notFound } from "next/navigation"
import { getMDXComponents } from "@/components/mdx"
import type { Metadata } from "next"
import { createRelativeLink } from "fumadocs-ui/mdx"

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const MDX = page.data.body
  const path = page.url
  const links: [string, string][] = path === "/docs" ? [] : [["Docs", "/docs"]]
  links.push([page.data.title, path])

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <StructuredData
        graph={[
          {
            "@type": "TechArticle",
            headline: page.data.title,
            description: page.data.description,
            url: absolute(path),
            inLanguage: "en",
          },
          breadcrumb(links),
        ]}
      />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm text-muted-foreground">
        <a href={`${path}.md`} type="text/markdown" className="hover:underline">
          View as Markdown
        </a>
        <a href="/llms.txt" className="hover:underline">
          Docs for agents
        </a>
      </div>
    </DocsPage>
  )
}

export async function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">
): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const title = page.url.startsWith("/docs/components/")
    ? `React ${page.data.title} · UI SDK examples and installation`
    : page.url === "/docs"
      ? "React component registry for UI SDK"
      : page.data.title
  return pageMetadata(
    page.url,
    title,
    page.data.description ?? page.data.title,
    true
  )
}
