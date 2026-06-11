import InstagramIcon from "@/components/icons/InstagramIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";
import TelegramIcon from "@/components/icons/TelegramIcon";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export type FooterLink = {
  id: string;
  label: string;
  href: string;
};

export type FooterSection = {
  id: string;
  title: string;
  links: FooterLink[];
};

export const footerSections: FooterSection[] = [
  {
    id: "quick-access",
    title: "دسترسی سریع",
    links: [
      {
        id: "about-us",
        label: "درباره ما",
        href: "/about-us",
      },
      {
        id: "login",
        label: "ورود / ثبت نام",
        href: "/login",
      },
      {
        id: "projects",
        label: "پروژه‌های فعال",
        href: "/projects",
      },
    ],
  },
  {
    id: "legal",
    title: "قانونی",
    links: [
      {
        id: "privacy",
        label: "حریم خصوصی",
        href: "/privacy",
      },
      {
        id: "terms",
        label: "شرایط استفاده",
        href: "/terms",
      },
      {
        id: "transparency",
        label: "گزارش‌های شفافیت",
        href: "/transparency",
      },
    ],
  },
];

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  Icon: React.ComponentType;
};

export const socialLinks: SocialLink[] = [
  {
    id: "telegram",
    label: "تلگرام",
    href: "https://t.me/your_channel",
    Icon: TelegramIcon,
  },
  {
    id: "instagram",
    label: "اینستاگرام",
    href: "https://instagram.com/your_username",
    Icon: InstagramIcon,
  },
  {
    id: "linkedin",
    label: "لینکدین",
    href: "https://linkedin.com/company/your_company",
    Icon: LinkedInIcon,
  },
  {
    id: "whatsapp",
    label: "واتس‌اپ",
    href: "https://wa.me/989120000000",
    Icon: WhatsAppIcon,
  },
];