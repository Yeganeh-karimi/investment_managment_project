import { Project } from "@/lib/types/project";

export const mockProjects: Project[] = [
  {
    id: "1",
    title: "توسعه خط تولید پلیمری",
    symbol: "IP-204",
    description:
      "طرح توسعه کارخانه تولید قطعات پلیمری پیشرفته جهت صادرات",

    industry: "صنعتی",
    category: "صنعتی",

    image: "/images/img-1.jpg",

    status: "active",

    progress: 65,

    targetAmount: 50000,
    fundedAmount: 32500,

    investors: 128,

    profit: 32,

    chartData: [30, 45, 40, 65, 55, 85],
  },

  {
    id: "2",
    title: "نیروگاه خورشیدی مرکزی",
    symbol: "IP-205",
    description:
      "احداث نیروگاه خورشیدی ۲۰ مگاواتی در منطقه مرکزی کشور",

    industry: "انرژی",
    category: "انرژی",

    image: "/images/img-1.jpg",

    status: "funded",

    progress: 100,

    targetAmount: 120000,
    fundedAmount: 120000,

    investors: 215,

    profit: 28,

    chartData: [20, 30, 50, 70, 90, 100],
  },

  {
    id: "3",
    title: "استارتاپ هوش مصنوعی",
    symbol: "IP-206",
    description:
      "پلتفرم تحلیل داده مبتنی بر هوش مصنوعی برای صنایع مالی",

    industry: "فناوری",
    category: "فناوری",

    image: "/images/img-1.jpg",

    status: "closed",

    progress: 100,

    targetAmount: 35000,
    fundedAmount: 35000,

    investors: 86,

    profit: 35,

    chartData: [25, 35, 55, 75, 95, 100],
  },

  {
    id: "4",
    title: "استارتاپ هوش مصنوعی",
    symbol: "IP-207",
    description:
      "پلتفرم تحلیل داده مبتنی بر هوش مصنوعی برای صنایع مالی",

    industry: "فناوری",
    category: "فناوری",

    image: "/images/img-1.jpg",

    status: "closed",

    progress: 100,

    targetAmount: 35000,
    fundedAmount: 35000,

    investors: 104,

    profit: 35,

    chartData: [25, 35, 55, 75, 95, 100],
  },
];