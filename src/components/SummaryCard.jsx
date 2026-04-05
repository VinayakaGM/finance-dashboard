import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatCurrency } from "../utils/helpers";

/**
 * SummaryCard — displays a single KPI (balance, income, expenses)
 * Props:
 *   title    string  — card label
 *   amount   number  — value to display
 *   variant  "neutral" | "income" | "expense"
 *   change   number  — % change vs last month (optional)
 *   icon     Component — lucide icon
 */
export default function SummaryCard({ title, amount, variant = "neutral", change, icon: Icon }) {
  const styles = {
    neutral: {
      bg:     "bg-slate-800 dark:bg-slate-700",
      text:   "text-white",
      sub:    "text-slate-300",
      badge:  "bg-slate-700 dark:bg-slate-600",
      iconBg: "bg-white/10",
    },
    income: {
      bg:     "bg-white dark:bg-slate-800",
      text:   "text-slate-800 dark:text-slate-100",
      sub:    "text-slate-400 dark:text-slate-500",
      badge:  "bg-teal-50 dark:bg-teal-900/30",
      iconBg: "bg-teal-50 dark:bg-teal-900/30",
    },
    expense: {
      bg:     "bg-white dark:bg-slate-800",
      text:   "text-slate-800 dark:text-slate-100",
      sub:    "text-slate-400 dark:text-slate-500",
      badge:  "bg-rose-50 dark:bg-rose-900/30",
      iconBg: "bg-rose-50 dark:bg-rose-900/30",
    },
  };

  const s = styles[variant];
  const isPositive = change >= 0;

  return (
    <div
      className={`
        ${s.bg} rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50
        hover:shadow-md dark:hover:shadow-slate-900/40 transition-shadow duration-200
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <p className={`text-sm font-medium ${s.sub}`}>{title}</p>
        {Icon && (
          <div className={`${s.iconBg} p-2 rounded-lg`}>
            <Icon
              size={16}
              className={
                variant === "neutral"
                  ? "text-white"
                  : variant === "income"
                  ? "text-teal-500"
                  : "text-rose-500"
              }
            />
          </div>
        )}
      </div>

      <p
        className={`font-amount text-2xl font-medium tracking-tight ${s.text}`}
      >
        {formatCurrency(amount)}
      </p>

      {/* Change indicator vs last month */}
      {change !== undefined && (
        <div className="flex items-center gap-1.5 mt-3">
          {change === 0 ? (
            <Minus size={13} className="text-slate-400" />
          ) : isPositive ? (
            <TrendingUp size={13} className="text-teal-500" />
          ) : (
            <TrendingDown size={13} className="text-rose-500" />
          )}
          <span
            className={`text-xs font-medium ${
              change === 0
                ? "text-slate-400"
                : isPositive
                ? "text-teal-500"
                : "text-rose-500"
            }`}
          >
            {change > 0 ? "+" : ""}
            {change}% vs last month
          </span>
        </div>
      )}
    </div>
  );
}
