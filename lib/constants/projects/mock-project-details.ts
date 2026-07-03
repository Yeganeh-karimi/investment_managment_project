import { ProjectDetails } from "@/lib/types/project-details";

export const mockProjectDetails: ProjectDetails = {
  id: "1",

  title: "توسعه خط تولید داروسازی اکسیر",

  image: "/images/img-1.jpg",

  industry: "صنایع دارویی",

  status: "active",

  projectCode: "INV-2025-001",

  shortDescription:
    "توسعه خط تولید محصولات مکمل دارویی.",

  description: `

شرکت داروسازی اکسیر ...

...

...`,

  targetAmount: 10000000000,

  raisedAmount: 6500000000,

  profitPercent: 25,

  investorsCount: 142,

  remainingDays: 12,

  minInvestment: 500000,

  maxInvestment: 500000000,

  investmentPeriod: 12,

  paymentPeriod: "هر سه ماه",

  guarantee: "چک صیادی",

  documents: [
    {
      id: "1",
      title: "طرح توجیهی",
      size: "PDF • 2.5 MB",
      type: "pdf",
      isLocked: true,
    },
    {
      id: "2",
      title: "گزارش مالی",
      size: "Excel • 1.1 MB",
      type: "excel",
      isLocked: true,
    },
    {
      id: "3",
      title: "مجوزها",
      size: "ZIP • 5 MB",
      type: "zip",
      isLocked: true,
    },
  ],
};