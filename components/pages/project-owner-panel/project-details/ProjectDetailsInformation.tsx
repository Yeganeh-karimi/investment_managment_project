import { TrendingUp, Target, Wallet, Building } from "lucide-react";
import { ProjectDetailsCard } from "./ProjectDetailsCard";
import { ProjectFinancialCard } from "./ProjectDetailsAmount";

export default function ProjectDetailsInformation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <ProjectDetailsCard
        title="نام پروژه"
        description="برج تجاری اداری آسمان"
        date="1402/2/3"
        icon={<Building />}
        iconClassName="p-3 rounded-xl bg-primary/10 text-primary"
        badge={{
          text: "+۱۲.۵٪",
          icon: <TrendingUp />,
          className:
            "flex items-center text-primary text-xs font-black bg-primary/10 px-3 py-1.5 rounded-full tabular-nums",
        }}
      />

    
<ProjectFinancialCard
  className="md:col-span-2"
  targetAmount={{
    icon: <Target className="text-sm" />,
    iconClassName: "p-1.5 bg-purple-50 text-primary rounded-md",
    label: "مبلغ هدف",
    amount: 50000000000,
    currency: "ریال",
  }}
  raisedAmount={{
    icon: <Wallet className="text-sm" />,
    iconClassName: "p-1.5 bg-indigo-50 text-indigo-600 rounded-md",
    label: "مبلغ جذب‌شده",
    amount: 32500000000,
    currency: "ریال",
  }}
  progress={{
    percentage: 65,
    label: "۶۵٪ تأمین شده",
    remainingTime: "زمان باقی‌مانده: ۱۴ روز",
  }}
/>
    </div>
  );
}