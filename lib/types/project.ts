export type ProjectStatus =
  | "active"
  | "funded"
  | "closed";

export type Project = {
  id: string;

  title: string;
  symbol: string;
  description: string;

  industry: string;
  category: string;

  image: string;

  status: ProjectStatus;

  progress: number;

  targetAmount: number;
  fundedAmount: number;

  investors: number;

  profit: number;

  chartData: number[];
};