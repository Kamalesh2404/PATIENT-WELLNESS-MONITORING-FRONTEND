export interface PatientLoginResponse {
  patientId: number;
  fname: string;
  lname?: string;
  age: number;
  mobile: string;
  token: string;
  medicalHistory?: string;
}
