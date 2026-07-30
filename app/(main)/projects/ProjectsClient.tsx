"use client";

import { useMemo } from "react";

import HeroSection from "@/components/pages/main/projects/HeroSection";
import ProjectsFilters from "@/components/pages/main/projects/ProjectsFilters";
import ProjectsGrid from "@/components/pages/main/projects/ProjectsGrid/ProjectsGrid";
import ProjectsPagination from "@/components/pages/main/projects/ProjectsGrid/ProjectsPagination";
import ProjectsToolbar from "@/components/pages/main/projects/ProjectsGrid/ProjectsToolbar";

import { ProjectFilters } from "@/lib/types/project-filters";
import { mockProjects } from "@/lib/constants/projects/mock-projects";
import { useQueryParams } from "@/lib/hooks/useQueryParams";

export default function ProjectsPage() {
  const { getAll } = useQueryParams<ProjectFilters>();

  const queryFilters = getAll();

  const filters: ProjectFilters = {
    search: "",
    industry: "",
    status: "",
    minCapital: null,
    maxCapital: null,
    profitPercent: null,
    ...queryFilters,
  };


  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {

      const searchMatch =
        !filters.search ||
        project.title.includes(filters.search) ||
        project.symbol.includes(filters.search);


      const industryMatch =
        !filters.industry ||
        project.industry === filters.industry;


      const statusMatch =
        !filters.status ||
        project.status === filters.status;


      const minCapitalMatch =
        filters.minCapital === null ||
        project.targetAmount >= filters.minCapital;


      const maxCapitalMatch =
        filters.maxCapital === null ||
        project.targetAmount <= filters.maxCapital;


      const profitMatch =
        filters.profitPercent === null ||
        project.profit >= filters.profitPercent;


      return (
        searchMatch &&
        industryMatch &&
        statusMatch &&
        minCapitalMatch &&
        maxCapitalMatch &&
        profitMatch
      );
    });

  }, [filters]);


  return (
    <>
      <HeroSection />

      <section className="mx-auto max-w-7xl px-4 py-8">

        <ProjectsFilters />

        <ProjectsToolbar 
          count={filteredProjects.length} 
        />

        <ProjectsGrid 
          projects={filteredProjects} 
        />

        <ProjectsPagination />

      </section>
    </>
  );
}