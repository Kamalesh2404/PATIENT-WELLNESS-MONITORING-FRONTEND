import { Patient } from "./Patient";

export interface DoctorDashboardResponse{
    assignedPatients:Patient[];
    unassignedPatients:Patient[];
}