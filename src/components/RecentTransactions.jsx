import { useApp } from "../context/AppContext";
import { formatCurrency, formatDate } from "../utils/helpers";
import { CATEGORY_COLORS } from "../data/mockData";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

// Shows the 5 most recent transactions on the dashboard overview
export default function RecentTransactions() {
  const { transactions, setActivePage } = useApp();

  // Most recent first, top 5
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  if (recent.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
        <p className="text-sm text-slate-400 text-center py-8">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Recent Transactions
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Last 5 activities</p>
        </div>
        <button
          onClick={() => setActivePage("transactions")}
          className="text-xs font-medium text-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
        >
          View all →
        </button>
      </div>

      <ul className="space-y-1">
        {recent.map((tx) => {
          const color = CATEGORY_COLORS[tx.category] || "#94a3b8";
          const isIncome = tx.type === "income";

          return (
            <li
              key={tx.id}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              {/* Category dot icon */}
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: color + "20" }}
              >
                {isIncome ? (
                  <ArrowDownLeft size={14} style={{ color }} />
                ) : (
                  <ArrowUpRight size={14} style={{ color }} />
                )}
              </div>

              {/* Description + date */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">
                  {tx.description}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {formatDate(tx.date)}
                </p>
              </div>

              {/* Amount */}
              <span
                className={`font-amount text-sm font-medium flex-shrink-0 ${
                  isIncome
                    ? "text-teal-500"
                    : "text-rose-500"
                }`}
              >
                {isIncome ? "+" : "-"}
                {formatCurrency(tx.amount)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
