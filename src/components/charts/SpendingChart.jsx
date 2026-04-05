import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";
import { getSpendingByCategory } from "../../utils/helpers";
import { CATEGORY_COLORS } from "../../data/mockData";

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 shadow-lg">
      <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">{item.name}</p>
      <p className="font-amount font-medium text-slate-800 dark:text-slate-100">
        ${item.value.toLocaleString()}
      </p>
    </div>
  );
}

export default function SpendingChart() {
  const { transactions } = useApp();
  const data = getSpendingByCategory(transactions);
  const total = data.reduce((sum, d) => sum + d.value, 0);

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50 flex items-center justify-center h-64">
        <p className="text-sm text-slate-400">No expense data yet</p>
      </div>
    );
  }

  // Show top 5 categories, merge rest into "Other"
  const top5 = data.slice(0, 5);
  const otherTotal = data.slice(5).reduce((s, d) => s + d.value, 0);
  const chartData =
    otherTotal > 0 ? [...top5, { name: "Other", value: otherTotal }] : top5;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Spending by Category
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
          All-time expense breakdown
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        {/* Donut chart */}
        <div className="relative w-40 h-40 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={68}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={CATEGORY_COLORS[entry.name] || "#94a3b8"}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="font-amount text-xs text-slate-400 dark:text-slate-500">Total</p>
            <p className="font-amount text-sm font-medium text-slate-800 dark:text-slate-100">
              ${(total / 1000).toFixed(1)}k
            </p>
          </div>
        </div>

        {/* Legend with bar */}
        <ul className="flex-1 space-y-2 w-full min-w-0">
          {chartData.map((item) => {
            const pct = Math.round((item.value / total) * 100);
            const color = CATEGORY_COLORS[item.name] || "#94a3b8";
            return (
              <li key={item.name}>
                <div className="flex items-center justify-between mb-0.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: color }}
                    />
                    <span className="text-xs text-slate-600 dark:text-slate-300 truncate">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-amount text-xs text-slate-500 dark:text-slate-400 ml-2 flex-shrink-0">
                    {pct}%
                  </span>
                </div>
                {/* Progress bar */}
                <div className="h-1 rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
