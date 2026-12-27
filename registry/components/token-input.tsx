"use client"

import * as React from "react"
import * as TokenInputPrimitive from "@ui-sdk/react/token-input"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { cx } from "@/registry/lib/kiranism-utils"

type Token = TokenInputPrimitive.Token
type TokenInputValue = TokenInputPrimitive.TokenInputValue

/**
 * Text with inline tokens (mentions, files, tags). The value is an array of
 * strings and `{ type, value, label }` tokens. Tokens render as chips with a
 * remove button unless you pass `renderToken`.
 */
function TokenInput({
  renderToken = (token) => <TokenInputToken>{token.label}</TokenInputToken>,
  ...props
}: React.ComponentProps<typeof TokenInputPrimitive.TokenInput>) {
  return <TokenInputPrimitive.TokenInput renderToken={renderToken} {...props} />
}

function TokenInputEditor({
  className,
  ...props
}: React.ComponentProps<typeof TokenInputPrimitive.TokenInputEditor>) {
  return (
    <TokenInputPrimitive.TokenInputEditor
      className={cx(
        "min-h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base leading-6 break-words whitespace-pre-wrap transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-empty:before:pointer-events-none data-empty:before:text-muted-foreground data-empty:before:content-[attr(aria-placeholder)] md:text-sm dark:bg-input/30 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

/** A token chip, with a remove button unless `removable` is false. */
function TokenInputToken({
  className,
  children,
  removable = true,
  ...props
}: React.ComponentProps<typeof TokenInputPrimitive.TokenInputToken> & {
  removable?: boolean
}) {
  return (
    <TokenInputPrimitive.TokenInputToken
      className={cx(
        "mx-0.5 inline-flex h-5.5 items-center gap-0.5 rounded-md bg-secondary ps-1.5 pe-0.5 align-middle text-xs font-medium text-secondary-foreground data-pending:opacity-60 data-unresolved:bg-destructive/10 data-unresolved:text-destructive data-[selected]:ring-2 data-[selected]:ring-ring/60",
        className
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === "function" ? children(state) : children}
          {removable && (
            <TokenInputPrimitive.TokenInputTokenRemove
              aria-label={`Remove ${state.token.label}`}
              className="flex size-4 cursor-pointer items-center justify-center rounded-sm text-muted-foreground hover:bg-background hover:text-foreground data-readonly:hidden data-disabled:hidden [&_svg]:size-3"
            >
              <XIcon aria-hidden />
            </TokenInputPrimitive.TokenInputTokenRemove>
          )}
        </>
      )}
    </TokenInputPrimitive.TokenInputToken>
  )
}

const isToken = (part: string | Token): part is Token =>
  typeof part !== "string"
const toTagToken = (tag: string): Token => ({
  type: "tag",
  value: tag,
  label: tag,
  id: `tag:${tag}`,
})
const sameTags = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((tag, index) => tag === b[index])

type TagsInputProps = Omit<
  React.ComponentProps<typeof TokenInputEditor>,
  "defaultValue" | "onChange"
> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (tags: string[]) => void
  /** Keep repeated tags. Off by default. */
  allowDuplicates?: boolean
  /** Submits each tag under this name, like a multi-value field. */
  name?: string
  disabled?: boolean
}

/**
 * A `string[]` of free-text tags. Type, then press Enter or comma to add a
 * tag; Backspace or a chip's button removes one. Built on `TokenInput`.
 */
function TagsInput({
  value: valueProp,
  defaultValue,
  onValueChange,
  allowDuplicates = false,
  placeholder = "Type and press Enter...",
  name,
  disabled,
  onKeyDown,
  "aria-labelledby": labelledBy,
  ...props
}: TagsInputProps) {
  const [controller] = React.useState(() =>
    TokenInputPrimitive.createTokenInputController()
  )
  const [initial] = React.useState<TokenInputValue>(() =>
    (valueProp ?? defaultValue ?? []).map(toTagToken)
  )
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? [])
  const tags = valueProp ?? uncontrolled
  const tagsRef = React.useRef(tags)

  React.useEffect(() => {
    tagsRef.current = tags
    const current = controller.getValue()
    const currentTags = current.filter(isToken).map((token) => token.value)
    if (sameTags(currentTags, tags)) return
    const text = current.filter((part) => typeof part === "string")
    controller.setValue([...tags.map(toTagToken), ...text])
  }, [controller, tags])

  const setTags = (next: string[]) => {
    if (sameTags(next, tagsRef.current)) return
    tagsRef.current = next
    if (valueProp === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  const commit = () => {
    const current = controller.getValue()
    const existing = current.filter(isToken).map((token) => token.value)
    const typed = current
      .filter((part): part is string => typeof part === "string")
      .join("")
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
    if (typed.length === 0) return
    const next = [...existing]
    for (const tag of typed) {
      if (allowDuplicates || !next.includes(tag)) next.push(tag)
    }
    controller.setValue(next.map(toTagToken))
    setTags(next)
  }

  return (
    <>
      <TokenInput
        aria-labelledby={labelledBy}
        controller={controller}
        defaultValue={initial}
        disabled={disabled}
        submitShortcut="enter"
        tokenDeletion="whole"
        onSubmit={commit}
        onValueChange={(value) => {
          // A comma ends a tag, typed or pasted ("a, b, c"): no key handler.
          if (
            value.some((part) => typeof part === "string" && part.includes(","))
          ) {
            queueMicrotask(commit)
            return
          }
          setTags(value.filter(isToken).map((token) => token.value))
        }}
      >
        <TokenInputEditor
          placeholder={placeholder}
          // eslint-disable-next-line no-restricted-syntax -- Forward the consumer prop to UI SDK TokenInput without interpreting keys.
          onKeyDown={onKeyDown}
          aria-labelledby={labelledBy}
          {...props}
        />
      </TokenInput>
      {name &&
        tags.map((tag, index) => (
          <input
            key={`${tag}-${index}`}
            type="hidden"
            name={name}
            value={tag}
          />
        ))}
    </>
  )
}

/** Tags as read-only chips, for showing a `string[]` outside an input. */
function TagList({
  tags,
  className,
  ...props
}: React.ComponentProps<"div"> & { tags: string[] }) {
  return (
    <div
      data-slot="tag-list"
      className={cn("flex flex-wrap gap-1", className)}
      {...props}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex h-5.5 items-center rounded-md bg-secondary px-1.5 text-xs font-medium text-secondary-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

export {
  TagList,
  TagsInput,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  type TagsInputProps,
}
