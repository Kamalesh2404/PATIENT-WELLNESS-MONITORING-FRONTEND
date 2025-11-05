import { Category } from "./Category";
export interface DoctorSignupResponse {
    doctorId: number;
    fname: string;
    lname?: string;
    totalExperience: number;
    department: Category;
    mobile: number;
}