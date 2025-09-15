const Tablesection = () => {
  const orders = [
    {
      id: "#1001",
      customer: "John Doe",
      product: "Wireless Headphones",
      amount: "$120",
      date: "2025-09-10",
      status: "Completed",
    },
    {
      id: "#1002",
      customer: "Jane Smith",
      product: "Smart Watch",
      amount: "$250",
      date: "2025-09-11",
      status: "Pending",
    },
    {
      id: "#1003",
      customer: "Mark Wilson",
      product: "Bluetooth Speaker",
      amount: "$90",
      date: "2025-09-12",
      status: "Cancelled",
    },
    {
      id: "#1004",
      customer: "Emily Johnson",
      product: "Gaming Mouse",
      amount: "$75",
      date: "2025-09-13",
      status: "Completed",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Recent Orders
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Latest Customers
              </p>
            </div>
            <button className="text-blue-500 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">Order ID</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">Customer</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">Product</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">Amount</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">Date</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, idx) => (
                <tr
                  key={idx}
                  className="border-b border-slate-200 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="p-4 text-sm font-medium text-blue-600">{order.id}</td>
                  <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.customer}</td>
                  <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.product}</td>
                  <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.amount}</td>
                  <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.date}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tablesection;
