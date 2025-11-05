import { TaskStatus } from "./TaskStatus";

export interface TaskWithTrackerDto {
    id: number;
    taskName: string;
    taskNumber: number;
    taskStatus: TaskStatus;
}