"use client"
import { ReusableTable } from "@/components/ui/ReusableTable"
import { DOCUMENTATION_PROJECT_TABLE } from "@/lib/types/project-owner-panel/project-details/documentation-project-table-types"
import ProjectStatus from "@/components/ui/statusBadge"
import { NotificationsSection } from "./NotificationsSection"
import { UpcomingEventsSection } from "./UpcomingEventsSection"
import { ProjectProgressChart } from "./ProgressAnalysis"
import { mockProjectProgress } from "@/lib/constants/project-owner-panel/project-details/progress-analysis"

export default function ProjectDetailsSection(){
  return(
      
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
 <div className="lg:col-span-2 flex flex-col gap-6">
 <ProjectProgressChart
  title="تحلیل پیشرفت پروژه"
  description="روند تامین مالی"
  data={mockProjectProgress}
/>
<ReusableTable 
        data={DOCUMENTATION_PROJECT_TABLE}
        columns={[
          { header: "شناسه", accessor: "id", cellClassName: "pt-4" },
           { header: "نام سند", accessor: "name" },
          { header: "تاریخ", accessor: "date" },
          { header: "وضعیت", accessor: (row) => <ProjectStatus status={row.status} /> },
        ]}
        title="مستندات پروژه"
      />
</div>
    <div className="flex flex-col gap-6">
      <NotificationsSection />
       <UpcomingEventsSection />
     </div>
</div>
    )
}