import { Category } from "./Category";

export interface DoctorLoginResponse {
    mobile: number;
    doctorId: number;
    fname: string;
    lname?: string;
    totalExperience: number;
    department: Category;
    token: string;
}