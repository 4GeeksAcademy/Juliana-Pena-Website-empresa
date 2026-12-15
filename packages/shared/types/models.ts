import type { BaseEntity } from "./index";

export type ServiceType =
  | "headhunting"
  | "outsourcing"
  | "corporate-training";

export type Industry =
  | "technology"
  | "retail"
  | "financial-services"
  | "consulting"
  | "other";

export type EnglishLevel =
  | "basic"
  | "intermediate"
  | "advanced"
  | "native";

export type Availability =
  | "immediate"
  | "one-month"
  | "two-to-three-months"
  | "exploring";

export interface Candidate extends BaseEntity {
  fullName: string;
  email: string;
  phone: string;
  country: "Spain" | "USA" | "Other";
  yearsExperience: number;
  industry: Industry;
  englishLevel: EnglishLevel;
  availability: Availability;
    linkedin?: string;
  dataPolicyAccepted: boolean;
  comments?: string;
}

export interface NexovaService extends BaseEntity {
  name: string;
  type: ServiceType;
  description: string;
}

export interface CompanyProfile extends BaseEntity {
  name: string;
  headquarters: string;
  expansionOffice: string;
  employeeCount: number;
  annualRevenueUSD: number;
}
