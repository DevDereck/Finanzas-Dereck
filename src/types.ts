export const CATEGORIES = [
  "Comida",
  "Transporte",
  "Hogar",
  "Salud",
  "Ocio",
  "Compras",
  "Servicios",
  "Otros",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Expense = {
  id: string;
  user_id: string;
  title: string;
  category: Category;
  amount: number;
  expense_date: string;
  notes: string | null;
  created_at: string;
};
