import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"

import {
  getRegistryItem,
  getTargetPath,
  readRegistrySource,
} from "@/lib/registry"
import { registryItemUrl } from "@/lib/site"
import { BlockViewer } from "@/components/docs/block-viewer"

/** Iframe preview + source of a registry item, with device-width toggles. */
export async function BlockPreview({
  name,
  showHeader = false,
}: {
  name: string
  showHeader?: boolean
}) {
  const item = getRegistryItem(name)
  const files = await Promise.all(
    item.files.map(async (file) => ({
      target: getTargetPath(file),
      code: (
        <ServerCodeBlock
          lang={file.path.endsWith(".css") ? "css" : "tsx"}
          code={await readRegistrySource(file.path)}
        />
      ),
    }))
  )

  return (
    <div className="not-prose my-6">
      <BlockViewer
        name={item.name}
        title={item.title}
        description={item.description}
        command={`npx shadcn@latest add ${registryItemUrl(item.name)}`}
        iframeHeight={item.meta?.iframeHeight ?? 600}
        files={files}
        showHeader={showHeader}
      />
    </div>
  )
}
