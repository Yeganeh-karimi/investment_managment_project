import ProjectOwnerDashboardCard from "./ProjectOwnerDashboardCard";
import { PROJECT_OWNER_DASHBOARD_CARDS } from 
"@/lib/constants/project-owner-panel/project-owner-dashboard/projectOwnerDashboardCards";

export default function ProjectOwnerDashboardCards() {
  return (
    <section>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PROJECT_OWNER_DASHBOARD_CARDS.map((card) => (
          <ProjectOwnerDashboardCard
            key={card.title}
            card={card}
          />
        ))}
      </div>
    </section>
  );
}