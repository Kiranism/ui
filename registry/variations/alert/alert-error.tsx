/**
 * @title Error alert
 * @description The export failed. Check your connection and try again.
 * @tags status, feedback
 */
import { CircleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertExample() {
  return (
    <Alert variant="destructive">
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>Export failed</AlertTitle>
      <AlertDescription>
        The export failed. Check your connection and try again.
      </AlertDescription>
    </Alert>
  )
}
