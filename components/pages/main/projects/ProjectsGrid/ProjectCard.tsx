import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Lock,
  ArrowLeft,
} from "lucide-react";

import { Project } from "@/lib/types/project";

const statusConfig = {
  active: {
    label: "پذیره‌نویسی فعال",
    badge:
      "bg-primary/10 text-primary border-primary/20",
  },

  funded: {
    label: "تکمیل تأمین مالی",
    badge:
      "bg-blue-50 text-blue-600 border-blue-200",
  },

  closed: {
    label: "بسته شده",
    badge:
      "bg-amber-50 text-amber-700 border-amber-200",
  },
};

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const status = statusConfig[project.status];

  return (
    <article
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-border
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >

      <div className="relative h-52 overflow-hidden">
        <Image
          fill
          src={project.image}
          alt={project.title}
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute right-3 top-3">
          <span
            className={`
              rounded-full
              border
              px-3
              py-1
              text-xs
              font-bold
              backdrop-blur
              ${status.badge}
            `}
          >
            {status.label}
          </span>
        </div>

        <div className="absolute bottom-4 right-4 text-white">
          <p className="text-xs opacity-80">
            {project.industry}
          </p>

          <h3 className="mt-1 text-lg font-bold">
            {project.title}
          </h3>
        </div>
      </div>

      <div className="flex flex-col gap-5 p-5">
        <div className="flex items-center justify-between">
          <span
            className="
              rounded-lg
              border
              border-border
              bg-muted
              px-2
              py-1
              text-xs
              text-muted-foreground
            "
          >
            {project.symbol}
          </span>

          <span className="text-sm font-bold text-primary">
            سود {project.profit}%
          </span>
        </div>

        <p className="line-clamp-2 text-sm text-muted-foreground">
          {project.description}
        </p>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              پیشرفت تأمین مالی
            </span>

            <div className="flex items-center gap-1 font-bold text-primary">
              <TrendingUp className="h-4 w-4" />

              {project.progress}%
            </div>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{
                width: `${project.progress}%`,
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-border">
          <div className="bg-muted/30 p-3 text-center">
            <p className="mb-1 text-[11px] text-muted-foreground">
              مبلغ هدف
            </p>

            <p className="font-bold">
              {project.targetAmount.toLocaleString()}
            </p>
          </div>

          <div className="border-r border-border bg-muted/30 p-3 text-center">
            <p className="mb-1 text-[11px] text-muted-foreground">
              جذب شده
            </p>

            <p className="font-bold">
              {project.raisedAmount.toLocaleString()}
            </p>
          </div>
        </div>

        <Button
          className="mt-auto w-full text-white gap-2"
          disabled={project.status === "closed"}
        >
          {project.status === "closed" ? (
            <>
              <Lock className="h-4 w-4" />
              بسته شده
            </>
          ) : (
            <>
              بررسی پروژه
              <ArrowLeft className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </article>
  );
}