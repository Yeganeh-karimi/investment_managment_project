import ProjectOwnerStatsCard from "./ProjectOwnerStatsCard";

import { PROJECT_OWNER_STATS_CARDS } from "@/lib/constants/project-owner-panel/project-owner-dashboard/ProjectOwnerStatsCards";

export default function ProjectOwnerStatsSection() {
  return (
    <section>
      <div className="grid grid-cols-1 gap-4">
        {PROJECT_OWNER_STATS_CARDS.map((card) => (
          <ProjectOwnerStatsCard
            key={card.title}
            card={card}
          />
        ))}
      </div>
    </section>
  );
}