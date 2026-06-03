'use client'
import {Sidebar} from "@/components/ui/sidebar"
import UserSidebarFooter from "./UserSidebarFooter"
import UseSidebarHeader from "./UseSidebarHeader"
import UseSidebarContant from "./UseSidebarContant"

export default function AppSidebar() {
  
  return (
    <Sidebar 
      variant="sidebar" 
      side="right" 
      collapsible="icon" 
      className="border-gray-100 bg-white shadow-sm"
    >
      <UseSidebarHeader />
      <UseSidebarContant />
      <UserSidebarFooter/>
    </Sidebar>
  )
}