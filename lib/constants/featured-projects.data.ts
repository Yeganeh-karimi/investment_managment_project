import { Project } from "@/lib/types/project";

export const featuredProjects: Project[] = [
  {
    id: "1",
    title: "برج آفتاب",
    symbol: "AFTAB",
    description:
      "سرمایه‌گذاری در پروژه لوکس مسکونی با موقعیت ممتاز و پیش‌بینی بازدهی پایدار در بلندمدت.",

    industry: "املاک",
    category: "املاک",

    image: "/images/img-1.jpg",

    status: "active",

    progress: 80,

    targetAmount: 12000000000,
    fundedAmount: 9600000000,

    investors: 142,

    profit: 28,

    chartData: [15, 25, 40, 55, 70, 80],
  },
  {
    id: "2",
    title: "مجتمع تجاری سپهر",
    symbol: "SEPEHR",
    description:
      "مشارکت در توسعه مجتمع تجاری مدرن با ظرفیت جذب برندهای معتبر و درآمدزایی مستمر.",

    industry: "تجاری",
    category: "تجاری",

    image: "/images/img-1.jpg",

    status: "active",

    progress: 65,

    targetAmount: 8000000000,
    fundedAmount: 5200000000,

    investors: 98,

    profit: 24,

    chartData: [10, 20, 35, 50, 60, 65],
  },
  {
    id: "3",
    title: "نیروگاه خورشیدی",
    symbol: "SOLAR",
    description:
      "سرمایه‌گذاری در پروژه انرژی پاک با قرارداد خرید تضمینی و چشم‌انداز رشد بلندمدت.",

    industry: "انرژی",
    category: "انرژی",

    image: "/images/img-1.jpg",

    status: "funded",

    progress: 92,

    targetAmount: 15000000000,
    fundedAmount: 13800000000,

    investors: 215,

    profit: 32,

    chartData: [20, 35, 50, 65, 80, 92],
  },
];