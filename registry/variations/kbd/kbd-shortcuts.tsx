/**
 * @title Keyboard shortcut display
 * @description Display individual keys and combinations in a shortcut reference.
 * @tags keyboard, help
 */
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KeyboardShortcuts() {
  return (
    <dl className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 text-sm">
      <dt>Dismiss</dt>
      <dd>
        <Kbd>Esc</Kbd>
      </dd>
      <dt>Open search</dt>
      <dd>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </dd>
      <dt>Open in a new window</dt>
      <dd>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>Shift</Kbd>
          <Kbd>Enter</Kbd>
        </KbdGroup>
      </dd>
    </dl>
  )
}
