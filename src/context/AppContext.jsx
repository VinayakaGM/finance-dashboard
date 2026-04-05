import { createContext, useContext, useState, useEffect } from "react";
import { MOCK_TRANSACTIONS } from "../data/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Load transactions from localStorage or use mock data
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("financeflow_transactions");
      return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
    } catch {
      return MOCK_TRANSACTIONS;
    }
  });

  // Role: "viewer" can only view; "admin" can add/edit/delete
  const [role, setRole] = useState("admin");

  // Dark mode toggle
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("financeflow_dark");
    return saved === "true";
  });

  // Active page for navigation
  const [activePage, setActivePage] = useState("dashboard");

  // Sync dark mode with <html> class and localStorage
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("financeflow_dark", darkMode);
  }, [darkMode]);

  // Persist transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("financeflow_transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Add a new transaction (admin only)
  function addTransaction(tx) {
    const newTx = { ...tx, id: `t${Date.now()}` };
    setTransactions((prev) => [newTx, ...prev]);
  }

  // Delete a transaction (admin only)
  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  // Edit an existing transaction (admin only)
  function editTransaction(id, updated) {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  }

  // Reset to original mock data
  function resetData() {
    setTransactions(MOCK_TRANSACTIONS);
  }

  return (
    <AppContext.Provider
      value={{
        transactions,
        role,
        setRole,
        darkMode,
        setDarkMode,
        activePage,
        setActivePage,
        addTransaction,
        deleteTransaction,
        editTransaction,
        resetData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Custom hook for easy context access
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
