"use client"
import Card from "@/components/ui/Card";

interface InvestmentProject {
  id: number;
  title: string;
  location: string;
  guaranteed: boolean;
  roi: number;
  duration: string;
  remainingCapacity: number;
  progress: number;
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
};

export default function InvestmentProjectCard() {
  return (
    <Card<InvestmentProject>
      data={projectData}
      mapping={{
        title: "title",
        value: "roi",
      }}
      iconPosition="none"
      renderTitle={(title, icon) => (
        <>
          <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
            <div className="flex gap-3">
              <div className="size-12 rounded-xl bg-cover bg-center shrink-0 border border-neutral-border shadow-sm bg-gray-100"></div>
              <div>
                <h3 className="text-lg font-bold text-text-main mb-0.5">{title}</h3>
                <div className="flex items-center gap-1 text-text-secondary text-xs">
                  <span>{projectData.location}</span>
                </div>
              </div>
            </div>
            {projectData.guaranteed && (
              <div className="inline-flex items-center gap-1.5 bg-primary/5 px-2 py-1 rounded-lg border border-primary/10 self-start">
                <span className="text-primary text-xs font-medium">تضمین اصل سرمایه</span>
              </div>
            )}
          </div>
          <div className="h-px bg-neutral-border w-full opacity-60 my-3"></div>
        </>
      )}
      renderValue={(value, unit) => (
        <div className="flex flex-col gap-4">
        
          <div className="flex justify-between items-center gap-4">
            <div className="flex-1">
              <span className="text-text-secondary text-xs font-medium block">بازدهی سالانه (ROI)</span>
              <span className="text-xl font-bold text-text-main font-mono">{projectData.roi}%</span>
            </div>
            <div className="flex-1">
              <span className="text-text-secondary text-xs font-medium block">مدت زمان</span>
              <span className="text-xl font-bold text-text-main">{projectData.duration} ماه</span>
            </div>
            <div className="flex-[2]">
              <span className="text-text-secondary text-xs font-medium block">ظرفیت باقی‌مانده</span>
              <span className="text-base font-bold text-text-main font-mono">
                {projectData.remainingCapacity.toLocaleString()} <span className="text-xs font-normal text-text-secondary">تومان</span>
              </span>
            </div>
          </div>
          
       
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-text-main font-medium">پیشرفت تامین مالی</span>
              <span className="text-primary font-bold font-mono text-xs">{projectData.progress}%</span>
            </div>
            <div className="w-full bg-neutral-border/50 rounded-full h-2 overflow-hidden">
              <div className="bg-primary h-2 rounded-full" style={{ width: `${projectData.progress}%` }}></div>
            </div>
          </div>
        </div>
      )}
      className="bg-white rounded-2xl border border-neutral-border shadow-sm p-4 mt-10"
    />
  );
}