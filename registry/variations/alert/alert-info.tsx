/**
 * @title Information alert
 * @description Invoices are available from the Billing page after each renewal.
 * @tags status, feedback
 */
import { InfoIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertExample() {
  return (
    <Alert role="status" className="border-primary/30 [&>svg]:text-primary">
      <InfoIcon aria-hidden="true" />
      <AlertTitle>Billing information</AlertTitle>
      <AlertDescription>
        Invoices are available from the Billing page after each renewal.
      </AlertDescription>
    </Alert>
  )
}
