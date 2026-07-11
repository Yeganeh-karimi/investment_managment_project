"use client";
import { useState } from "react";

import { mockProjects } from "@/lib/constants/projects/mock-projects";
import { TablePagination } from "@/components/ui/TablePagination";
import ProjectCard from "../../main/projects/ProjectsGrid/ProjectCard";

export default function MyProjectsBody() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;
  const totalPages = Math.ceil(mockProjects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProjects = mockProjects.slice(startIndex, endIndex);

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto mt-10">
        {currentProjects.map((project) => (
          <ProjectCard
  key={project.id}
  project={project}
  detailsHref={`/project-details`}
/>
        ))}
      </div>

      {totalPages > 1 && (
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}