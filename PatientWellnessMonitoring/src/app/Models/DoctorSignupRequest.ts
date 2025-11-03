import { Category } from "./Category";
export interface DoctorSignupRequest {
    fname: string;
    lname?: string;
    totalExperience: number;
    mobile: number;
    password: string;
    department: Category; 
}