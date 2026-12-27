import { cn } from "@/lib/utils"

type ClassName<State> =
  string | ((state: State) => string | undefined) | undefined

/**
 * Puts base classes in front of a UI SDK `className`, which can be a string or
 * a function of the part's state.
 */
export function cx<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}
