import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"
import { Clarity } from "@/components/analytics/clarity"
import { ClientPreview } from "@/components/client-preview"
import { Provider } from "./provider"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"

const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim()

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body data-clarity-mask="true" className="flex min-h-screen flex-col">
        <Provider>{children}</Provider>
        {clarityId && /^[a-z0-9]+$/i.test(clarityId) && (
          <ClientPreview>
            <Clarity projectId={clarityId} />
          </ClientPreview>
        )}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
