export interface PatientSignupRequest {
  fname: string;
  lname?: string;
  age: number;
  mobile: number;
  password: string;
  medicalHistory?: string;
}