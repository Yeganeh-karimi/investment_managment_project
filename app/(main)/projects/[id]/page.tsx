import { notFound } from "next/navigation";

import ProjectDetailsPage from "@/components/pages/main/project-details/ProjectDetailsPage";

import { mockProjects } from "@/lib/constants/projects/mock-projects";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({
  params,
}: Props) {
  const { id } = await params;

  const project = mockProjects.find(
    (item) => item.id === id
  );

  if (!project) {
    notFound();
  }

  return (
    <ProjectDetailsPage
      project={project}
    />
  );
}