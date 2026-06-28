"use client";

import {Pie, PieChart, Cell} from "recharts";
import {ChartContainer, ChartTooltip, ChartTooltipContent} from "@/components/ui/chart";
import { projectStatus } from "@/lib/constants/project-owner-panel/reports/projectStatus";
import { projectStatusChartConfig } from "@/lib/constants/project-owner-panel/reports/chartConfig";

export default function ProjectStatusChart() {
  const completed =
    projectStatus.find(
      (item) => item.id === "completed",
    )?.value ?? 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-text-main">
          وضعیت پروژه‌ها
        </h3>
        <p className="mt-1 text-sm text-text-muted">
          توزیع پروژه‌ها بر اساس وضعیت
        </p>
      </div>

      <div className="relative flex justify-center">

        <ChartContainer
          config={projectStatusChartConfig}
          className="mx-auto h-[260px] w-[260px]">
          <PieChart>

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent />}
            />

            <Pie
              data={projectStatus}
              dataKey="value"
              nameKey="title"
              innerRadius={75}
              outerRadius={100}
              paddingAngle={4}
              strokeWidth={0}
            >
              {projectStatus.map((item) => (
                <Cell
                  key={item.id}
                  fill={projectStatusChartConfig[item.id].color}
                />
              ))}
            </Pie>

          </PieChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-text-main">
            {completed}%
          </span>

          <span className="text-sm text-text-muted">
            تکمیل شده
          </span>
        </div>
      </div>

    

      <div className="mt-8 space-y-4">
        {projectStatus.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor:
                    projectStatusChartConfig[item.id].color,
                }}
              />
              <span className="text-sm font-medium text-text-main">
                {item.title}
              </span>
            </div>
            <span className="text-sm font-bold text-text-main">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}