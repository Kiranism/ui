import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"
import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"
import { Step, Steps } from "fumadocs-ui/components/steps"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"

import { getManualInstallation } from "@/lib/manual-installation"
import { getRegistryItem } from "@/lib/registry"
import { registryItemUrl, siteConfig } from "@/lib/site"
import { PackageManagerCommand } from "@/components/docs/package-manager-command"

type InstallationProps = { name: string; example?: string }

export function ComponentInstallation({ name, example }: InstallationProps) {
  const tabs =
    getRegistryItem(name).type === "registry:block"
      ? ["CLI", "Manual"]
      : ["Manual", "CLI"]

  return (
    <Tabs items={tabs}>
      <Tab value="Manual" data-registry-item={name}>
        <ManualInstallation name={name} example={example} />
      </Tab>
      <Tab value="CLI" data-registry-item={name}>
        <p>
          Run this command in a{" "}
          <Link href="/docs/installation#prerequisites">
            shadcn/ui project configured with the UI SDK base
          </Link>
          .
        </p>
        <PackageManagerCommand
          command={`shadcn@latest add ${registryItemUrl(name)}`}
        />
        <p className="text-sm text-fd-muted-foreground">
          If you have configured the{" "}
          <Link href="/docs/installation#namespace">
            <code>{siteConfig.namespace}</code> namespace
          </Link>
          , run <code>shadcn add {`${siteConfig.namespace}/${name}`}</code>.
        </p>
      </Tab>
    </Tabs>
  )
}

export async function ManualInstallation({ name, example }: InstallationProps) {
  const { files, packages, usage } = await getManualInstallation(name, example)

  return (
    <Steps>
      <Step>
        <p>
          Follow the{" "}
          <Link href="/docs/installation#manual-project-setup">
            manual project setup
          </Link>{" "}
          for React, Tailwind CSS, and the theme.
        </p>
      </Step>
      {packages.length > 0 && (
        <Step>
          <p>Install the package dependencies.</p>
          <PackageManagerCommand kind="add" command={packages.join(" ")} />
        </Step>
      )}
      <Step>
        <p>Copy each file into your project at the path shown.</p>
        <div className="my-3 divide-y rounded-lg border">
          {files.map((file) => (
            <details
              data-copy-kind="source"
              key={file.target}
              className="group/file min-w-0"
            >
              <summary
                data-file=""
                className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 text-sm font-medium hover:bg-muted/50 [&::-webkit-details-marker]:hidden"
              >
                <code className="break-all">{file.target}</code>
                <ChevronDownIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground group-open/file:rotate-180"
                />
              </summary>
              <div className="px-3 pb-2">
                <ServerCodeBlock
                  lang={file.target.endsWith(".css") ? "css" : "tsx"}
                  code={file.code}
                />
              </div>
            </details>
          ))}
        </div>
      </Step>
      <Step>
        {usage && (
          <>
            <p>Use these imports from the example.</p>
            <div data-copy-kind="imports">
              <ServerCodeBlock lang="tsx" code={usage} />
            </div>
          </>
        )}
        <p>Adjust the import paths if your project uses a different alias.</p>
      </Step>
    </Steps>
  )
}
