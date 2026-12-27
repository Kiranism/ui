/**
 * @title Breadcrumb with a destination selector
 * @description Switch between branches from a select control inside the breadcrumb trail.
 * @tags navigation, select
 */
"use client"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import * as React from "react"
import { DatabaseIcon } from "lucide-react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const databases = [
  { value: "orion", label: "Orion" },
  { value: "atlas", label: "Atlas" },
  { value: "nova", label: "Nova" },
]

export default function DatabaseBreadcrumb() {
  const [database, setDatabase] = React.useState("orion")

  return (
    <div className="space-y-3">
      <Breadcrumb aria-label="Data workspace path">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/docs">Databases</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Select
              aria-label="Select database"
              items={databases}
              value={database}
              onValueChange={(value) => {
                if (value) setDatabase(value)
              }}
            >
              <SelectTrigger size="sm" aria-label="Select database">
                <DatabaseIcon aria-hidden="true" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {databases.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <p role="status" className="text-xs text-muted-foreground">
        Viewing {databases.find(({ value }) => value === database)?.label}{" "}
        database
      </p>
    </div>
  )
}
