"use client"
import Card from "@/components/ui/Card";
import { toPersianNumber } from "@/lib/utils/Numberformat";
import { MapPin } from "lucide-react";
interface InvestmentProject {
  id: number;
  title: string;
  location: string;
  guaranteed: boolean;
  roi: number;
  duration: string;
  remainingCapacity: number;
  progress: number;
  image: string;
}

const projectData: InvestmentProject = {
  id: 1,
  title: "مجتمع تجاری اداری آلفا",
  location: "تهران، منطقه ۱",
  guaranteed: true,
  roi: 24,
  duration: "۱۲",
  remainingCapacity: 450000000,
  progress: 75,
  image: "/images/img-1.jpg",
};

export default function InvestmentProjectCard() {
  const d = projectData;
  const infoItems = [
    { label: "بازدهی سالانه (ROI)", value: `${toPersianNumber(d.roi)}%`, className: "flex-1" },
    { label: "مدت زمان", value: `${d.duration} ماه`, className: "flex-1" },
    { label: "ظرفیت باقی‌مانده", value: toPersianNumber(d.remainingCapacity), unit: "تومان", className: "flex-1" },
  ];
  return (
    <Card<InvestmentProject>
      data={d}
      mapping={{
        title: "title",
        value: "roi",
      }}
      renderTitle={(title) => (
        <>
          <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
            <div className="flex gap-3">
              <div className="size-12 rounded-xl bg-cover bg-center shrink-0 shadow-sm"
                style={{ backgroundImage: `url(${d.image})` }}>
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-main mb-0.5">{title}</h3>
                <div className="flex items-center gap-1 text-text-secondary text-xs">
                   < MapPin className="size-4"/>
                  <span>{d.location}</span>
                </div>
              </div>
            </div>
            {d.guaranteed && (
              <div className="inline-flex items-center gap-1.5 bg-primary/5 px-2 py-1 rounded-lg border border-primary/10 self-start">
                <span className="text-primary text-xs font-medium">تضمین اصل سرمایه</span>
              </div>
            )}
          </div>
          <div className="h-px bg-neutral-border w-full opacity-60 my-3"></div>
        </>
      )}
      renderValue={() => (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center gap-4">
            {infoItems.map((item, index) => (
              <div key={index} className={item.className}>
                <span className="text-gray-800 text-xs font-medium block mb-1">{item.label}</span>
                <span className="text-xl font-bold text-text-main">
                  {item.value} {item.unit && <span className="text-xs font-normal text-text-secondary">{item.unit}</span>}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-text-main font-medium">پیشرفت تامین مالی</span>
              <span className="text-primary font-bold font-mono text-xs">{toPersianNumber(d.progress)}%</span>
            </div>
            <div className="w-full bg-neutral-border/50 rounded-full h-2 overflow-hidden">
              <div className="bg-primary h-2 rounded-full" style={{ width: `${d.progress}%` }}></div>
            </div>
          </div>
        </div>
      )}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mt-10"
    />
  );
}