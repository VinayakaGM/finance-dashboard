import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  getSpendingByCategory,
  groupByMonth,
  getSummary,
  formatCurrency,
  monthLabel,
} from "../utils/helpers";
import { CATEGORY_COLORS } from "../data/mockData";
import { TrendingDown, TrendingUp, Flame, PiggyBank, AlertCircle } from "lucide-react";

// Custom tooltip for the monthly comparison bar chart
function BarTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 shadow-lg text-sm">
      <p className="font-medium text-slate-700 dark:text-slate-200 mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-slate-500 dark:text-slate-400 capitalize">{p.dataKey}:</span>
          <span className="font-amount font-medium text-slate-700 dark:text-slate-200">
            {formatCurrency(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Insights() {
  const { transactions } = useApp();

  // --- Compute all insight data ---
  const { monthlyData, topCategory, savingsRate, biggestMonth, trend } = useMemo(() => {
    const byMonth = groupByMonth(transactions);
    const months  = Object.keys(byMonth).sort();

    // Monthly income vs expenses for bar chart
    const monthlyData = months.map((m) => {
      const { income, expenses } = getSummary(byMonth[m]);
      return {
        month:    m.slice(5, 7) + "/" + m.slice(2, 4), // "MM/YY"
        income,
        expenses,
        savings:  Math.max(0, income - expenses),
      };
    });

    // Top spending category (all time)
    const spendByCategory = getSpendingByCategory(transactions);
    const topCategory     = spendByCategory[0] || null;

    // Average savings rate
    const totals     = getSummary(transactions);
    const savingsRate = totals.income > 0
      ? Math.round(((totals.income - totals.expenses) / totals.income) * 100)
      : 0;

    // Month with highest spending
    const biggestMonth = monthlyData.reduce(
      (max, m) => (m.expenses > (max?.expenses || 0) ? m : max),
      null
    );

    // Spending trend: compare last two months
    const lastTwo = monthlyData.slice(-2);
    let trend = "stable";
    if (lastTwo.length === 2) {
      const diff = lastTwo[1].expenses - lastTwo[0].expenses;
      if (diff > 50)  trend = "up";
      if (diff < -50) trend = "down";
    }

    return { monthlyData, topCategory, savingsRate, biggestMonth, trend };
  }, [transactions]);

  // --- Generate plain-language observations ---
  const observations = useMemo(() => {
    const obs = [];
    if (savingsRate >= 30) {
      obs.push({ type: "success", text: `You're saving ${savingsRate}% of your income — that's excellent! Financial advisors recommend at least 20%.` });
    } else if (savingsRate >= 10) {
      obs.push({ type: "info", text: `Your savings rate is ${savingsRate}%. You're on the right track — aim for 20%+ for long-term financial health.` });
    } else {
      obs.push({ type: "warning", text: `Your savings rate is only ${savingsRate}%. Try to reduce discretionary spending to build a stronger safety net.` });
    }

    if (topCategory) {
      obs.push({
        type: "info",
        text: `"${topCategory.name}" is your biggest expense category at ${formatCurrency(topCategory.value)} total. Consider whether there's room to cut back here.`,
      });
    }

    if (trend === "up") {
      obs.push({ type: "warning", text: "Your expenses have increased compared to last month. Review your recent transactions to spot any surprises." });
    } else if (trend === "down") {
      obs.push({ type: "success", text: "Great news — your spending went down this month compared to last month. Keep it up!" });
    }

    return obs;
  }, [savingsRate, topCategory, trend]);

  const noData = transactions.length === 0;

  return (
    <div className="page-enter space-y-5">
      {noData ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-10 border border-slate-100 dark:border-slate-700 text-center">
          <p className="text-3xl mb-3">📊</p>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            No data yet. Add some transactions to see insights.
          </p>
        </div>
      ) : (
        <>
          {/* KPI strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InsightKPI
              label="Savings Rate"
              value={`${savingsRate}%`}
              sub="of total income saved"
              icon={PiggyBank}
              color={savingsRate >= 20 ? "teal" : savingsRate >= 10 ? "amber" : "rose"}
            />
            <InsightKPI
              label="Top Expense Category"
              value={topCategory?.name || "—"}
              sub={topCategory ? formatCurrency(topCategory.value) + " total" : ""}
              icon={Flame}
              color="orange"
            />
            <InsightKPI
              label="Spending Trend"
              value={trend === "up" ? "Increasing" : trend === "down" ? "Decreasing" : "Stable"}
              sub="vs previous month"
              icon={trend === "down" ? TrendingDown : TrendingUp}
              color={trend === "down" ? "teal" : trend === "up" ? "rose" : "slate"}
            />
          </div>

          {/* Monthly income vs expenses bar chart */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
            <div className="mb-5">
              <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Monthly Comparison
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                Income vs expenses, month by month
              </p>
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={monthlyData} barGap={4} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-700" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip content={<BarTooltip />} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                />
                <Bar dataKey="income"   fill="#14b8a6" radius={[4, 4, 0, 0]} maxBarSize={32} name="Income"   />
                <Bar dataKey="expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={32} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category breakdown table */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
            <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-4">
              All-Time Category Breakdown
            </h2>
            <CategoryTable transactions={transactions} />
          </div>

          {/* Observations */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50 space-y-3">
            <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Observations
            </h2>
            {observations.map((obs, i) => (
              <ObservationCard key={i} type={obs.type} text={obs.text} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// --- Sub-components ---

function InsightKPI({ label, value, sub, icon: Icon, color }) {
  const colorMap = {
    teal:   "text-teal-500  bg-teal-50  dark:bg-teal-900/30",
    rose:   "text-rose-500  bg-rose-50  dark:bg-rose-900/30",
    amber:  "text-amber-500 bg-amber-50 dark:bg-amber-900/30",
    orange: "text-orange-500 bg-orange-50 dark:bg-orange-900/30",
    slate:  "text-slate-500 bg-slate-100 dark:bg-slate-700",
  };
  const cls = colorMap[color] || colorMap.slate;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50 hover:shadow-sm transition-shadow">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${cls}`}>
        <Icon size={17} />
      </div>
      <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">{label}</p>
      <p className="text-lg font-semibold text-slate-800 dark:text-slate-100 leading-tight">
        {value}
      </p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
    </div>
  );
}

function CategoryTable({ transactions }) {
  const data  = getSpendingByCategory(transactions);
  const total = data.reduce((s, d) => s + d.value, 0);

  if (data.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-4">No expense data</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 dark:border-slate-700">
            <th className="text-left text-xs font-semibold text-slate-400 dark:text-slate-500 pb-2">Category</th>
            <th className="text-right text-xs font-semibold text-slate-400 dark:text-slate-500 pb-2">Amount</th>
            <th className="text-right text-xs font-semibold text-slate-400 dark:text-slate-500 pb-2">Share</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const color = CATEGORY_COLORS[row.name] || "#94a3b8";
            const pct   = total > 0 ? Math.round((row.value / total) * 100) : 0;
            return (
              <tr key={row.name} className="border-b border-slate-50 dark:border-slate-700/50 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="py-2.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                  <span className="text-slate-700 dark:text-slate-300">{row.name}</span>
                </td>
                <td className="py-2.5 text-right font-amount text-slate-600 dark:text-slate-400">
                  {formatCurrency(row.value)}
                </td>
                <td className="py-2.5 text-right">
                  <span
                    className="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ background: color + "18", color }}
                  >
                    {pct}%
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ObservationCard({ type, text }) {
  const styles = {
    success: "bg-teal-50  dark:bg-teal-900/20  text-teal-700  dark:text-teal-400  border-teal-100  dark:border-teal-800",
    warning: "bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-800",
    info:    "bg-blue-50  dark:bg-blue-900/20  text-blue-700  dark:text-blue-400  border-blue-100  dark:border-blue-800",
  };

  const icons = {
    success: <TrendingDown size={15} />,
    warning: <AlertCircle size={15} />,
    info:    <AlertCircle size={15} />,
  };

  return (
    <div className={`flex items-start gap-3 p-3.5 rounded-xl border text-sm ${styles[type] || styles.info}`}>
      <span className="flex-shrink-0 mt-0.5">{icons[type]}</span>
      <p className="leading-relaxed">{text}</p>
    </div>
  );
}
