import { Category } from "./Category";

export interface Request {
  id: number;
  requestDescription: string;
  isAccepted: boolean;
  category: Category;
  patientId: number;
}
