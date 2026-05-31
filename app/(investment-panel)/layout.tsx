"use client"
import { SidebarProvider } from "@/components/ui/sidebar"
import AppSidebar from "@/components/layouts/Sidebar"
import { Separator } from "@/components/ui/separator"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Metadata } from "next"



export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    
    <TooltipProvider> 
      <SidebarProvider>
        <div className="flex min-h-screen">
          <AppSidebar />
          <Separator orientation="vertical" />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  )
}