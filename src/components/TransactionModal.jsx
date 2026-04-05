import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { X } from "lucide-react";
import { CATEGORIES } from "../data/mockData";

// Reusable modal for both adding and editing a transaction
export default function TransactionModal({ onClose, editingTx }) {
  const { addTransaction, editTransaction } = useApp();
  const isEditing = Boolean(editingTx);

  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Food & Dining",
    type: "expense",
    date: new Date().toISOString().slice(0, 10),
  });

  const [error, setError] = useState("");

  // Pre-fill form when editing
  useEffect(() => {
    if (editingTx) {
      setForm({
        description: editingTx.description,
        amount: String(editingTx.amount),
        category: editingTx.category,
        type: editingTx.type,
        date: editingTx.date,
      });
    }
  }, [editingTx]);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!form.description.trim()) return setError("Description is required.");
    const amt = parseFloat(form.amount);
    if (isNaN(amt) || amt <= 0)
      return setError("Enter a valid positive amount.");

    const tx = {
      description: form.description.trim(),
      amount: Math.round(amt * 100) / 100,
      category: form.category,
      type: form.type,
      date: form.date,
    };

    if (isEditing) {
      editTransaction(editingTx.id, tx);
    } else {
      addTransaction(tx);
    }

    onClose();
  }

  return (
    // Backdrop
    <div
      className="h-screen fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {isEditing ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Type toggle */}
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Type
            </label>
            <div className="flex gap-2">
              {["income", "expense"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, type: t }))}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all border ${
                    form.type === t
                      ? t === "income"
                        ? "bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800"
                        : "bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800"
                      : "bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <Field label="Description">
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="e.g. Coffee shop, Monthly salary..."
              className="input-base"
            />
          </Field>

          {/* Amount */}
          <Field label="Amount (USD)">
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="0.00"
              className="input-base font-amount"
            />
          </Field>

          {/* Category */}
          <Field label="Category">
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="input-base"
            >
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          {/* Date */}
          <Field label="Date">
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className="input-base"
            />
          </Field>

          {/* Error message */}
          {error && (
            <p className="text-xs text-rose-500 bg-rose-50 dark:bg-rose-900/20 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white bg-teal-500 hover:bg-teal-600 active:scale-[0.98] transition-all"
            >
              {isEditing ? "Save Changes" : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>

      {/* Shared input style via a global style tag — keeps JSX clean */}
      <style>{`
        .input-base {
          width: 100%;
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          border-radius: 0.625rem;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          color: #1e293b;
          outline: none;
          transition: border-color 0.15s;
        }
        .input-base:focus {
          border-color: #14b8a6;
          box-shadow: 0 0 0 3px rgba(20,184,166,0.12);
        }
        .dark .input-base {
          background: #1e293b;
          border-color: #334155;
          color: #f1f5f9;
        }
        .dark .input-base:focus {
          border-color: #14b8a6;
        }
      `}</style>
    </div>
  );
}

// Small helper wrapper for consistent label + input layout
function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}
