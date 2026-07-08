"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { PROJECT_OWNER_CHART_DATA } from 
"@/lib/constants/project-owner-panel/project-owner-dashboard/ProjectOwnerChart";

const chartConfig = {
  value: {
    label: "عملکرد",
    color: "var(--primary)",
  },
};

export default function ProjectOwnerChart() {
  return (
    <ChartContainer
      config={chartConfig}
      className="h-72 w-full"
    >
      <BarChart data={PROJECT_OWNER_CHART_DATA}>
        <CartesianGrid vertical={false} />

        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />

        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent />}
        />

        <Bar
          dataKey="value"
          radius={8}
          fill="var(--color-value)"
        />
      </BarChart>
    </ChartContainer>
  );
}