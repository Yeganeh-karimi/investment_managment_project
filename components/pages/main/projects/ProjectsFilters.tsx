"use client";

import { useState } from "react";
import { Search, Building2, BarChart3, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import FinancialFiltersSheet from "./FinancialFiltersSheet.tsx";

export default function ProjectsFilters() {
  return (
    <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">

        {/* Search */}
        <div className="md:col-span-4 lg:col-span-5">
          <label className="mb-1.5 block text-xs font-semibold uppercase text-text-muted">
            جستجو در نمادها
          </label>

          <div className="relative">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />

            <Input
              placeholder="نام پروژه، صنعت یا نماد..."
              className="pr-10 bg-primary-50 pt-5 pb-5 rounded-xl border-2 border-border"
            />
          </div>
        </div>

        {/* Industry */}
        <div className="md:col-span-3 lg:col-span-3">
          <label className="mb-1.5 block text-xs font-semibold uppercase text-text-muted">
            صنعت
          </label>

          <div className="relative">
            <Building2 className="absolute right-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-text-muted" />

            <select className="h-11 w-full rounded-xl border-2 border-border bg-primary-50 pr-10 pl-4 text-sm focus:border-primary focus:outline-none">
              <option>همه صنایع</option>
              <option>فناوری اطلاعات</option>
              <option>تولیدی و صنعتی</option>
              <option>کشاورزی مدرن</option>
              <option>انرژی‌های تجدیدپذیر</option>
            </select>
          </div>
        </div>

        {/* Status */}
        <div className="md:col-span-3 lg:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase text-text-muted">
            وضعیت نماد
          </label>

          <div className="relative">
            <BarChart3 className="absolute right-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-text-muted" />

            <select className="h-11 w-full rounded-xl border-2 border-border bg-primary-50 pr-10 pl-4 text-sm focus:border-primary focus:outline-none">
              <option>همه وضعیت‌ها</option>
              <option>پذیره‌نویسی فعال</option>
              <option>تکمیل وجه</option>
              <option>در صف بررسی</option>
            </select>
          </div>
        </div>

        {/* Financial Filters Button */}
        <div className="md:col-span-2 lg:col-span-2">
          <FinancialFiltersSheet>
            <button
              type="button"
              className="
                flex h-11 w-full items-center justify-center gap-2
                rounded-xl bg-primary text-sm font-bold text-white
                shadow-sm transition-all
                hover:bg-primary-dark
              "
            >
              <SlidersHorizontal className="h-4 w-4" />
              فیلترهای مالی
            </button>
          </FinancialFiltersSheet>
        </div>

      </div>
    </section>
  );
}