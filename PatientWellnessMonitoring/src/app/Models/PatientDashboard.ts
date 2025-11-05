import { Doctor } from './Doctor';
import { TaskWithTrackerDto } from './TaskWithTrackerDto';
import { WellnessPlan } from './WellnessPlan';

export interface PatientDashboard {
  todayTasks: TaskWithTrackerDto[];
  wellnessPlan: WellnessPlan;
  assignedDoctor: Doctor
}
