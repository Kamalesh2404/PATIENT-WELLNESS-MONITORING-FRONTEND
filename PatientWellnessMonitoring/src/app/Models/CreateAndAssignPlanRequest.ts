export interface CreateAndAssignPlanRequest{
    patientId : number;
    planName: string;
    days: number;
    tasks: String[][];
}