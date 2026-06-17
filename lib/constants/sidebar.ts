'use client'
import { Sidebar} from '../types/sidebar-types';
import {
  Folder,
  WalletCards,
  BarChart2,
  HelpCircle,
  Settings,
  BookDashed, 
} from 'lucide-react';

export const SIDEBARE_ITEMS: Sidebar[] = [
  {
    id: 'dashboard-12',
    href: "/",
    title: "داشبورد",
    icon: BookDashed,
  },
  {
    id: 'projects-1',
    href: "/invest-project",
    title: "پروژه ها",
    icon: Folder,
     subItems: [
      { id: "investment-projects",
        title: "سرمایه گذاری در پروژه",
        href: "/invest-project/investment-projects", 
      },
    ]
  },
  {
    id: "wallet-2",
    href: "/invest-wallet",
    title: "کیف پول",
    icon: WalletCards,
  },
 {
    id: 'reports-3',
    href: '/invest-reports', 
    title: "گزارش ها",
    icon: BarChart2,
    subItems: [
      { id: "profit-loss",
        title: "سود و زیان",
        href: "/invest-reports/profit-loss", 
      },
      { id: "transactions",
        title: "تراکنش‌ها",
        href: "/invest-reports/transactions", 
      }
    ]
  },
  {
    id: 'support-4',
    href: '/invest-support',
    title: "پشتیبانی",
    icon: HelpCircle,
  },
  {
    id: 'setting-5',
    href: '/invest-setting',
    title: "تنظیمات",
    icon: Settings,
  },
];

