export interface Notification {
  id: string;
  description: string;
  patientId: string;
  doctorId: string;
  isSeen: boolean;
}
