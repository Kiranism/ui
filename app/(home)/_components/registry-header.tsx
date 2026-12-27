"use client"

import { useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useHomeLayout } from "fumadocs-ui/layouts/home"
import type { MainItemType } from "fumadocs-ui/layouts/shared"
import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

export function RegistryHeader() {
  const floating = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 24,
    () => false
  )
  const { navItems, slots } = useHomeLayout()
  const pathname = usePathname()
  const pages = navItems.filter(
    (item): item is MainItemType =>
      item.type === undefined || item.type === "main"
  )
  const icons = navItems.filter((item) => item.type === "icon")

  return (
    <header
      id="nd-nav"
      data-floating={floating}
      className="group/header pointer-events-none sticky top-0 z-40"
    >
      <div className="pointer-events-auto relative isolate registry-container flex h-16 items-center gap-1 group-data-[floating=true]/header:translate-y-1 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.2,0,0,1)] sm:gap-4 lg:h-18 lg:gap-9 lg:group-data-[floating=true]/header:translate-y-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 inset-y-1.5 -z-10 rounded-[1.25rem] border border-foreground/10 bg-background/75 opacity-0 shadow-[0_2px_4px_rgb(0_0_0_/_0.04),0_10px_30px_-10px_rgb(0_0_0_/_0.15)] backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-200 group-data-[floating=true]/header:opacity-100 sm:inset-x-3 lg:rounded-[1.375rem] dark:bg-background/70"
        />
        {slots.navTitle && (
          <slots.navTitle className="inline-flex shrink-0 items-center gap-2 rounded-lg text-[17px] tracking-[-0.045em] outline-offset-4 max-[360px]:gap-1.5 max-[360px]:text-sm" />
        )}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {pages.map((item) => (
            <Link
              href={item.url}
              key={item.url}
              aria-current={pathname === item.url ? "page" : undefined}
              className="inline-flex h-10 items-center rounded-sm text-sm font-medium text-foreground/65 outline-offset-2 transition-colors duration-150 hover:text-foreground aria-[current=page]:text-foreground"
            >
              {item.text}
            </Link>
          ))}
        </nav>
        <div className="ms-auto flex min-w-0 items-center justify-end gap-1.5 max-[360px]:gap-0 sm:gap-2.5">
          {slots.searchTrigger && (
            <>
              <slots.searchTrigger.full
                hideIfDisabled
                className="hidden h-9 w-52 rounded-lg bg-background ps-3 shadow-xs md:flex [&_kbd]:rounded-sm [&_kbd]:border-0 [&_kbd]:bg-muted [&_kbd]:px-1 [&_kbd]:text-xs [&_kbd]:leading-5"
              />
              <slots.searchTrigger.sm
                hideIfDisabled
                className="size-9 rounded-lg md:hidden"
              />
            </>
          )}
          {slots.themeSwitch && (
            <slots.themeSwitch className="shrink-0 border-0 bg-muted p-0.5 [&_button]:size-7 [&_button.bg-fd-accent]:bg-background [&_button.bg-fd-accent]:shadow-sm" />
          )}
          {icons.map((item) => (
            <Link
              href={item.url}
              key={item.url}
              aria-label={item.label}
              target="_blank"
              rel="noreferrer"
              className="hidden size-8 shrink-0 place-items-center rounded-full bg-muted text-foreground outline-offset-2 hover:bg-accent lg:grid [&>svg]:size-4.5"
            >
              {item.icon}
            </Link>
          ))}
          <div className="lg:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button size="icon" variant="ghost" />}
                aria-label="Open navigation"
                className="size-9 rounded-full"
              >
                <MenuIcon aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-44 overscroll-contain motion-reduce:animate-none"
              >
                {pages.map((item) => (
                  <DropdownMenuItem
                    key={item.url}
                    value={item.url}
                    render={
                      <Link
                        href={item.url}
                        aria-current={
                          pathname === item.url ? "page" : undefined
                        }
                      />
                    }
                    className="min-h-9 px-2.5"
                  >
                    {item.text}
                  </DropdownMenuItem>
                ))}
                {icons.map((item) => (
                  <DropdownMenuItem
                    key={item.url}
                    value={item.url}
                    render={
                      <Link href={item.url} target="_blank" rel="noreferrer" />
                    }
                    className="min-h-9 px-2.5"
                  >
                    {item.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
