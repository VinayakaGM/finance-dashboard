import { useApp } from "../context/AppContext";
import { getSummary, groupByMonth } from "../utils/helpers";
import SummaryCard from "./SummaryCard";
import BalanceChart from "./charts/BalanceChart";
import SpendingChart from "./charts/SpendingChart";
import RecentTransactions from "./RecentTransactions";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

export default function Dashboard() {
  const { transactions } = useApp();

  // Summary for all transactions
  const { income, expenses, balance } = getSummary(transactions);

  // Get current and previous month data for change % calculation
  const byMonth = groupByMonth(transactions);
  const months = Object.keys(byMonth).sort();
  const currentMonthKey = months[months.length - 1];
  const prevMonthKey    = months[months.length - 2];

  const current = currentMonthKey ? getSummary(byMonth[currentMonthKey]) : { income: 0, expenses: 0 };
  const prev    = prevMonthKey    ? getSummary(byMonth[prevMonthKey])    : { income: 0, expenses: 0 };

  // Calculate percentage change, avoid divide-by-zero
  function pctChange(curr, prev) {
    if (prev === 0) return 0;
    return Math.round(((curr - prev) / prev) * 100);
  }

  const incomeChange  = pctChange(current.income,   prev.income);
  const expenseChange = pctChange(current.expenses, prev.expenses);

  return (
    <div className="page-enter space-y-5">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Balance"
          amount={balance}
          variant="neutral"
          icon={Wallet}
        />
        <SummaryCard
          title="Total Income"
          amount={income}
          variant="income"
          change={incomeChange}
          icon={TrendingUp}
        />
        <SummaryCard
          title="Total Expenses"
          amount={expenses}
          variant="expense"
          change={expenseChange}
          icon={TrendingDown}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceChart />
        <SpendingChart />
      </div>

      {/* Recent transactions */}
      <RecentTransactions />
    </div>
  );
}
