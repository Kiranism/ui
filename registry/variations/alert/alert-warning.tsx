/**
 * @title Warning alert
 * @description You have used 90% of this workspace’s storage.
 * @tags status, feedback
 */
import { TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertExample() {
  return (
    <Alert
      role="status"
      className="border-ring bg-muted [&>svg]:text-foreground"
    >
      <TriangleAlertIcon aria-hidden="true" />
      <AlertTitle>Storage almost full</AlertTitle>
      <AlertDescription>
        You have used 90% of this workspace’s storage.
      </AlertDescription>
    </Alert>
  )
}
