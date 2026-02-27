import { Expense, groupByDate, getCategoryColor } from "@/lib/expenses";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format, parseISO } from "date-fns";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const [filterDate, setFilterDate] = useState("");

  const filtered = filterDate
    ? expenses.filter((e) => e.date === filterDate)
    : expenses;
  const grouped = groupByDate(filtered);
  const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="text-lg font-semibold text-foreground">Expenses</h2>
        <Input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          placeholder="Filter by date"
          className="w-auto"
        />
      </div>

      {sortedDates.length === 0 && (
        <p className="text-muted-foreground text-center py-10">No expenses yet. Add one above!</p>
      )}

      <AnimatePresence>
        {sortedDates.map((date) => {
          const items = grouped[date];
          const dateTotal = items.reduce((s, e) => s + e.amount, 0);
          return (
            <motion.div
              key={date}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3 bg-muted/50 border-b border-border/50">
                <span className="font-medium text-sm text-foreground">
                  {format(parseISO(date), "EEEE, MMM d, yyyy")}
                </span>
                <span className="text-sm font-semibold text-primary">
                  ₹{dateTotal.toLocaleString()}
                </span>
              </div>
              <ul className="divide-y divide-border/40">
                {items.map((exp) => (
                  <motion.li
                    key={exp.id}
                    layout
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center justify-between px-5 py-3 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: getCategoryColor(exp.category) }}
                      />
                      <span className="text-sm text-foreground">{exp.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-foreground">₹{exp.amount.toLocaleString()}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
                        onClick={() => onDelete(exp.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
