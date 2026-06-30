"use client";

import {Bar, BarChart, CartesianGrid, XAxis} from "recharts";
import {ChartContainer, ChartTooltip, ChartTooltipContent} from "@/components/ui/chart";
import { comparisonProjects } from "@/lib/constants/project-owner-panel/reports/comparisonProjects";

const chartConfig = {
  funded: {
    label: "جذب شده",
    color: "hsl(var(--primary))",
  },
  target: {
    label: "هدف",
    color: "#e5e7eb",
  },
};

export default function ProjectComparisonChart() {
  return (
    <section className="col-span-1 lg:col-span-2 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-bold text-text-dark">
          مقایسه پروژه‌ها از نظر تأمین مالی
        </h3>

        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-text-muted">جذب شده</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-gray-200" />
            <span className="text-text-muted">هدف</span>
          </div>
        </div>
      </div>

      <ChartContainer
        config={chartConfig}
        className="h-[320px] w-full"
      >
        <BarChart data={comparisonProjects}>
          <CartesianGrid vertical={false} strokeDasharray="4 4" />

          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
          />

          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent />}
          />

          <Bar
            dataKey="target"
            fill="#e5e7eb"
            radius={[8, 8, 0, 0]}
          />

          <Bar
            dataKey="funded"
            fill="#8b5cf6"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </section>
  );
}