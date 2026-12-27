/**
 * @title Alert with an icon
 * @description Your workspace settings now include a separate billing contact.
 * @tags status, feedback
 */
import { BellIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertExample() {
  return (
    <Alert role="note">
      <BellIcon aria-hidden="true" />
      <AlertTitle>Billing settings updated</AlertTitle>
      <AlertDescription>
        Your workspace settings now include a separate billing contact.
      </AlertDescription>
    </Alert>
  )
}
