import { featuredProjects } from "@/lib/constants/featured-projects.data";
import ProjectCard from "./ProjectCard";
import { ArrowLeft } from "lucide-react";

export default function FeaturedProjects() {
  return (
    <section id="featured-projects" className="py-20">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex items-center justify-between">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-text-main">
              طرح‌های سرمایه‌گذاری منتخب
            </h2>
            <p className="mt-4 text-text-muted">
              بهترین فرصت‌های سرمایه‌گذاری در دسترس شما
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm transition-all hover:gap-3">
            مشاهده تمام فرصت‌ها
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}