import type React from "react"
import { DemoBanner } from "@/components/demo-banner"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <DemoBanner />
      <SidebarProvider>
        <div className="flex h-[calc(100vh-60px)]">
          <AppSidebar />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </SidebarProvider>
    </div>
  )
}
