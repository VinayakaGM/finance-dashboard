import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { formatCurrency, formatDate } from "../utils/helpers";
import { CATEGORIES, CATEGORY_COLORS } from "../data/mockData";
import TransactionModal from "./TransactionModal";
import {
  Search,
  Plus,
  ChevronUp,
  ChevronDown,
  Pencil,
  Trash2,
  ArrowUpRight,
  ArrowDownLeft,
  SlidersHorizontal,
} from "lucide-react";

export default function Transactions() {
  const { transactions, role, deleteTransaction } = useApp();

  // Local UI state
  const [search,      setSearch]      = useState("");
  const [category,    setCategory]    = useState("All");
  const [typeFilter,  setTypeFilter]  = useState("all");   // "all" | "income" | "expense"
  const [sortKey,     setSortKey]     = useState("date");  // "date" | "amount" | "description"
  const [sortDir,     setSortDir]     = useState("desc");  // "asc" | "desc"
  const [showModal,   setShowModal]   = useState(false);
  const [editingTx,   setEditingTx]   = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Toggle sort: same key → flip direction; new key → default desc
  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  // Derived filtered + sorted list
  const filtered = useMemo(() => {
    let list = [...transactions];

    // Text search across description and category
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (category !== "All") {
      list = list.filter((t) => t.category === category);
    }

    // Type filter
    if (typeFilter !== "all") {
      list = list.filter((t) => t.type === typeFilter);
    }

    // Sort
    list.sort((a, b) => {
      let aVal, bVal;
      if (sortKey === "date")        { aVal = a.date;        bVal = b.date; }
      else if (sortKey === "amount") { aVal = a.amount;      bVal = b.amount; }
      else                           { aVal = a.description; bVal = b.description; }

      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [transactions, search, category, typeFilter, sortKey, sortDir]);

  function openAdd() {
    setEditingTx(null);
    setShowModal(true);
  }

  function openEdit(tx) {
    setEditingTx(tx);
    setShowModal(true);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this transaction?")) {
      deleteTransaction(id);
    }
  }

  const SortIcon = ({ colKey }) => {
    if (sortKey !== colKey)
      return <ChevronUp size={12} className="text-slate-300 dark:text-slate-600" />;
    return sortDir === "asc" ? (
      <ChevronUp size={12} className="text-teal-500" />
    ) : (
      <ChevronDown size={12} className="text-teal-500" />
    );
  };

  return (
    <div className="page-enter space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400 transition-all"
          />
        </div>

        <div className="flex gap-2">
          {/* Filter toggle (mobile) */}
          <button
            onClick={() => setShowFilters((s) => !s)}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-medium border transition-all ${
              showFilters
                ? "bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800"
                : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
            }`}
          >
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline">Filters</span>
          </button>

          {/* Add button — admin only */}
          {role === "admin" && (
            <button
              onClick={openAdd}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-teal-500 hover:bg-teal-600 active:scale-[0.98] transition-all shadow-sm"
            >
              <Plus size={15} />
              Add
            </button>
          )}
        </div>
      </div>

      {/* Filter row */}
      {showFilters && (
        <div className="flex flex-wrap gap-2 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
          {/* Type filter pills */}
          <div className="flex gap-1.5">
            {["all", "income", "expense"].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  typeFilter === t
                    ? "bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600"
                }`}
              >
                {t === "all" ? "All Types" : t}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-px bg-slate-100 dark:bg-slate-700 self-stretch mx-1" />

          {/* Category select */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Result count */}
          <span className="ml-auto self-center text-xs text-slate-400 dark:text-slate-500">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      )}

      {/* Table / list */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
        {/* Desktop table header */}
        <div className="hidden md:grid grid-cols-[1fr_140px_130px_110px_80px] gap-4 px-5 py-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          {[
            { key: "description", label: "Description" },
            { key: "date",        label: "Date"        },
            { key: "amount",      label: "Amount"      },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => handleSort(key)}
              className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            >
              {label}
              <SortIcon colKey={key} />
            </button>
          ))}
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Category
          </span>
          {role === "admin" && (
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 text-right">
              Actions
            </span>
          )}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-2xl mb-2">🔍</p>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              No transactions found
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        )}

        {/* Rows */}
        <ul>
          {filtered.map((tx, idx) => {
            const color    = CATEGORY_COLORS[tx.category] || "#94a3b8";
            const isIncome = tx.type === "income";
            const isLast   = idx === filtered.length - 1;

            return (
              <li
                key={tx.id}
                className={`flex flex-col md:grid md:grid-cols-[1fr_140px_130px_110px_80px] md:gap-4 items-start md:items-center px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${
                  !isLast ? "border-b border-slate-50 dark:border-slate-700/50" : ""
                }`}
              >
                {/* Description + mobile meta */}
                <div className="flex items-center gap-3 w-full md:w-auto min-w-0">
                  <div
                    className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                    style={{ background: color + "18" }}
                  >
                    {isIncome ? (
                      <ArrowDownLeft size={14} style={{ color }} />
                    ) : (
                      <ArrowUpRight size={14} style={{ color }} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">
                      {tx.description}
                    </p>
                    {/* Mobile: show date + category inline */}
                    <p className="text-xs text-slate-400 dark:text-slate-500 md:hidden mt-0.5">
                      {formatDate(tx.date)} · {tx.category}
                    </p>
                  </div>
                  {/* Mobile: amount on the right */}
                  <span
                    className={`font-amount text-sm font-medium md:hidden flex-shrink-0 ${
                      isIncome ? "text-teal-500" : "text-rose-500"
                    }`}
                  >
                    {isIncome ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </span>
                </div>

                {/* Date — desktop */}
                <span className="hidden md:block text-sm text-slate-500 dark:text-slate-400">
                  {formatDate(tx.date)}
                </span>

                {/* Amount — desktop */}
                <span
                  className={`hidden md:block font-amount text-sm font-medium ${
                    isIncome ? "text-teal-500" : "text-rose-500"
                  }`}
                >
                  {isIncome ? "+" : "-"}
                  {formatCurrency(tx.amount)}
                </span>

                {/* Category badge — desktop */}
                <span
                  className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{ background: color + "18", color }}
                >
                  {tx.category}
                </span>

                {/* Actions — admin desktop */}
                {role === "admin" && (
                  <div className="hidden md:flex items-center justify-end gap-1">
                    <button
                      onClick={() => openEdit(tx)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-teal-500 hover:bg-teal-50 dark:hover:bg-teal-900/30 transition-colors"
                      title="Edit"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => handleDelete(tx.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}

                {/* Actions — admin mobile */}
                {role === "admin" && (
                  <div className="flex items-center gap-2 mt-2 md:hidden pl-11">
                    <button
                      onClick={() => openEdit(tx)}
                      className="flex items-center gap-1 text-xs text-slate-400 hover:text-teal-500 transition-colors"
                    >
                      <Pencil size={11} /> Edit
                    </button>
                    <span className="text-slate-200 dark:text-slate-700">·</span>
                    <button
                      onClick={() => handleDelete(tx.id)}
                      className="flex items-center gap-1 text-xs text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 size={11} /> Delete
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Modal */}
      {showModal && (
        <TransactionModal
          onClose={() => setShowModal(false)}
          editingTx={editingTx}
        />
      )}
    </div>
  );
}
