import { separateThousands } from "@/lib/utils/separateThousands";
import { ChartSpline, Hourglass, Scale, TrendingUp } from "lucide-react";
import { ProfitReportCard } from "./ProfitReportCard";

export default function ProfitReportInformation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <ProfitReportCard
        title="سود کل دریافتی"
        value="5000000"
        unit="تومان"
        icon={<Scale />}
        iconClassName="p-3 rounded-xl bg-primary/10 text-primary"
        badge={{
          text: "+۱۲.۵٪",
          icon: <TrendingUp />,
          className:
            "flex items-center text-primary text-xs font-black bg-primary/10 px-3 py-1.5 rounded-full tabular-nums",
        }}
        bottomBarClassName="bg-primary/20"
      />

      <ProfitReportCard
        title="در انتظار پرداخت"
        value={separateThousands("12222222")}
        unit="تومان"
        icon={<Hourglass />}
        iconClassName="p-3 rounded-xl bg-amber-50 text-amber-600"
        badge={{
          text: "۲ فاکتور",
          className:
            "text-text-sub text-xs font-bold tabular-nums bg-gray-100 px-3 py-1 rounded-full",
        }}
      />

      <ProfitReportCard
        title="میانگین بازدهی (ROI)"
        value="۲۴.۸٪"
        unit="سالانه"
        icon={<ChartSpline />}
        iconClassName="p-3 rounded-xl bg-purple-50 text-purple-600"
        badge={{
          text: "ANNUALIZED",
          className:
            "text-purple-600 text-[10px] font-black uppercase tracking-widest bg-purple-50 px-3 py-1 rounded-full",
        }}
      />
    </div>
  );
}
