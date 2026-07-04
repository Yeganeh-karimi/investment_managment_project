"use client";
import { Column, ReusableTable } from "@/components/ui/ReusableTable";
import { separateThousands } from "@/lib/utils/separateThousands";
import { ReactNode } from "react";
import ProfitReportSwitchStatus from "./ProfitReportSwitchStatus";
import ProfitReportTableAction from "./ProfitReportTableAction";

type ProfitReportCol = {
  id: string;
  period: string;
  projectName: string;
  profitPrice: string;
  status: "pay" | "isPending";
  depositDate?: string;
  action: ReactNode;
};

export default function ProfitReportTable() {
  const columns: Column<ProfitReportCol>[] = [
    { header: "دوره زمانی", accessor: "period" },
    { header: "نام پروژه", accessor: "projectName" },
    {
      header: "سود دریافتی",
      accessor: (row) => <>{separateThousands(row.profitPrice)} تومان</>,
    },
    {
      header: "وضعیت",
      accessor: (row) => <ProfitReportSwitchStatus status={row.status} />,
    },
    { header: "تاریخ واریز", accessor: "depositDate" },
    {
      header: "عملیات",
      accessor: (row) => <ProfitReportTableAction id={row.id} />,
    },
  ];
  // TODO:Remove this sample data later
  const fakeData: ProfitReportCol[] = [
    {
      id: "1",
      period: "سه ماهه اول ۱۴۰۴",
      projectName: "پروژه ساختمانی آسمان",
      profitPrice: "50000",
      status: "pay",
      depositDate: "۱۴۰۴/۰۴/۱۵",
      action: null,
    },
    {
      id: "2",
      period: "سه ماهه دوم ۱۴۰۴",
      projectName: "پروژه توسعه نرم‌افزار سینا",
      profitPrice: "6000000",
      status: "isPending",
      depositDate: "۱۴۰۴/۰۷/۲۰",
      action: null,
    },
  ];

  return (
    <ReusableTable
      data={fakeData}
      columns={columns}
      title=""
      enablePagination
      itemsPerPage={1}
    />
  );
}
