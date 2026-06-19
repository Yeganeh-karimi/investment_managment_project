"use client";

import { useForm } from "react-hook-form";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

type FinancialFilters = {
  minCapital: string;
  maxCapital: string;
  profitPercent: string;
};

export default function FinancialFiltersSheet({
  children,
}: {
  children?: React.ReactNode;
}) {
  const { register, handleSubmit, reset } = useForm<FinancialFilters>({
    defaultValues: {
      minCapital: "",
      maxCapital: "",
      profitPercent: "",
    },
  });

  const onSubmit = (data: FinancialFilters) => {
    console.log("FILTERS:", data);
    reset();
  };

  return (
    <Sheet>
      {/* Trigger */}
      <SheetTrigger asChild>
        {children ?? (
          <Button
            type="button"
            className="flex h-11 w-full items-center justify-center gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            فیلترهای مالی
          </Button>
        )}
      </SheetTrigger>

      {/* Content */}
      <SheetContent side="right" className="w-[360px] sm:w-[420px]">
        <SheetHeader>
          <SheetTitle>فیلترهای مالی</SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-text-muted">حداقل سرمایه</label>
            <input
              {...register("minCapital")}
              className="mt-1 h-10 w-full rounded-lg border border-border px-3"
              placeholder="مثلاً 1000000"
            />
          </div>

          <div>
            <label className="text-sm text-text-muted">حداکثر سرمایه</label>
            <input
              {...register("maxCapital")}
              className="mt-1 h-10 w-full rounded-lg border border-border px-3"
            />
          </div>

          <div>
            <label className="text-sm text-text-muted">درصد سود</label>
            <input
              {...register("profitPercent")}
              className="mt-1 h-10 w-full rounded-lg border border-border px-3"
            />
          </div>

          <Button type="submit" className="w-full">
            اعمال فیلتر
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}