"use client"

import { MessageCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  SupportChat,
  type SupportChatProps,
  type SupportMessage,
} from "@/registry/components/support-chat-content"

export { SupportChat }
export type { SupportMessage }

export default function SupportChatBlock(props: SupportChatProps) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        <MessageCircleIcon aria-hidden="true" />
        Open support chat
      </SheetTrigger>
      <SheetContent keepMounted className="flex flex-col gap-0">
        <SheetHeader className="border-b pr-12">
          <SheetTitle>Support chat</SheetTitle>
          <SheetDescription>
            Ask a question about your workspace.
          </SheetDescription>
        </SheetHeader>
        <SupportChat {...props} />
      </SheetContent>
    </Sheet>
  )
}
