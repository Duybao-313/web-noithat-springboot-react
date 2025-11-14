import type { User } from "./User";

export type Order = {
    id: number;
  status: string;
  create_at: string; 
  payment_method: string;
  totalPrice: number;
  totalQuantity: number;
  UserStore:User
};
