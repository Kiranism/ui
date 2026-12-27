/**
 * @title Breadcrumb with leading icons
 * @description Pair each link label with a contextual leading icon.
 * @tags navigation, layout
 */
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { HouseIcon, FolderIcon } from "lucide-react"

export default function DocumentationBreadcrumb() {
  return (
    <Breadcrumb aria-label="Documentation path">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/" className="inline-flex items-center gap-1">
            <HouseIcon aria-hidden="true" className="size-4" />
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink
            href="/docs"
            className="inline-flex items-center gap-1"
          >
            <FolderIcon aria-hidden="true" className="size-4" />
            Docs
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumbs</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
