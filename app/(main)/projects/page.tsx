import HeroSection from "@/components/pages/main/projects/HeroSection";
import ProjectsFilters from "@/components/pages/main/projects/ProjectsFilters";
import ProjectsGrid from "@/components/pages/main/projects/ProjectsGrid/ProjectsGrid";
import ProjectsPagination from "@/components/pages/main/projects/ProjectsGrid/ProjectsPagination";

export default function ProjectsPage() {
  return (
    <main className="bg-background min-h-screen">
      <HeroSection />
      <div className="container mx-auto px-4">
        <ProjectsFilters />
        <ProjectsGrid />
        <ProjectsPagination />
      </div>
    </main>
  );
}