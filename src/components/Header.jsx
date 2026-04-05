import { Menu, Moon, Sun, ShieldCheck, Eye } from "lucide-react";
import { useApp } from "../context/AppContext";

const PAGE_TITLES = {
  dashboard:    "Dashboard",
  transactions: "Transactions",
  insights:     "Insights",
};

export default function Header({ onMenuToggle }) {
  const { role, setRole, darkMode, setDarkMode, activePage } = useApp();

  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          {PAGE_TITLES[activePage]}
        </h1>
      </div>

      {/* Right: role switcher + dark mode */}
      <div className="flex items-center gap-2">
        {/* Role toggle */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
          <RoleButton
            label="Viewer"
            icon={Eye}
            active={role === "viewer"}
            onClick={() => setRole("viewer")}
          />
          <RoleButton
            label="Admin"
            icon={ShieldCheck}
            active={role === "admin"}
            onClick={() => setRole("admin")}
          />
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode((d) => !d)}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Toggle dark mode"
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  );
}

function RoleButton({ label, icon: Icon, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all
        ${
          active
            ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm"
            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
        }
      `}
    >
      <Icon size={13} />
      {label}
    </button>
  );
}
