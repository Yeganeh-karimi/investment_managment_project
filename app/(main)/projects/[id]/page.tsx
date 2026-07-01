import ProjectDetailsPage from "@/components/pages/main/project-details/ProjectDetailsPage";

import { mockProjectDetails } from "@/lib/constants/projects/mock-project-details";

export default function Page() {
  return (
    <ProjectDetailsPage
      project={mockProjectDetails}
    />
  );
}