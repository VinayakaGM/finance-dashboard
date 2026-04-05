import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

// Inner layout — needs access to context
function AppLayout() {
  const { activePage } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pages = {
    dashboard:    <Dashboard    />,
    transactions: <Transactions />,
    insights:     <Insights     />,
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuToggle={() => setSidebarOpen((s) => !s)} />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
          {/* Constrain max width for readability */}
          <div className="max-w-5xl mx-auto">
            {pages[activePage] || <Dashboard />}
          </div>
        </main>
      </div>
    </div>
  );
}

// Root — wraps everything in context provider
export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
