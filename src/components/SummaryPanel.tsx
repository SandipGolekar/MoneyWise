import { Expense, calculateTotals, getCategoryColor, CATEGORIES } from "@/lib/expenses";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Wallet, TrendingUp, CalendarDays } from "lucide-react";

interface SummaryPanelProps {
  expenses: Expense[];
}

export default function SummaryPanel({ expenses }: SummaryPanelProps) {
  const { overall, byCategory, byDate } = calculateTotals(expenses);

  const chartData = CATEGORIES
    .filter((c) => byCategory[c])
    .map((c) => ({ name: c, value: byCategory[c], color: getCategoryColor(c) }));

  const uniqueDates = Object.keys(byDate).length;

  return (
    <div className="space-y-4">
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-xl p-5 flex items-center gap-4"
        >
          <div className="p-2.5 rounded-lg bg-primary/10">
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Spent</p>
            <p className="text-xl font-bold text-foreground">₹{overall.toLocaleString()}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05 }}
          className="glass-card rounded-xl p-5 flex items-center gap-4"
        >
          <div className="p-2.5 rounded-lg bg-accent/20">
            <TrendingUp className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Categories Used</p>
            <p className="text-xl font-bold text-foreground">{chartData.length}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-5 flex items-center gap-4"
        >
          <div className="p-2.5 rounded-lg bg-secondary">
            <CalendarDays className="w-5 h-5 text-secondary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Days Tracked</p>
            <p className="text-xl font-bold text-foreground">{uniqueDates}</p>
          </div>
        </motion.div>
      </div>

      {/* Chart + category breakdown */}
      {chartData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Category Breakdown</h3>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-48 h-48 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {chartData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => `₹${value.toLocaleString()}`}
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid hsl(var(--border))",
                      background: "hsl(var(--card))",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-x-6 gap-y-2 w-full">
              {chartData.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-muted-foreground">{d.name}</span>
                  </div>
                  <span className="font-medium text-foreground">₹{d.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
