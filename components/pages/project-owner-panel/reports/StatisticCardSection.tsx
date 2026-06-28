"use client";

import StatisticCard from "./StatisticCard";
import { statistics } from "@/lib/constants/project-owner-panel/reports/StatisticsCard";

export default function StatisticsCards() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

      {statistics.map((item) => (
        <StatisticCard
          key={item.id}
          title={item.title}
          value={item.value}
          unit={item.unit}
          icon={item.icon}
          iconClass={item.iconClass}
          footer={item.footer}
        />
      ))}

    </section>
  );
}