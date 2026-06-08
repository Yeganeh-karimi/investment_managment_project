export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;

  targetAmount: number;
  fundedAmount: number;

  investors: number;
}