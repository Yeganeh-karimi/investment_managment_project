"use client";

import { useForm } from "react-hook-form";

import {
  CreateProjectFormValues,
  createProjectResolver,
} from "@/lib/validation/create-project.validation";

import ProjectInformationSection from "./ProjectInformationSection";
import ProjectFinanceSection from "./ProjectFinanceSection";
import ProjectScheduleSection from "./ProjectScheduleSection";
import ProjectDocumentsSection from "./ProjectDocumentsSection";

export default function CreateNewProjectForm() {
  const { control, handleSubmit } =
    useForm<CreateProjectFormValues>({
      resolver: createProjectResolver,

      defaultValues: {
        projectName: "",
        category: "",
        shortDesc: "",
        fullDesc: "",
        targetAmount: 0,
        minInvest: 0,
        startDate: "",
        endDate: "",
        duration: 0,
        documents: [],
      },
    });

  const onSubmit = (data: CreateProjectFormValues) => {
    console.log(data);
  };

  return (
    <div className="flex flex-1 flex-col p-6 lg:p-10 max-w-5xl mx-auto w-full">
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm dark:border-[#2d283e] dark:bg-[#1e1a2e]">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="divide-y divide-gray-100 dark:divide-[#2d283e]"
        >
          <ProjectInformationSection control={control} />

          <ProjectFinanceSection control={control} />

          <ProjectScheduleSection control={control} />

          <ProjectDocumentsSection control={control} />

          <div className="flex justify-end gap-4 bg-gray-50 p-6 lg:p-8 dark:bg-white/5">
            <button
              type="button"
              className="h-11 rounded-lg border border-gray-200 px-6 text-text-main dark:border-[#3d384e]"
            >
              ذخیره پیش‌نویس
            </button>

            <button
              type="submit"
              className="h-11 rounded-lg bg-primary px-8 text-white shadow-lg shadow-primary/30"
            >
              ثبت پروژه
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}