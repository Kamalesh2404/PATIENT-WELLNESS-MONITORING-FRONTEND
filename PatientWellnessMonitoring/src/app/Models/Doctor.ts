import { Category } from "./Category";

export interface Doctor{
  id:number;
  fname:string;
  lname:string;
  mobile:number;
  department:Category;
  totalExperience:number;
}
