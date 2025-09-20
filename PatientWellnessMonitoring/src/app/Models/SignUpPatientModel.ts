export interface SignUpPatientModel{
  fname:string;
  lname:string;
  age:number;
  mobile:string;
  password?:string;
  medicalHistory:string | null;
  doctor:string
}
