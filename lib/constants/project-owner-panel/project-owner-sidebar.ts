import {
 FolderKanban,
  HandCoins,
  MessagesSquare,
  Settings,
  BookDashed,
  FileChartColumn
} from "lucide-react";


export const PROJECT_OWNER_SIDEBAR = [
  {
    id: "dashboard-owner",
    href: "/project-owner-panel",
    title: "داشبورد",
    icon: BookDashed,
  },

  {
    id: "projects-owner",
    href: "/my-projects",
    title: "پروژه های من",
    icon: FolderKanban,
  },

  {
    id: "funding-owner",
    href: "/financing",
    title: "تامین مالی",
    icon: HandCoins,
  },

  {
    id: "reports-owner",
    href: "/reports",
    title: "گزارش ها",
    icon: FileChartColumn,
  },

  {
    id: "messages-owner",
    href: "/messages",
    title: "پیام ها",
    icon: MessagesSquare,
  },

  {
    id: "settings-owner",
    href: "/settings",
    title: "تنظیمات",
    icon: Settings,
  },
];