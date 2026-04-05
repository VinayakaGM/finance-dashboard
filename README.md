# FinanceFlow — Finance Dashboard

A clean, modern, and fully responsive Finance Dashboard built with React, Tailwind CSS, and Recharts. Built as a frontend assignment demonstrating good architecture, UX, and real-world patterns.

---

## Features

- **Dashboard Overview** — Summary cards (Balance, Income, Expenses), area chart for balance over time, and a donut chart for spending by category
- **Transactions Page** — Full transaction list with search, category/type filters, multi-column sorting, and add/edit/delete (admin only)
- **Insights Page** — Monthly income vs expense bar chart, category breakdown table, savings rate KPI, and auto-generated observations
- **Role-Based UI** — Switch between Viewer (read-only) and Admin (full CRUD) in the header
- **Dark Mode** — Toggle in the header; preference saved to localStorage
- **Persistence** — Transactions and dark mode preference saved to localStorage across sessions

---

## Tech Stack

| Tool         | Purpose                        |
|--------------|--------------------------------|
| React 18     | UI framework                   |
| Vite         | Dev server + bundler           |
| Tailwind CSS | Utility-first styling          |
| Recharts     | Chart components               |
| Lucide React | Icon library                   |

---

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# 1. Navigate into the project folder
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
finance-dashboard/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component + layout
    ├── index.css             # Tailwind directives + global styles
    ├── context/
    │   └── AppContext.jsx    # Global state (transactions, role, dark mode)
    ├── data/
    │   └── mockData.js       # Static mock transactions + color map
    ├── utils/
    │   └── helpers.js        # Pure helper functions (formatCurrency, getSummary, etc.)
    └── components/
        ├── Sidebar.jsx           # Navigation sidebar
        ├── Header.jsx            # Top bar (role switcher, dark mode)
        ├── SummaryCard.jsx       # KPI card (balance / income / expenses)
        ├── RecentTransactions.jsx # Last 5 transactions on dashboard
        ├── Dashboard.jsx         # Dashboard overview page
        ├── Transactions.jsx      # Full transactions page
        ├── TransactionModal.jsx  # Add/edit modal (admin only)
        ├── Insights.jsx          # Insights & analytics page
        └── charts/
            ├── BalanceChart.jsx  # Area chart — balance over time
            └── SpendingChart.jsx # Donut chart — spending by category
```

---

## Role System

Use the **Viewer / Admin** toggle in the top-right header to switch roles.

| Action              | Viewer | Admin |
|---------------------|--------|-------|
| View dashboard      | ✅     | ✅    |
| View transactions   | ✅     | ✅    |
| View insights       | ✅     | ✅    |
| Add transaction     | ❌     | ✅    |
| Edit transaction    | ❌     | ✅    |
| Delete transaction  | ❌     | ✅    |

---

## Mock Data

The app ships with **46 mock transactions** across February–April 2025, covering 9 categories:

- Salary, Freelance, Investments *(income)*
- Food & Dining, Transport, Entertainment, Shopping, Health, Utilities *(expenses)*

All data can be reset from `src/data/mockData.js`.

---

## Design Decisions

- **No TypeScript** — Plain JavaScript (ES6+) for accessibility and simplicity
- **No Redux** — `useContext` + `useState` is sufficient for this scale
- **localStorage** — Lightweight persistence without a backend
- **Recharts** — Minimal setup, good defaults, responsive out of the box
- **Single-file components** — Each component is self-contained for easy reading
