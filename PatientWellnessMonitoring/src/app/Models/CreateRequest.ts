import { Category } from "./Category";

export interface CreateRequest {
  requestDescription: string;
  category: Category;
  patientId: number;
}
