import { Project } from "@/lib/types/project";

export const featuredProjects: Project[] = [
  {
    id: 1,
    title: "برج آفتاب",
    category: "املاک",
    image: "/images/img-1.jpg",
    description:
      "سرمایه‌گذاری در پروژه لوکس مسکونی با موقعیت ممتاز و پیش‌بینی بازدهی پایدار در بلندمدت.",
    targetAmount: 12000000000,
    fundedAmount: 9600000000,
    investors: 142,
  },
  {
    id: 2,
    title: "مجتمع تجاری سپهر",
    category: "تجاری",
    image: "/images/img-1.jpg",
    description:
      "مشارکت در توسعه مجتمع تجاری مدرن با ظرفیت جذب برندهای معتبر و درآمدزایی مستمر.",
    targetAmount: 8000000000,
    fundedAmount: 5200000000,
    investors: 98,
  },
  {
    id: 3,
    title: "نیروگاه خورشیدی",
    category: "انرژی",
    image: "/images/img-1.jpg",
    description:
      "سرمایه‌گذاری در پروژه انرژی پاک با قرارداد خرید تضمینی و چشم‌انداز رشد بلندمدت.",
    targetAmount: 15000000000,
    fundedAmount: 13800000000,
    investors: 215,
  },
];