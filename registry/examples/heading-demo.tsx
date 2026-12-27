"use client"

import { Heading } from "@/registry/components/heading"
import {
  Infobar,
  InfobarContent,
  InfobarGroup,
  InfobarGroupContent,
  InfobarGroupLabel,
  InfobarHeader,
  InfobarInset,
  InfobarProvider,
  useInfobar,
} from "@/registry/components/infobar"

const help = {
  title: "Products",
  sections: [
    {
      title: "Adding a product",
      description: "Use Add New, fill in the form, then save.",
    },
  ],
}

function HelpPanel() {
  const { data } = useInfobar()
  return (
    <Infobar side="right">
      <InfobarHeader className="font-semibold">{data?.title}</InfobarHeader>
      <InfobarContent>
        {data?.sections.map((section) => (
          <InfobarGroup key={section.title}>
            <InfobarGroupLabel>{section.title}</InfobarGroupLabel>
            <InfobarGroupContent className="text-sm text-muted-foreground">
              {section.description}
            </InfobarGroupContent>
          </InfobarGroup>
        ))}
      </InfobarContent>
    </Infobar>
  )
}

export default function HeadingDemo() {
  return (
    <InfobarProvider defaultOpen={false} className="min-h-64 w-full">
      <InfobarInset className="p-4">
        <Heading
          title="Products"
          description="Manage your catalog."
          infoContent={help}
        />
      </InfobarInset>
      <HelpPanel />
    </InfobarProvider>
  )
}
