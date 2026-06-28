export type Report = {
  id: number;
  projectName: string;
  startDate: string;
  targetAmount: string;
  raisedAmount: string;
  progress: number;
  status: "فعال" | "تکمیل شده" | "اولیه";
};