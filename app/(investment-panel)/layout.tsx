"use client"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import AppSidebar from "@/components/layouts/Sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <div>
      <TooltipProvider> 
        <SidebarProvider defaultOpen={true}>
          
          <div className="flex min-h-screen">
            <AppSidebar />
           
            <main className="flex-1 flex flex-col">
              <div className="p-6">
                {children}
              </div>
            </main>
          </div>
        </SidebarProvider>
      </TooltipProvider>
    </div>
  )
}