/**
 * @title Success alert
 * @description All 24 records were imported successfully.
 * @tags status, feedback
 */
import { CircleCheckIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertExample() {
  return (
    <Alert
      role="status"
      className="border-primary/40 bg-primary/5 [&>svg]:text-primary"
    >
      <CircleCheckIcon aria-hidden="true" />
      <AlertTitle>Import complete</AlertTitle>
      <AlertDescription>
        All 24 records were imported successfully.
      </AlertDescription>
    </Alert>
  )
}
