import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MONTHLY_BALANCE } from "../../data/mockData";

// Custom tooltip shown on hover
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 shadow-lg">
      <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">{label}</p>
      <p className="font-amount font-medium text-slate-800 dark:text-slate-100">
        ${payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export default function BalanceChart() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
      <div className="mb-5">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Balance Over Time
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
          Running account balance, last 7 months
        </p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={MONTHLY_BALANCE} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#14b8a6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-700" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#14b8a6", strokeWidth: 1.5 }} />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="#14b8a6"
            strokeWidth={2.5}
            fill="url(#balanceGrad)"
            dot={{ fill: "#14b8a6", r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#14b8a6", stroke: "#fff", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
