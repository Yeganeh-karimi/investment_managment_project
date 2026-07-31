"use client";

import { ReusableTable } from "@/components/ui/ReusableTable";
import ProjectStatus from "@/components/ui/statusBadge";
import { Button } from "@/components/ui/button";
import { TRANSACTIONS_DATA } from "@/lib/constants/transactions";
import { ArrowLeft } from "lucide-react";
import { useUrlPagination } from "@/lib/hooks/usePagination";

export default function WalletTransactionTable() {
  const { currentPage, setPage } = useUrlPagination("transactionsPage");

  return (
    <div className="space-y-4">
      <div className="flex justify-end text-primary">
        <Button variant="ghost" size="sm">
          مشاهده همه تراکنش ها
          <ArrowLeft />
        </Button>
      </div>

      <ReusableTable
        data={TRANSACTIONS_DATA}
        columns={[
          {
            header: "تاریخ و زمان",
            cellClassName: "py-4",
            accessor: (row) => `${row.date} ساعت ${row.time}`,
          },
          {
            header: "نوع تراکنش",
            accessor: "type",
          },
          {
            header: "شرح تراکنش",
            accessor: "description",
          },
          {
            header: "مبلغ",
            accessor: (row) => row.amount.toLocaleString() + " تومان",
          },
          {
            header: "وضعیت",
            accessor: (row) => <ProjectStatus status={row.status} />,
          },
        ]}
        title="لیست تراکنش ها"
        enableFilter
        enableSort
        enablePagination
        itemsPerPage={2}
        currentPage={currentPage}
        onPageChange={setPage}
      />
    </div>
  );
}
