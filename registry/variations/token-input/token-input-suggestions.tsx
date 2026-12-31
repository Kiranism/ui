/**
 * @title Tags with suggestions
 * @description Add a suggested topic in one click or type a custom tag and press Enter.
 * @tags tags, suggestions, filter
 */
"use client"
import * as React from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TagsInput } from "@/registry/components/token-input"

const suggestions = ["Research", "Design", "Billing", "Mobile"]
export default function TokenInputSuggestions() {
  const [tags, setTags] = React.useState(["Design"])
  const id = React.useId()
  return (
    <div className="grid w-full max-w-sm gap-2">
      <span id={id} className="text-sm font-medium">
        Project topics
      </span>
      <TagsInput
        aria-labelledby={id}
        value={tags}
        onValueChange={setTags}
        placeholder="Type a topic and press Enter"
      />
      <div className="flex flex-wrap gap-1.5">
        {suggestions
          .filter((topic) => !tags.includes(topic))
          .map((topic) => (
            <Button
              key={topic}
              size="xs"
              variant="outline"
              aria-label={"Add " + topic}
              onClick={() => setTags([...tags, topic])}
            >
              <PlusIcon aria-hidden />
              {topic}
            </Button>
          ))}
      </div>
    </div>
  )
}
