'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
 
} from "@/components/ui/sidebar"

import { SIDEBARE_ITEMS } from "@/lib/constants/sidebar"
import { ChevronRight, Dot } from "lucide-react" 
import UserSidebarFooter from "./UserSidebarFooter"

export default function AppSidebar() {
  const pathname = usePathname()
  const [openMenus, setOpenMenus] = useState<string[]>([])

  const toggleMenu = (title: string) => {
    setOpenMenus(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title)
        : [...prev, title]
    )
  }

  return (
    <Sidebar variant="sidebar" side="right" collapsible="icon" className="border-gray-100 bg-white shadow-sm">
      <SidebarHeader className="border-b border-gray-200 pb-4 ">
        <div className="flex items-center gap-2 px-2">
          <div className="bg-purple-100 rounded-xl p-2.5 flex items-center justify-center shadow-sm">
              <div className="w-5 h-5 bg-primary rounded-full"></div>
            </div>
          <span className="text-lg font-semibold">لگو</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-500">منوی اصلی</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {SIDEBARE_ITEMS.map((item) => {
                const isActive = pathname === item.href
                const hasSubItems = item.subItems && item.subItems.length > 0
                const isOpen = openMenus.includes(item.title)
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild={!hasSubItems}
                      isActive={isActive}
                      tooltip={item.title}
                      className={isActive ? "bg-primary/10 text-primary font-medium" : ""}
                      onClick={() => hasSubItems && toggleMenu(item.title)}
                    >
                      {hasSubItems ? (
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-3 mt-2">
                            <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-gray-500"}`} />
                            <span className={isActive ? "text-primary" : "text-gray-700"}>{item.title}</span>
                          </div>
                          <ChevronRight className={`h-4 w-4 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                        </div>
                      ) : (
                        <Link href={item.href} className="flex items-center gap-3 mt-2">
                          <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-gray-500"}`} />
                          <span className={isActive ? "text-primary" : "text-gray-700"}>{item.title}</span>
                        </Link>
                      )}
                    </SidebarMenuButton>
                    
                    {hasSubItems && isOpen && (
                     
                      <SidebarMenuSub className="border-none">
                        {item.subItems?.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton 
                              asChild 
                              isActive={pathname === subItem.href}
                            >
                              <Link href={subItem.href} className="flex items-center gap-2 text-text-main">
                               
                                <Dot className=" fill-current text-primary" />
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

  <UserSidebarFooter/>
    </Sidebar>
  )
}