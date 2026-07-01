import {
 FolderKanban,
  HandCoins,
  MessagesSquare,
  Settings,
  BookDashed,
  FileChartColumn,
  User
} from "lucide-react";


export const ADMIN_SIDEBAR = [
  {
    id: "dashboard-admin",
    href: "/project-owner-panel",
    title: "داشبورد",
    icon: BookDashed,
  },

  {
    id: "admin-project-management",
    href: "/admin-project-management",
    title: "پروژه ها",
    icon: FolderKanban,
  },

  {
    id: "admin-user-management",
    href: "/admin-user-management",
    title: "کاربران",
    icon: User,
  },

  {
    id: "admin-profit-distribution-management",
    href: "/admin-profit-distribution-management",
    title: "گزارش ها",
    icon: FileChartColumn,
  },

   {
    id: "admin-system-activity-report-management",
    href: "/admin-system-activity-report-management",
    title: "گزارش فعالیت های سیستم",
    icon: Settings,
  },

  {
    id: "admin-ticket-management",
    href: "/admin-ticket-management",
    title: "تیکت",
    icon: MessagesSquare,
  },

  {
    id: "admin-account-setting",
    href: "/admin-account-setting",
    title: "تنظیمات",
    icon: Settings,
  },
];