export interface PatientSignupResponse {
  patientId: number;
  fname: string;
  lname?: string;
  age: number;
  mobile: string;
  medicalHistory?: string;
}
