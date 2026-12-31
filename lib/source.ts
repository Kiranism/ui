import { loader } from "fumadocs-core/source"
import { defineDocs } from "fumadocs-mdx/macro"
import { docsRoute } from "./shared"
import { expandedCatalog } from "./catalog-release"

export const docs = defineDocs({
  dir: "content/docs",
})

const content = docs.toFumadocsSource()

export const source = loader({
  baseUrl: docsRoute,
  source: expandedCatalog
    ? content
    : {
        ...content,
        files: content.files
          .filter(({ path }) => !/^(blocks|pro)\//.test(path))
          .map((file) =>
            file.type === "meta" && file.path === "meta.json"
              ? {
                  ...file,
                  data: {
                    ...file.data,
                    pages: ["index", "installation", "agents", "...components"],
                  },
                }
              : file
          ),
      },
})
