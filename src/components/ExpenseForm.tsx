import { useState } from "react";
import { CATEGORIES } from "@/lib/expenses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface ExpenseFormProps {
  onAdd: (category: string, amount: number, date: string) => void;
}

export default function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const today = new Date().toISOString().split("T")[0];
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !amount || !date) return;
    onAdd(category, parseFloat(amount), date);
    setAmount("");
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="glass-card rounded-xl p-5 space-y-4"
    >
      <h2 className="text-lg font-semibold text-foreground">Add Expense</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          type="number"
          placeholder="Amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <Button type="submit" disabled={!category || !amount}>
          <Plus className="w-4 h-4 mr-1" /> Add Expense
        </Button>
      </div>
    </motion.form>
  );
}
