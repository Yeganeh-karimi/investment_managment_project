import { AvatarImage, AvatarFallback, Avatar } from "../ui/avatar";
import { SidebarFooter, SidebarMenuButton } from "../ui/sidebar";
import Link from "next/link";
import {  LogOut } from "lucide-react";
export default function UserSidebarFooter(){

    return (    <SidebarFooter className="border-t border-gray-200 pt-4 pb-4">
        <div className="flex  gap-2 px-2">
          <SidebarMenuButton className="w-full">
            <Link href="/profile" className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/images/man.png"/>
               
              </Avatar>
              <div className="flex flex-col items-start">
                <span className="text-sm font-medium">علی محمدی</span>
                <span className="text-xs text-gray-400">مدیر مالی</span>
              </div>
            </Link>
          </SidebarMenuButton>
          <SidebarMenuButton className="w-fit">
            <LogOut className="h-5 w-5 ml-2" />
          </SidebarMenuButton>
        </div>
      </SidebarFooter>
      )
}