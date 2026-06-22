import ProjectCard from "./ProjectCard";
import { Project } from "@/lib/types/project";

const mockProjects: Project[] = [
  {
    id: "1",
    title: "توسعه خط تولید پلیمری",
    symbol: "IP-204",
    description:
      "طرح توسعه کارخانه تولید قطعات پلیمری پیشرفته جهت صادرات",
    industry: "industrial",
    image: "/images/img-1.jpg",
    status: "active",
    progress: 65,
    targetAmount: 50000,
    raisedAmount: 32500,
    profit: 32,
    chartData: [30, 45, 40, 65, 55, 85],
  },
];

export default function ProjectsGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {mockProjects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}