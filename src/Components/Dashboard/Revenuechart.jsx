import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"; // ✅ use recharts instead of lucide-react

const Revenuechart = () => {
  const data = [
    { month: "January", revenue: 25000, expenses: 15000 },
    { month: "February", revenue: 28000, expenses: 16500 },
    { month: "March", revenue: 30500, expenses: 18000 },
    { month: "April", revenue: 27000, expenses: 17200 },
    { month: "May", revenue: 32000, expenses: 19000 },
    { month: "June", revenue: 35500, expenses: 20500 },
    { month: "July", revenue: 33000, expenses: 21000 },
    { month: "August", revenue: 36500, expenses: 22000 },
    { month: "September", revenue: 34000, expenses: 20800 },
    { month: "October", revenue: 38000, expenses: 23500 },
    { month: "November", revenue: 40000, expenses: 24000 },
    { month: "December", revenue: 45000, expenses: 25500 },
  ];

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">
            Revenue Chart
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monthly revenue and expenses
          </p>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="url(#colorRevenue)" />
            <Bar dataKey="expenses" fill="url(#colorExpenses)" />
            {/* Gradients */}
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#9333ea" stopOpacity={0.6} />
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f87171" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.6} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Revenuechart;
