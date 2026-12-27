/**
 * @title Loading spinner
 * @description Announce a task with an unknown duration while showing a motion-sensitive loading indicator.
 * @tags loading, status
 */
import { Spinner } from "@/components/ui/spinner"

export default function LoadingSpinner() {
  return (
    <Spinner
      aria-label="Loading reports"
      className="size-5 motion-reduce:animate-none"
    />
  )
}
