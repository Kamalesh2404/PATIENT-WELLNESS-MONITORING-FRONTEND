import { Doctor } from "./Doctor";
import { TaskWithTrackerDto } from "./TaskWithTrackerDto";
import { WellnessPlan } from "./WellnessPlan";

export interface PatientDashboardResponse {
    doctorDto : Doctor;
    wellnessPlanDto: WellnessPlan
    todaySTask: TaskWithTrackerDto[]
}