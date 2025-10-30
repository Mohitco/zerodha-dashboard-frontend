import React, { useState } from "react";

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  const orders = [
    { id: 1, stock: "RELIANCE", type: "Buy", qty: 10, price: 2900, status: "Completed", date: "2025-10-28" },
    { id: 2, stock: "TCS", type: "Sell", qty: 5, price: 3650, status: "Pending", date: "2025-10-27" },
    { id: 3, stock: "INFY", type: "Buy", qty: 8, price: 1450, status: "Completed", date: "2025-10-25" },
    { id: 4, stock: "HDFC", type: "Buy", qty: 12, price: 1700, status: "Cancelled", date: "2025-10-24" },
    { id: 5, stock: "HCL", type: "Sell", qty: 7, price: 1260, status: "Completed", date: "2025-10-22" },
    { id: 6, stock: "WIPRO", type: "Buy", qty: 15, price: 490, status: "Pending", date: "2025-10-21" },
    { id: 7, stock: "SBIN", type: "Sell", qty: 20, price: 600, status: "Completed", date: "2025-10-20" },
    { id: 8, stock: "ITC", type: "Buy", qty: 25, price: 420, status: "Completed", date: "2025-10-19" },
  ];

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = o.stock.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "All" || o.type === filterType;
    return matchesSearch && matchesType;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-600";
      case "Pending":
        return "bg-yellow-100 text-yellow-600";
      case "Cancelled":
        return "bg-red-100 text-red-600";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md transition-all">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-3">
        <h1 className="text-2xl font-semibold text-green-600">Recent Orders</h1>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search stock..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg outline-none focus:ring-2 focus:ring-green-400"
          />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 bg-[#1E2939] border border-gray-300 dark:border-gray-700 rounded-lg outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="All">All</option>
            <option value="Buy">Buy</option>
            <option value="Sell">Sell</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm sm:text-base">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Stock</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Qty</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{o.date}</td>
                  <td className="py-3 px-4 font-medium">{o.stock}</td>
                  <td
                    className={`py-3 px-4 font-semibold ${
                      o.type === "Buy" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {o.type}
                  </td>
                  <td className="py-3 px-4">{o.qty}</td>
                  <td className="py-3 px-4">₹{o.price}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 text-xs sm:text-sm font-medium rounded-full ${getStatusColor(
                        o.status
                      )}`}
                    >
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500 dark:text-gray-400">
                  No matching orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
