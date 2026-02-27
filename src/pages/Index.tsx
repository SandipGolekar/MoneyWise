import { useState, useCallback } from "react";
import {
  loadFromLocalStorage,
  addExpense,
  deleteExpense,
  Expense,
} from "@/lib/expenses";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import SummaryPanel from "@/components/SummaryPanel";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Linkedin, Trash2, Wallet } from "lucide-react";
import { toast } from "sonner";

export default function Index() {
  const [expenses, setExpenses] = useState<Expense[]>(loadFromLocalStorage);

  const handleAdd = useCallback(
    (category: string, amount: number, date: string) => {
      setExpenses((prev) => addExpense(prev, category, amount, date));
      toast.success("Expense added");
    },
    [],
  );

  const handleDelete = useCallback((id: string) => {
    setExpenses((prev) => deleteExpense(prev, id));
    toast("Expense removed");
  }, []);

  const handleClearAll = useCallback(() => {
    localStorage.removeItem("money-manager-expenses");
    setExpenses([]);
    toast("All expenses cleared");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/60 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">
              Sandip's MoneyWise
            </h1>
          </div>
          {expenses.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-destructive"
              onClick={handleClearAll}
            >
              <Trash2 className="w-3.5 h-3.5 mr-1" /> Clear All
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <ExpenseForm onAdd={handleAdd} />
        <SummaryPanel expenses={expenses} />
        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      </main>
      <footer className="border-b border-border/50 bg-card/90 backdrop-blur-sm sticky bottom-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-end justify-between">
          <p>&copy; 2026 MoneyWise. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <a href="https://www.facebook.com/sandip.golekar.5">
              <Facebook className="w-6 h-6 text-primary" />
            </a>
            <a href="https://www.instagram.com/sandy_g_1800?igsh=MXgyZXh3bjBhbnB2Mg==">
              <Instagram className="w-6 h-6 text-primary" />
            </a>
            <a href="https://www.linkedin.com/in/sandip-golekar-7ba55b22a">
              <Linkedin className="w-6 h-6 text-primary" />
            </a>
          </p>
          <p>
            Design and developed by <b>Sandip Golekar</b>
          </p>
        </div>
      </footer>
    </div>
  );
}
