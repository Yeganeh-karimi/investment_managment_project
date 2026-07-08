import ProjectOwnerMessageItem from "./ProjectOwnerMessageItem";
import { PROJECT_OWNER_MESSAGES } from 
"@/lib/constants/project-owner-panel/project-owner-dashboard/ProjectOwnerMessages";

export default function ProjectOwnerMessagesSection() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-slate-50 p-5">
        <h3 className="flex items-center gap-2 font-bold text-text-main">
          پیام‌های مدیریت
        </h3>

        <button className="text-[10px] font-bold text-primary">
          مشاهده همه
        </button>
      </div>

      <div className="divide-y divide-slate-50">
        {PROJECT_OWNER_MESSAGES.map((message) => (
          <ProjectOwnerMessageItem
            key={message.id}
            message={message}
          />
        ))}
      </div>
    </section>
  );
}