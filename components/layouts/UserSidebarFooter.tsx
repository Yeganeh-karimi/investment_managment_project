"use client";

import { AvatarImage, AvatarFallback, Avatar } from "../ui/avatar";
import { SidebarFooter, SidebarMenuButton } from "../ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { usePathname } from "next/navigation";

export default function UserSidebarFooter() {
  const { state, isMobile } = useSidebar();
  const pathname = usePathname();

  const isCollapsed = state === "collapsed" && !isMobile;

  const isProjectOwner = pathname.startsWith("/project-owner");
  const isInvestor = pathname.startsWith("/invest");

  const profileHref = isProjectOwner
    ? "/project-owner-profile"
    : isInvestor
      ? "/invest-profile"
      : "/invest-profile";

  return (
    <SidebarFooter className="border-t border-gray-200 p-4">
      {isCollapsed ? (
        <SidebarMenuButton asChild className="w-full flex justify-center gap-3">
          <Link href={profileHref}>
            <Avatar className="h-9 w-9">
              <AvatarImage src="/images/man.png" />
              <AvatarFallback>ع</AvatarFallback>
            </Avatar>
          </Link>
        </SidebarMenuButton>
      ) : (
        <div className="flex items-center gap-2">
          <SidebarMenuButton asChild className="flex-1">
            <Link href={profileHref} className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/images/man.png" />
                <AvatarFallback>ع</AvatarFallback>
              </Avatar>

              <div className="flex flex-col items-start">
                <span className="text-sm font-medium">علی محمدی</span>

                <span className="text-xs text-gray-400">
                  {isProjectOwner ? "صاحب طرح" : "سرمایه‌گذار"}
                </span>
              </div>
            </Link>
          </SidebarMenuButton>

          <LogOut className="h-5 w-5" />
        </div>
      )}
    </SidebarFooter>
  );
}
