/**
 * @title Message attachments
 * @description Display read-only attachments on a sent message using the inverted preview style.
 * @tags attachments, chat, files
 */
import { FilePreview } from "@/registry/components/file-preview"

export default function FilePreviewAttachments() {
  return (
    <div className="grid w-full max-w-sm gap-2 rounded-2xl bg-primary p-4 text-sm text-primary-foreground">
      <p>Here are the documents for Monday’s review.</p>
      <FilePreview
        className="p-0"
        variant="inverted"
        files={[
          { id: "agenda", name: "Agenda.pdf", type: "application/pdf" },
          { id: "budget", name: "Budget.csv", type: "text/csv" },
        ]}
      />
      <span className="text-end text-xs">Sent at 2:36 PM</span>
    </div>
  )
}
