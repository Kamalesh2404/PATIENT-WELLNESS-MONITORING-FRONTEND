export interface NotificationModel {
  id?:string;
  description: string;
  patientId: string;
  doctorId: string;
  isSeen: boolean;
}
