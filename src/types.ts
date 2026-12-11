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
  goal_id: string | null;
  created_at: string;
};

export type Goal = {
  id: string;
  user_id: string;
  name: string;
  budget: number;
  created_at: string;
};
