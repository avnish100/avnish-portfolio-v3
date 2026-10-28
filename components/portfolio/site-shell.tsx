"use client"

import { usePathname } from "next/navigation"
import { ThemeProvider } from "./theme-provider"
import { AppWrapper } from "./app-wrapper"
import { CursorWrapper } from "./cursor-wrapper"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  if (pathname.startsWith("/studio")) return children

  return (
    <ThemeProvider>
      <AppWrapper>{children}</AppWrapper>
      <CursorWrapper />
    </ThemeProvider>
  )
}
