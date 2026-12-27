/**
 * @title Basic alert
 * @description This workspace uses UTC for all scheduled reports.
 * @tags status, feedback
 */
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertExample() {
  return (
    <Alert role="note">
      <AlertTitle>Workspace time zone</AlertTitle>
      <AlertDescription>
        This workspace uses UTC for all scheduled reports.
      </AlertDescription>
    </Alert>
  )
}
