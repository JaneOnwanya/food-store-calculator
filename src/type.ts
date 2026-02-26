import { MenuItem } from "./menu";

export type OrderItem = {
  item: MenuItem;
  quantity: number;
};

export type Order = {
  items: OrderItem[];
  hasMemberCard: boolean;
};

export type PriceBreakdown = {
  subtotal: number;
  doubleOrderDiscount: number;
  memberDiscount: number;
  total: number;
};