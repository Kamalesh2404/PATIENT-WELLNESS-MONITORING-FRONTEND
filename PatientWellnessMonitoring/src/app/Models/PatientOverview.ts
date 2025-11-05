import { WellnessPlan } from "./WellnessPlan";

export interface PatientOverviewDto {
  adherencePercent: number;
  numberOfDaysCompleted: number;
  totalNumberOfDays: number;
  trackerArray: string[][];
  assignedPlan: WellnessPlan;
}