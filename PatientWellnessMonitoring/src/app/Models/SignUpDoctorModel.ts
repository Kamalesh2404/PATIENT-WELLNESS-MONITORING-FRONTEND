export interface SignUpDoctorModel {
  fname: string;
  lname: string;
  totalExperience: number;
  mobile: string;
  password?: string;
  patientIds: string[];
}
