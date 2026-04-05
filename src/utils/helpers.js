// Format a number as USD currency
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

// Format a date string (YYYY-MM-DD) into a readable label
export function formatDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Group transactions by month name
export function groupByMonth(transactions) {
  return transactions.reduce((acc, tx) => {
    const month = tx.date.slice(0, 7); // "YYYY-MM"
    if (!acc[month]) acc[month] = [];
    acc[month].push(tx);
    return acc;
  }, {});
}

// Compute spending per category for the current/selected month
export function getSpendingByCategory(transactions) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const map = {};
  for (const tx of expenses) {
    map[tx.category] = (map[tx.category] || 0) + tx.amount;
  }
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);
}

// Get total income, expenses, and net balance from a list of transactions
export function getSummary(transactions) {
  let income = 0;
  let expenses = 0;
  for (const tx of transactions) {
    if (tx.type === "income") income += tx.amount;
    else expenses += tx.amount;
  }
  return {
    income: Math.round(income * 100) / 100,
    expenses: Math.round(expenses * 100) / 100,
    balance: Math.round((income - expenses) * 100) / 100,
  };
}

// Get the current month string "YYYY-MM"
export function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

// Human-readable month label from "YYYY-MM"
export function monthLabel(ym) {
  const [year, month] = ym.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}
