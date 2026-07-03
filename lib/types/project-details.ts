import { ProjectStatus } from "./project";

export type DocumentType =
  | "pdf"
  | "excel"
  | "zip";

export interface ProjectDocument {
  id: string;

  title: string;

  size: string;

  type: DocumentType;

  isLocked: boolean;
}

export interface ProjectDetails {
  id: string;

  title: string;

  image: string;

  industry: string;

  status: ProjectStatus;

  projectCode: string;

  shortDescription: string;

  description: string;

  targetAmount: number;

  raisedAmount: number;

  profitPercent: number;

  investorsCount: number;

  remainingDays: number;

  minInvestment: number;

  maxInvestment: number;

  investmentPeriod: number;

  paymentPeriod: string;

  guarantee: string;

  documents: ProjectDocument[];
}