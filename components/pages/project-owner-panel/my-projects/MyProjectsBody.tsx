"use client";
import { useState } from "react";
import ProjectCard from "../../main/home/featured-projects/ProjectCard";
import { featuredProjects } from "@/lib/constants/featured-projects.data";
import { TablePagination } from "@/components/ui/TablePagination";

export default function MyProjectsBody() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;
  const totalPages = Math.ceil(featuredProjects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProjects = featuredProjects.slice(startIndex, endIndex);

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto mt-10">
        {currentProjects.map((project) => (
          <ProjectCard key={project.id} project={project} detailsHref={"project-details"} />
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