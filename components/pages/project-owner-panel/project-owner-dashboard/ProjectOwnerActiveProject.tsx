import ProjectOwnerActiveProjectHeader from "./ProjectOwnerActiveProjectHeader";
import ProjectOwnerActiveProjectInfo from "./ProjectOwnerActiveProjectInfo";
import ProjectOwnerProgress from "./ProjectOwnerProgress";

import { PROJECT_OWNER_ACTIVE_PROJECT } from 
"@/lib/constants/project-owner-panel/project-owner-dashboard/ProjectOwnerActiveProject";

export default function ProjectOwnerActiveProject() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
      <ProjectOwnerActiveProjectHeader
        title="وضعیت فعال‌ترین طرح"
        status={PROJECT_OWNER_ACTIVE_PROJECT.status}
      />

      <div className="p-8">
        <ProjectOwnerActiveProjectInfo
          project={PROJECT_OWNER_ACTIVE_PROJECT}
        />

        <ProjectOwnerProgress
          progress={PROJECT_OWNER_ACTIVE_PROJECT.progress}
        />
      </div>
    </div>
  );
}