import { Project } from "@/lib/types/project";

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:shadow-lg">

      {/* IMAGE */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* STATUS BADGE */}
        <div className="absolute right-3 top-3">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary backdrop-blur">
            {project.status === "active" && "پذیره‌نویسی فعال"}
            {project.status === "funded" && "تکمیل شده"}
            {project.status === "closed" && "بسته شده"}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-5 gap-4">

        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-text-main group-hover:text-primary transition">
              {project.title}
            </h3>

            <span className="text-xs text-gray-500 border px-2 py-0.5 rounded">
              {project.symbol}
            </span>
          </div>

          <p className="mt-2 text-sm text-text-muted line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* PROGRESS */}
        <div>
          <div className="flex justify-between text-xs mb-2">
            <span>پیشرفت تأمین مالی</span>
            <span className="font-bold text-primary">
              {project.progress}%
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-gray-100">
            <div
              className="h-2 rounded-full bg-primary"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        {/* FOOTER NUMBERS */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-gray-50 p-2 text-center">
            هدف: {project.targetAmount.toLocaleString()}
          </div>
          <div className="rounded-lg bg-gray-50 p-2 text-center">
            جذب: {project.raisedAmount.toLocaleString()}
          </div>
        </div>

        {/* CTA */}
        <button className="mt-auto rounded-lg border py-2 text-sm font-bold transition hover:bg-primary hover:text-white">
          بررسی پروژه
        </button>
      </div>
    </article>
  );
}