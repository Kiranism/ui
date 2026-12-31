import type { AgentComponent, AgentStep } from "@ui-sdk/react/agent"

// Probe one advertised action in a disposable DOM. Never approve confirmation
// requests or use a value read from a password, file or OTP field.
export function variationAction(
  control: AgentComponent,
  name: string
): AgentStep {
  const { ref, component, actions, items, value } = control
  const step = (action: string, ...args: unknown[]) => ({ ref, action, args })
  if (component === "trigger-menu") return step("insert", "Atlas")
  if (name === "input-file") return step("clear")
  if (component === "listbox" && items?.length)
    return step("setValue", items[0].value)
  // jsdom has no slide geometry. Check playback here and paging in Chromium.
  if (component === "carousel") return step("setPlaying", true)
  if (actions.includes("setOpen")) return step("setOpen", true)
  // A tree checks a list of item keys, unlike a checkbox or switch.
  if (component === "tree" && actions.includes("setChecked"))
    return step("setChecked", [])
  if (actions.includes("setChecked"))
    return step("setChecked", !control.checked)
  if (actions.includes("setPressed"))
    return step("setPressed", !control.pressed)
  if (actions.includes("setAll")) return step("setAll", true)
  if (actions.includes("setLayout") && Array.isArray(control.layout)) {
    const [first, second] = control.layout
    return step("setLayout", [first + 1, second - 1])
  }
  if (actions.includes("setPage"))
    return step("setPage", control.page === 1 ? 2 : 1)
  if (component === "input" || component === "textarea")
    return step("setValue", "Atlas")
  if (component === "rating") return step("setValue", 2)
  if (component === "slider") return step("setValue", value)
  if (component === "accordion") return step("open", items?.[0]?.value)
  for (const action of ["increment", "next", "clear", "close", "press"]) {
    if (actions.includes(action)) return step(action)
  }
  const option = items?.find((item) => item.value !== value) ?? items?.[0]
  return step("setValue", option?.value ?? value)
}
