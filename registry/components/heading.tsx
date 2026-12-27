import { InfoButton } from "@/registry/components/info-button"
import type { InfobarData } from "@/registry/components/infobar"

type HeadingProps = {
  title: string
  description: string
  infoContent?: InfobarData
}

function Heading({ title, description, infoContent }: HeadingProps) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">
          {title}
        </h1>
        {infoContent && (
          <div className="pt-1">
            <InfoButton content={infoContent} />
          </div>
        )}
      </div>
      <p className="mt-1 text-sm text-pretty text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

export { Heading, type HeadingProps }
