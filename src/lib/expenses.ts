export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
}

export const CATEGORIES = [
  "Food", "Groceries", "Transport", "Fuel", "Shopping",
  "Entertainment", "Bills", "Rent", "Health", "Education", "Others"
] as const;

export type Category = typeof CATEGORIES[number];

const STORAGE_KEY = "money-manager-expenses";

export function loadFromLocalStorage(): Expense[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveToLocalStorage(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function addExpense(expenses: Expense[], category: string, amount: number, date: string): Expense[] {
  const newExpense: Expense = {
    id: crypto.randomUUID(),
    category,
    amount,
    date,
  };
  const updated = [newExpense, ...expenses];
  saveToLocalStorage(updated);
  return updated;
}

export function deleteExpense(expenses: Expense[], id: string): Expense[] {
  const updated = expenses.filter((e) => e.id !== id);
  saveToLocalStorage(updated);
  return updated;
}

export function calculateTotals(expenses: Expense[]) {
  const overall = expenses.reduce((sum, e) => sum + e.amount, 0);

  const byCategory: Record<string, number> = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  });

  const byDate: Record<string, number> = {};
  expenses.forEach((e) => {
    byDate[e.date] = (byDate[e.date] || 0) + e.amount;
  });

  return { overall, byCategory, byDate };
}

export function groupByDate(expenses: Expense[]): Record<string, Expense[]> {
  const groups: Record<string, Expense[]> = {};
  expenses.forEach((e) => {
    if (!groups[e.date]) groups[e.date] = [];
    groups[e.date].push(e);
  });
  return groups;
}

export function getCategoryColor(category: string): string {
  const map: Record<string, string> = {
    Food: "hsl(var(--chart-food))",
    Groceries: "hsl(var(--chart-groceries))",
    Transport: "hsl(var(--chart-transport))",
    Fuel: "hsl(var(--chart-fuel))",
    Shopping: "hsl(var(--chart-shopping))",
    Entertainment: "hsl(var(--chart-entertainment))",
    Bills: "hsl(var(--chart-bills))",
    Rent: "hsl(var(--chart-rent))",
    Health: "hsl(var(--chart-health))",
    Education: "hsl(var(--chart-education))",
    Others: "hsl(var(--chart-others))",
  };
  return map[category] || "hsl(var(--muted-foreground))";
}
